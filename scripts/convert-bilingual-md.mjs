#!/usr/bin/env node
/**
 * Convert legacy MkDocs bilingual .md (with $\color{RoyalBlue}{...}$<br>$\color{#374151}{...}$)
 * into clean Fumadocs .mdx using plain Markdown + <br/> pairs for remark-bilingual.
 *
 * Usage:
 *   node scripts/convert-bilingual-md.mjs <input.md> <output.mdx> [--title "..."] [--description "..."]
 */
import fs from 'node:fs';
import path from 'node:path';

function extractBraced(str, start) {
  if (start >= str.length || str[start] !== '{') return null;
  let depth = 0;
  let i = start;
  while (i < str.length) {
    if (str[i] === '\\' && i + 1 < str.length) {
      i += 2;
      continue;
    }
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) return [str.slice(start + 1, i), i + 1];
    }
    i++;
  }
  return null;
}

function parseColorToken(str, start) {
  const prefix = '$\\color{';
  if (!str.startsWith(prefix, start)) return null;
  const cStart = start + prefix.length;
  const cEnd = str.indexOf('}', cStart);
  if (cEnd === -1) return null;
  const color = str.slice(cStart, cEnd);
  if (color !== 'RoyalBlue' && color !== '#374151') return null;
  const body = extractBraced(str, cEnd + 1);
  if (!body) return null;
  const [inner, afterBrace] = body;
  if (afterBrace >= str.length || str[afterBrace] !== '$') return null;
  return { color, inner, end: afterBrace + 1 };
}

function latexInlineToMd(str, isTopLevel = true) {
  let out = '';
  let i = 0;
  while (i < str.length) {
    if (str[i] === '\\') {
      if (i + 1 < str.length && '_${}&%#'.includes(str[i + 1])) {
        out += str[i + 1];
        i += 2;
        continue;
      }
      const m = str.slice(i).match(/^\\(footnotesize|textbf|texttt|text)\b\s*/);
      if (m) {
        const cmd = m[1];
        const j = i + m[0].length;
        if (cmd === 'footnotesize') {
          i = j;
          continue;
        }
        const res = extractBraced(str, j);
        if (res) {
          const [inner, endJ] = res;
          if (cmd === 'texttt') {
            const code = inner.replace(/\\([_${}&%#])/g, '$1');
            const tick = code.includes('`') ? '``' : '`';
            out += `${tick}${code}${tick}`;
          } else if (cmd === 'textbf') {
            // Avoid double-wrapping if inner already contains **
            const rendered = latexInlineToMd(inner, false).replace(/\*\*/g, '').trim();
            out += rendered ? `**${rendered}**` : '';
          } else if (cmd === 'text') {
            out += latexInlineToMd(inner, false);
          }
          i = endJ;
          continue;
        }
      }
    }
    out += str[i];
    i++;
  }
  return isTopLevel ? out.trim() : out;
}

function escapeMdxProse(text) {
  // Preserve inline code (`...`) and escape bare < and { outside inline code
  let out = '';
  let i = 0;
  while (i < text.length) {
    if (text[i] === '`') {
      let ticks = 0;
      while (i + ticks < text.length && text[i + ticks] === '`') ticks++;
      const delim = '`'.repeat(ticks);
      const close = text.indexOf(delim, i + ticks);
      if (close !== -1) {
        out += text.slice(i, close + ticks);
        i = close + ticks;
        continue;
      }
    }
    // Preserve valid <br/> or <br>
    const brMatch = text.slice(i).match(/^<br\s*\/?>/i);
    if (brMatch) {
      out += '<br/>';
      i += brMatch[0].length;
      continue;
    }
    if (text[i] === '<') {
      out += '&lt;';
      i++;
      continue;
    }
    if (text[i] === '{') {
      out += '\\{';
      i++;
      continue;
    }
    if (text[i] === '}') {
      out += '\\}';
      i++;
      continue;
    }
    out += text[i];
    i++;
  }
  return out;
}

function replaceColorGroups(line) {
  // Strip outer ** around $\color{...}$
  let text = line.replace(/\*\*(\$\\color[^$]*\$)\*\*/g, '$1');
  let out = '';
  let i = 0;
  const brRe = /^\s*<br\s*\/?>\s*/i;

  while (i < text.length) {
    const idx = text.indexOf('$\\color{', i);
    if (idx === -1) {
      out += escapeMdxProse(text.slice(i));
      break;
    }
    const tok = parseColorToken(text, idx);
    if (!tok) {
      out += escapeMdxProse(text.slice(i, idx + 8));
      i = idx + 8;
      continue;
    }

    out += escapeMdxProse(text.slice(i, idx));
    const enParts = [];
    const viParts = [];
    let pos = tok.end;
    (tok.color === 'RoyalBlue' ? enParts : viParts).push(
      latexInlineToMd(tok.inner),
    );

    while (true) {
      const m = text.slice(pos).match(brRe);
      if (!m) break;
      const nxt = parseColorToken(text, pos + m[0].length);
      if (!nxt) break;
      (nxt.color === 'RoyalBlue' ? enParts : viParts).push(
        latexInlineToMd(nxt.inner),
      );
      pos = nxt.end;
    }

    const en = escapeMdxProse(enParts.join(' ').trim());
    const vi = escapeMdxProse(viParts.join(' ').trim());

    if (en && vi) {
      out += `${en}<br/>${vi}`;
    } else {
      out += en || vi;
    }
    i = pos;
  }

  return out;
}

function convertMarkdown(raw, { title, description }) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');

  // Extract first H1 if title not provided, and remove it (DocsTitle renders H1)
  let extractedTitle = title || '';
  let startIdx = 0;
  if (lines[0] && lines[0].startsWith('# ')) {
    const h1 = lines[0].slice(2).trim();
    if (!extractedTitle) {
      extractedTitle = h1.split(' / ')[0].trim();
    }
    startIdx = 1;
    while (startIdx < lines.length && lines[startIdx].trim() === '') {
      startIdx++;
    }
  }

  const bodyLines = lines.slice(startIdx);

  // Check if there are remaining H1s; if so, demote all headings by 1 level
  let hasH1 = false;
  let inFence = false;
  for (const l of bodyLines) {
    if (l.trimStart().startsWith('```')) inFence = !inFence;
    else if (!inFence && /^#\s+/.test(l)) hasH1 = true;
  }

  const out = [];
  inFence = false;
  for (let line of bodyLines) {
    if (line.trimStart().startsWith('```')) {
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      continue;
    }

    // Skip legacy color legend line if any
    if (line.includes('English: blue')) continue;

    // Demote headings by 1 level if remaining H1s exist
    if (hasH1) {
      const hm = line.match(/^(#{1,5})(\s+.*)$/);
      if (hm) {
        line = `#${hm[1]}${hm[2]}`;
      }
    }

    // Convert color pairs & escape MDX prose
    out.push(replaceColorGroups(line));
  }

  const frontmatter = [
    '---',
    `title: ${JSON.stringify(extractedTitle || 'Untitled')}`,
    ...(description ? [`description: ${JSON.stringify(description)}`] : []),
    'bilingual: true',
    '---',
    '',
  ].join('\n');

  return frontmatter + out.join('\n').trimEnd() + '\n';
}

// CLI
const args = process.argv.slice(2);
if (args.length < 2) {
  console.error(
    'Usage: node scripts/convert-bilingual-md.mjs <input.md> <output.mdx> [--title "..."] [--description "..."]',
  );
  process.exit(1);
}

const inputPath = args[0];
const outputPath = args[1];
let title = '';
let description = '';
for (let i = 2; i < args.length; i++) {
  if (args[i] === '--title' && args[i + 1]) title = args[++i];
  else if (args[i] === '--description' && args[i + 1]) description = args[++i];
}

const raw = fs.readFileSync(inputPath, 'utf8');
const mdx = convertMarkdown(raw, { title, description });
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, mdx, 'utf8');
console.log(`Converted ${inputPath} -> ${outputPath} (${mdx.split('\n').length} lines)`);
