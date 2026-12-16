"""MkDocs hook: turn the EN/VI pairs in the source .md into toggleable HTML.

The source file stays exactly as you write it (LaTeX colour lines, "EN / VI"
headings, 3-column tables). This hook rewrites it at build time into:

    <span class="bi"><span class="en">English</span><span class="vi">Tiếng Việt</span></span>

Headings keep only the English text in the heading itself; the Vietnamese text
goes into a data-vi attribute, so the sidebar / table of contents stay English.
CSS and JS (assets/bilingual.*) decide what is shown.

Opt-in per page: only pages whose front matter has `bilingual: true` are
converted. Every other page is passed through untouched.

Extra, easier syntax (instead of the LaTeX colour lines):

    EN: English sentence.
    VI: Câu tiếng Việt.

    - EN: A list item.
      VI: Một mục danh sách.

    | Command | Purpose (EN) | Mục đích (VI) |
    |---|---|---|
    | `ls` | List files | Liệt kê tệp |
"""

import html
import re

# One colour token: $\color{RoyalBlue}{\textbf{...}}$ (EN) or
# $\color{#374151}{\footnotesize\text{...}}$ (VI)
TOK = re.compile(
    r"\$\\color\{(RoyalBlue|#374151)\}\{(?:\\textbf|\\footnotesize\\text)\{(.*?)\}\}\$"
)
TOK_SRC = r"\$\\color\{(?:RoyalBlue|#374151)\}\{(?:\\textbf|\\footnotesize\\text)\{.*?\}\}\$"
# Consecutive tokens glued by <br> (the usual EN lines followed by VI lines)
GROUP = re.compile(TOK_SRC + r"(?:\s*<br>\s*" + TOK_SRC + r")*")
BOLD_WRAPPED = re.compile(r"\*\*(\$\\color[^$]*\$)\*\*")
PAREN_PAIR = re.compile(r"\(([^()/]*?) / ([^()]*?)\)")
# "EN: ..." line followed by "VI: ..." line (optionally as a list item)
EN_VI = re.compile(
    # group 1 = indentation (admonition / tab content) + optional list marker
    r"^([ \t]*(?:(?:[-*+]|\d+\.)[ \t]+)?)EN:[ \t]*(.+)\n[ \t]*VI:[ \t]*(.+)$", re.M
)

VIET = re.compile(
    "[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]",
    re.I,
)


def bi(en, vi, inline=False):
    cls = "bi bi-inline" if inline else "bi"
    if not vi:
        return f'<span class="{cls}"><span class="en">{en}</span></span>'
    return (
        f'<span class="{cls}"><span class="en">{en}</span>'
        f'<span class="vi">{vi}</span></span>'
    )


def split_bilingual(s):
    """Split 'English / Tiếng Việt' where English itself may contain ' / '."""
    parts = s.split(" / ")
    if len(parts) < 2:
        return None
    for i in range(1, len(parts)):
        left = " / ".join(parts[:i])
        right = " / ".join(parts[i:])
        if not VIET.search(left) and VIET.search(parts[i]):
            return left.strip(), right.strip()
    if len(parts) == 2:  # e.g. "Kernel Modules / Kernel module" (no diacritics)
        return parts[0].strip(), parts[1].strip()
    return None


def extract_braced(s, start):
    """Given s[start] == '{', return (content, index_after_closing_brace) or None."""
    if start >= len(s) or s[start] != "{":
        return None
    depth = 0
    i = start
    while i < len(s):
        if s[i] == "\\" and i + 1 < len(s):
            i += 2
            continue
        if s[i] == "{":
            depth += 1
        elif s[i] == "}":
            depth -= 1
            if depth == 0:
                return s[start + 1 : i], i + 1
        i += 1
    return None


def parse_color_token(s, start):
    """Parse $\\color{RoyalBlue|#374151}{...}$ starting at s[start]."""
    prefix = "$\\color{"
    if not s.startswith(prefix, start):
        return None
    c_start = start + len(prefix)
    c_end = s.find("}", c_start)
    if c_end == -1:
        return None
    color = s[c_start:c_end]
    if color not in ("RoyalBlue", "#374151"):
        return None
    body = extract_braced(s, c_end + 1)
    if body is None:
        return None
    inner, after_brace = body
    if after_brace >= len(s) or s[after_brace] != "$":
        return None
    return color, inner, after_brace + 1


def html_esc(text):
    """HTML-escape text and neutralize Markdown/arithmatex/emoji triggers."""
    return (
        html.escape(text)
        .replace("$", "&#36;")
        .replace("*", "&#42;")
        .replace("_", "&#95;")
        .replace(":", "&#58;")
    )


def latex_to_html(s):
    """Convert inline LaTeX (\\text, \\textbf, \\texttt, \\footnotesize) to HTML."""
    out = []
    i = 0
    n = len(s)
    while i < n:
        if s[i] == "\\":
            if i + 1 < n and s[i + 1] in "_${}&%#":
                out.append(html_esc(s[i + 1]))
                i += 2
                continue
            m = re.match(r"\\(footnotesize|textbf|texttt|text)\b\s*", s[i:])
            if m:
                cmd = m.group(1)
                j = i + m.end()
                if cmd == "footnotesize":
                    i = j
                    continue
                res = extract_braced(s, j)
                if res is not None:
                    inner, end_j = res
                    if cmd == "texttt":
                        code = re.sub(r"\\([_${}&%#])", r"\1", inner)
                        out.append(f"<code>{html_esc(code)}</code>")
                    elif cmd == "textbf":
                        out.append(f"<strong>{latex_to_html(inner)}</strong>")
                    elif cmd == "text":
                        out.append(latex_to_html(inner))
                    i = end_j
                    continue
        out.append(html_esc(s[i]))
        i += 1
    return "".join(out)


def render_color_body(inner):
    """Render body of $\\color{...}{inner}$, preserving legacy plain \\textbf{...}."""
    stripped = inner.strip()
    if stripped.startswith("\\textbf{"):
        res = extract_braced(stripped, len("\\textbf"))
        if res is not None and res[1] == len(stripped) and "\\" not in res[0]:
            return html.escape(res[0].strip())
    return latex_to_html(inner).strip()


def replace_color_groups(text):
    """Replace consecutive $\\color{RoyalBlue|#374151}{...}$ tokens glued by <br>."""
    out = []
    i = 0
    n = len(text)
    br_re = re.compile(r"\s*<br\s*/?>\s*")
    while i < n:
        idx = text.find("$\\color{", i)
        if idx == -1:
            out.append(text[i:])
            break
        tok = parse_color_token(text, idx)
        if tok is None:
            out.append(text[i : idx + 8])
            i = idx + 8
            continue
        out.append(text[i:idx])
        en, vi = [], []
        color, inner, pos = tok
        (en if color == "RoyalBlue" else vi).append(render_color_body(inner))
        while True:
            m = br_re.match(text, pos)
            if not m:
                break
            nxt = parse_color_token(text, m.end())
            if nxt is None:
                break
            color, inner, pos = nxt
            (en if color == "RoyalBlue" else vi).append(render_color_body(inner))
        out.append(bi(" ".join(en), " ".join(vi)))
        i = pos
    return "".join(out)


def split_cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def paren_sub(m):
    en, vi = m.group(1), m.group(2)
    if VIET.search(vi):
        return "(" + bi(en, vi, inline=True) + ")"
    return m.group(0)


def convert_cell(cell):
    if "\\color{" in cell or '<span class="bi' in cell:
        return cell
    if "`" in cell:
        return PAREN_PAIR.sub(paren_sub, cell)
    sp = split_bilingual(cell)
    return bi(*sp) if sp else cell


def convert_table(block):
    rows = [split_cells(l) for l in block]
    # Layout C: | Command | Purpose (EN) | Mục đích (VI) |  with plain cells
    if (
        len(rows) >= 3
        and all(len(r) == 3 for r in rows)
        and rows[0][1].endswith("(EN)")
        and rows[0][2].endswith("(VI)")
    ):
        head = f"| {rows[0][0]} | {bi(rows[0][1][:-4].strip(), rows[0][2][:-4].strip())} |"
        data = [f"| {r[0]} | {bi(r[1], r[2])} |" for r in rows[2:]]
        return [head, "|---|---|"] + data
    # Layout A: | Command | EN cell | VI cell |  ->  | Command | EN/VI |
    if len(rows) >= 3 and all(len(r) == 3 for r in rows):
        data = []
        for r in rows[2:]:
            a, b = TOK.fullmatch(r[1]), TOK.fullmatch(r[2])
            if not (a and b and a.group(1) == "RoyalBlue" and b.group(1) == "#374151"):
                data = None
                break
            data.append(f"| {r[0]} | {bi(a.group(2).strip(), b.group(2).strip())} |")
        if data is not None:
            head = f"| {rows[0][0]} | {bi(rows[0][1], rows[0][2])} |"
            return [head, "|---|---|"] + data
    # Layout B: cells like "English / Tiếng Việt"
    out = []
    for k, r in enumerate(rows):
        if k == 1:
            out.append(block[1])
        else:
            out.append("| " + " | ".join(convert_cell(c) for c in r) + " |")
    return out


def convert_tables(lines):
    out, i = [], 0
    while i < len(lines):
        if lines[i].startswith("|"):
            j = i
            while j < len(lines) and lines[j].startswith("|"):
                j += 1
            out.extend(convert_table(lines[i:j]))
            i = j
        else:
            out.append(lines[i])
            i += 1
    return out


def convert_line(line):
    m = re.match(r"^(#{1,6})\s+(.*?)\s*$", line)
    if m:
        sp = split_bilingual(m.group(2))
        if sp:
            en, vi = sp
            num_m = re.match(r"^(\d+(?:\.\d+)*\.?\s+)(.+)$", en)
            if num_m and not re.match(r"^\d", vi):
                prefix, en_body = num_m.group(1), num_m.group(2)
            else:
                prefix, en_body = "", en
            return (
                f'{m.group(1)} {prefix}<span class="en-h">{en_body}</span>'
                f'<span class="vi-h" data-vi="{html.escape(vi, quote=True)}"></span>'
            )
        return line
    m = re.match(r"^\*\*(.+?)\*\*$", line)
    if m:
        inner = m.group(1)
        colon = ":" if inner.endswith(":") else ""
        sp = split_bilingual(inner.rstrip(":"))
        if sp and VIET.search(sp[1]) and sp[0].count("(") == sp[0].count(")"):
            return bi(f"<strong>{sp[0]}{colon}</strong>", f"{sp[1]}{colon}")
    return line


def convert_chunk(lines):
    # The "English: blue · Tiếng Việt: xám" legend is meaningless on the site.
    lines = [l for l in lines if "English: blue" not in l]
    text = BOLD_WRAPPED.sub(r"\1", "\n".join(lines))
    lines = convert_tables(text.split("\n"))
    lines = [convert_line(l) for l in lines]
    text = EN_VI.sub(
        lambda m: (m.group(1) or "") + bi(m.group(2).strip(), m.group(3).strip()),
        "\n".join(lines),
    )
    rendered = replace_color_groups(text).split("\n")
    # Separate consecutive standalone bilingual paragraphs (e.g. numbered steps, Q/A)
    spaced = []
    for line in rendered:
        if (
            spaced
            and spaced[-1].startswith('<span class="bi">')
            and line.startswith('<span class="bi">')
        ):
            spaced.append("")
        spaced.append(line)
    return spaced


def demote_extra_h1s(lines):
    """If a page has multiple H1 headings, demote headings after the first H1
    by one level so MkDocs Material's right-hand TOC populates properly."""
    h1_count = 0
    fence = False
    for line in lines:
        if line.lstrip().startswith("```"):
            fence = not fence
        elif not fence and re.match(r"^#\s+", line):
            h1_count += 1
    if h1_count <= 1:
        return lines
    out = []
    seen_first_h1 = False
    fence = False
    for line in lines:
        if line.lstrip().startswith("```"):
            fence = not fence
            out.append(line)
        elif fence:
            out.append(line)
        else:
            m = re.match(r"^(#{1,5})(\s+.*)$", line)
            if m:
                if m.group(1) == "#" and not seen_first_h1:
                    seen_first_h1 = True
                    out.append(line)
                elif seen_first_h1:
                    out.append("#" + line)
                else:
                    out.append(line)
            else:
                out.append(line)
    return out


def on_page_markdown(markdown, page, config, files):
    # Opt-in via `bilingual: true` front matter, or auto-detect $\color{RoyalBlue}{...}$ blocks.
    is_bi = bool((getattr(page, "meta", None) or {}).get("bilingual"))
    if not is_bi and "$\\color{RoyalBlue}{" not in markdown:
        return markdown
    lines = demote_extra_h1s(markdown.split("\n"))
    out, chunk, fence = [], [], False

    def flush():
        if chunk:
            out.extend(convert_chunk(chunk))
            chunk.clear()

    for line in lines:
        if line.lstrip().startswith("```"):
            if not fence:
                flush()
            fence = not fence
            out.append(line)
        elif fence:
            out.append(line)
        else:
            chunk.append(line)
    flush()
    return "\n".join(out)
