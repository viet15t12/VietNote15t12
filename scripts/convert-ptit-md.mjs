#!/usr/bin/env node
/**
 * Convert MkDocs monolingual/math .md files (PTIT notes) into Fumadocs .mdx:
 * - Extracts H1 title and optional <p class="vn-lead"> description into frontmatter
 * - Converts MkDocs admonitions (!!! note/tip/info/warning/danger) to <Callout>
 * - Rewrites relative img/... URLs to /VietNote15t12/<assetPrefix>/img/...
 * - Preserves fenced code blocks, inline code, $$...$$ and $...$ math verbatim
 * - Escapes bare <, {, } in prose and self-closes <br> -> <br/>
 */
import fs from 'node:fs';
import path from 'node:path';

const BASE_PATH = '/VietNote15t12';

const ADMONITION_MAP = {
  note: 'info',
  info: 'info',
  abstract: 'info',
  tip: 'idea',
  hint: 'idea',
  success: 'info',
  warning: 'warn',
  caution: 'warn',
  attention: 'warn',
  danger: 'error',
  failure: 'error',
  bug: 'error',
  example: 'info',
  quote: 'info',
};

function escapeProseLine(line, assetPrefix) {
  // Rewrite relative markdown image paths: ](img/...) -> ](/<assetPrefix>/img/...)
  // Fumadocs resolves root-relative paths against public/ and Next.js applies basePath automatically.
  let text = line;
  if (assetPrefix) {
    text = text.replace(
      /!\[([^\]]*)\]\(img\/([^)]+)\)/g,
      `![$1](/${assetPrefix}/img/$2)`,
    );
  }

  let out = '';
  let i = 0;
  const n = text.length;

  while (i < n) {
    // Preserve inline code (`...`)
    if (text[i] === '`') {
      let ticks = 0;
      while (i + ticks < n && text[i + ticks] === '`') ticks++;
      const delim = '`'.repeat(ticks);
      const close = text.indexOf(delim, i + ticks);
      if (close !== -1) {
        out += text.slice(i, close + ticks);
        i = close + ticks;
        continue;
      }
    }

    // Preserve inline math ($...$) — skip escaped \$
    if (text[i] === '$' && (i === 0 || text[i - 1] !== '\\')) {
      if (text[i + 1] === '$') {
        const close = text.indexOf('$$', i + 2);
        if (close !== -1) {
          out += text.slice(i, close + 2);
          i = close + 2;
          continue;
        }
      } else {
        // Find matching unescaped $
        let j = i + 1;
        while (j < n) {
          if (text[j] === '\\') {
            j += 2;
            continue;
          }
          if (text[j] === '$') break;
          j++;
        }
        if (j < n && text[j] === '$') {
          out += text.slice(i, j + 1);
          i = j + 1;
          continue;
        }
      }
    }

    // Self-close <br> / <br />
    const brMatch = text.slice(i).match(/^<br\s*\/?>/i);
    if (brMatch) {
      out += '<br/>';
      i += brMatch[0].length;
      continue;
    }

    // Escape bare <, {, } in prose so MDX won't parse them as JSX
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

function convertPtitMarkdown(raw, { title, description, assetPrefix }) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  let idx = 0;
  let extractedTitle = title || '';
  let extractedDesc = description || '';

  // Strip leading H1
  if (lines[idx] && lines[idx].startsWith('# ')) {
    if (!extractedTitle) extractedTitle = lines[idx].slice(2).trim();
    idx++;
    while (idx < lines.length && lines[idx].trim() === '') idx++;
  }

  // Strip optional <p class="vn-lead">...</p>
  if (lines[idx] && lines[idx].trim().startsWith('<p class="vn-lead">')) {
    const m = lines[idx].trim().match(/^<p class="vn-lead">(.*?)<\/p>$/);
    if (m && !extractedDesc) {
      extractedDesc = m[1].replace(/<[^>]+>/g, '').trim();
    }
    idx++;
    while (idx < lines.length && lines[idx].trim() === '') idx++;
  }

  const out = [];
  let inFence = false;
  let inMathBlock = false;

  for (let i = idx; i < lines.length; i++) {
    const line = lines[i];

    // Toggle fenced code block
    if (line.trimStart().startsWith('```')) {
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      continue;
    }

    // Toggle $$ display math block
    if (line.trim() === '$$') {
      inMathBlock = !inMathBlock;
      out.push(line);
      continue;
    }
    if (inMathBlock) {
      out.push(line);
      continue;
    }

    // Convert MkDocs admonition block: !!! type "Title" or collapsible ??? type "Title"
    const admMatch = line.match(/^(!{3}|\?{3}\+?)\s+(\w+)(?:\s+"([^"]*)")?\s*$/);
    if (admMatch) {
      const isCollapsible = admMatch[1].startsWith('?');
      const rawType = admMatch[2].toLowerCase();
      const calloutType = ADMONITION_MAP[rawType] || 'info';
      const calloutTitle = admMatch[3] || '';
      const bodyLines = [];
      let j = i + 1;
      while (j < lines.length) {
        const next = lines[j];
        if (next.startsWith('    ')) {
          bodyLines.push(escapeProseLine(next.slice(4), assetPrefix));
          j++;
        } else if (next.startsWith('\t')) {
          bodyLines.push(escapeProseLine(next.slice(1), assetPrefix));
          j++;
        } else if (next.trim() === '') {
          if (
            j + 1 < lines.length &&
            (lines[j + 1].startsWith('    ') || lines[j + 1].startsWith('\t'))
          ) {
            bodyLines.push('');
            j++;
          } else {
            break;
          }
        } else {
          break;
        }
      }
      if (isCollapsible) {
        out.push('<details>');
        out.push(`<summary>${escapeProseLine(calloutTitle || 'Xem đáp án', assetPrefix)}</summary>`);
        out.push('');
        for (const bl of bodyLines) out.push(bl);
        out.push('');
        out.push('</details>');
      } else {
        const titleAttr = calloutTitle
          ? ` title=${JSON.stringify(calloutTitle)}`
          : '';
        out.push(`<Callout type="${calloutType}"${titleAttr}>`);
        out.push('');
        for (const bl of bodyLines) out.push(bl);
        out.push('');
        out.push('</Callout>');
      }
      i = j - 1;
      continue;
    }

    out.push(escapeProseLine(line, assetPrefix));
  }

  const frontmatter = [
    '---',
    `title: ${JSON.stringify(extractedTitle || 'Untitled')}`,
    ...(extractedDesc ? [`description: ${JSON.stringify(extractedDesc)}`] : []),
    'bilingual: false',
    '---',
    '',
  ].join('\n');

  return frontmatter + out.join('\n').trimEnd() + '\n';
}

const JOBS = [
  {
    src: 'docs/ptit/ktmt/tong_hop_cong_thuc_va_dang_bai_ktmt.md',
    dst: 'content/docs/ptit/ktmt/tong_hop_cong_thuc_va_dang_bai_ktmt.mdx',
    title: 'Công thức & Bài tập ôn tập KTMT',
    description:
      'Tổng hợp ký hiệu, công thức cốt lõi và các dạng bài tập mẫu Kiến trúc máy tính (PTIT).',
    assetPrefix: 'ptit/ktmt',
  },
  {
    src: 'docs/ptit/vi_xu_ly/chapter_2_summary.md',
    dst: 'content/docs/ptit/vi_xu_ly/chapter_2_summary.mdx',
    title: 'Chương 2: Cấu trúc bộ vi xử lý',
    description:
      'Cấu trúc bộ vi xử lý 8086, sơ đồ khối BIU & EU, thanh ghi, phân đoạn bộ nhớ và các chế độ địa chỉ.',
    assetPrefix: 'ptit/vi_xu_ly',
  },
  {
    src: 'docs/ptit/toan_roi_lac/chuong-1-to-hop-va-logic.md',
    dst: 'content/docs/ptit/toan_roi_lac/chuong-1-to-hop-va-logic.mdx',
    title: 'Chương 1: Tổ hợp, Thuật toán & Logic',
    assetPrefix: 'ptit/toan_roi_lac',
  },
  {
    src: 'docs/ptit/toan_roi_lac/chuong-2-do-thi-va-bieu-dien.md',
    dst: 'content/docs/ptit/toan_roi_lac/chuong-2-do-thi-va-bieu-dien.mdx',
    title: 'Chương 2: Khái niệm & Biểu diễn đồ thị',
    assetPrefix: 'ptit/toan_roi_lac',
  },
  {
    src: 'docs/ptit/toan_roi_lac/chuong-3-do-thi-euler-va-hamilton.md',
    dst: 'content/docs/ptit/toan_roi_lac/chuong-3-do-thi-euler-va-hamilton.mdx',
    title: 'Chương 3: Đồ thị Euler & Hamilton',
    assetPrefix: 'ptit/toan_roi_lac',
  },
];

for (const job of JOBS) {
  const raw = fs.readFileSync(job.src, 'utf8');
  const mdx = convertPtitMarkdown(raw, job);
  fs.mkdirSync(path.dirname(job.dst), { recursive: true });
  fs.writeFileSync(job.dst, mdx, 'utf8');
  console.log(`Converted ${job.src} -> ${job.dst} (${mdx.split('\n').length} lines)`);
}
