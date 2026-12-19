#!/usr/bin/env node
// 由 Markdown 生成静态文档站，无第三方依赖。
// 用法：node scripts/build-site.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const SITE = {
  title: '技术笔记',
  tagline: '前端 · 工具链 · 面试 学习笔记',
  repo: 'https://github.com/cherryi6081/tech-notes',
};

const PAGES = [
  { src: 'README.md', out: 'index.html', nav: '首页', desc: '目录与阅读入口', group: '' },
  {
    src: 'frontend/react.md',
    out: 'frontend/react.html',
    nav: 'React',
    desc: '官方文档学习笔记',
    group: '前端',
  },
  {
    src: 'frontend/typescript.md',
    out: 'frontend/typescript.html',
    nav: 'TypeScript',
    desc: 'TypeScript 手册',
    group: '前端',
  },
  {
    src: 'frontend/javascript.md',
    out: 'frontend/javascript.html',
    nav: 'JavaScript',
    desc: 'MDN 文档学习笔记',
    group: '前端',
  },
  {
    src: 'tooling/git.md',
    out: 'tooling/git.html',
    nav: 'Git',
    desc: '版本控制与分支工作流',
    group: '工具链',
  },
  {
    src: 'interview/written.md',
    out: 'interview/written.html',
    nav: '笔试查漏补缺',
    desc: '笔试与专项错题记录',
    group: '面试',
  },
];

const esc = (s) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const indentOf = (line) => (line.match(/^\s*/) || [''])[0].length;

const slug = (text) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');

function linkHref(href) {
  if (/^https?:\/\//.test(href)) return href;
  if (/\.md(#.*)?$/.test(href)) return href.replace(/\.md(#.*)?$/, (m, hash) => '.html' + (hash || ''));
  return href;
}

function inline(text) {
  const codes = [];
  const literals = [];
  // 反斜杠转义的标点先占位，避免被当作强调 / 链接语法
  let s = text.replace(/\\([\\`*_[\]()#+\-.!<>~|=])/g, (_m, ch) => {
    literals.push(ch);
    return '\u0001' + (literals.length - 1) + '\u0001';
  });
  s = s.replace(/`([^`\n]+)`/g, (_m, c) => {
    codes.push(c);
    return '\u0000' + (codes.length - 1) + '\u0000';
  });
  s = esc(s);
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_m, alt, src) =>
    `<img src="${src}" alt="${alt}" loading="lazy">`
  );
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, href) => {
    const out = linkHref(href);
    const ext = /^https?:\/\//.test(out);
    return `<a href="${out}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
  });
  s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(?<![\w*])\*([^*\n]+)\*(?![\w*])/g, '<em>$1</em>');
  s = s.replace(/==([^=\n]+)==/g, '<mark>$1</mark>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_m, idx) => `<code>${esc(codes[Number(idx)])}</code>`);
  s = s.replace(/\u0001(\d+)\u0001/g, (_m, idx) => esc(literals[Number(idx)]));
  return s;
}

function renderCode(buf, lang) {
  const label = lang ? `<span class="code-lang">${esc(lang)}</span>` : '<span class="code-lang"></span>';
  return (
    '<div class="code-block"><div class="code-head">' +
    label +
    '<button class="copy" type="button" aria-label="复制代码">复制</button></div>' +
    `<pre><code${lang ? ` class="language-${esc(lang)}"` : ''}>${esc(buf.join('\n'))}</code></pre></div>`
  );
}

const splitRow = (row) =>
  row
    .replace(/^\s*\|/, '')
    .replace(/\|\s*$/, '')
    .split('|')
    .map((c) => c.trim());

function renderTable(rows) {
  const head = splitRow(rows[0]);
  const align = splitRow(rows[1]).map((c) => {
    if (/^:-+:$/.test(c)) return 'center';
    if (/^-+:$/.test(c)) return 'right';
    return 'left';
  });
  const body = rows.slice(2).map(splitRow);
  const th = head
    .map((c, idx) => `<th style="text-align:${align[idx] || 'left'}">${inline(c)}</th>`)
    .join('');
  const tr = body
    .map(
      (cells) =>
        '<tr>' +
        head
          .map(
            (_c, idx) =>
              `<td style="text-align:${align[idx] || 'left'}">${inline(cells[idx] || '')}</td>`
          )
          .join('') +
        '</tr>'
    )
    .join('');
  return `<div class="table-wrap"><table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
}

function parseList(lines, start, baseIndent) {
  const ordered = /^\s*\d+\.\s/.test(lines[start]);
  const items = [];
  let i = start;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      let j = i + 1;
      while (j < lines.length && !lines[j].trim()) j++;
      if (j >= lines.length) {
        i = j;
        break;
      }
      const nextLine = lines[j];
      const nextIndent = indentOf(nextLine);
      if (/^\s{0,3}#{1,6}\s/.test(nextLine) || /^\s*\|/.test(nextLine)) break;
      const nextItem = /^(\s*)([-*+]|\d+\.)\s+/.test(nextLine);
      if (nextItem && nextIndent === baseIndent) {
        i = j;
        continue;
      }
      if (nextIndent > baseIndent) {
        i = j;
        continue;
      }
      break;
    }

    if (/^\s{0,3}#{1,6}\s/.test(line) || /^\s*---+\s*$/.test(line)) break;

    const indent = indentOf(line);
    const item = /^(\s*)([-*+]|\d+\.)\s+(.*)$/.exec(line);

    if (item && indent === baseIndent) {
      let text = item[3];
      let task = null;
      const t = /^\[( |x|X)\]\s+(.*)$/.exec(text);
      if (t) {
        task = t[1].toLowerCase() === 'x';
        text = t[2];
      }
      items.push({ text, task, extra: [] });
      i++;
      continue;
    }

    if (item && indent > baseIndent && items.length) {
      const sub = parseList(lines, i, indent);
      items[items.length - 1].extra.push(sub.html);
      i = sub.next > i ? sub.next : i + 1;
      continue;
    }

    const fence = /^(\s*)```+\s*(\S*)\s*$/.exec(line);
    if (fence && items.length && indent > baseIndent) {
      const ind = fence[1].length;
      const lang = fence[2];
      const buf = [];
      i++;
      while (i < lines.length && !/^\s*```+\s*$/.test(lines[i])) {
        buf.push(lines[i].slice(Math.min(ind, indentOf(lines[i]))));
        i++;
      }
      i++;
      items[items.length - 1].extra.push(renderCode(buf, lang));
      continue;
    }

    if (items.length && indent > baseIndent) {
      items[items.length - 1].text += ' ' + line.trim();
      i++;
      continue;
    }

    break;
  }

  const tag = ordered ? 'ol' : 'ul';
  const mark = (task) =>
    task === null || task === undefined
      ? ''
      : task
        ? '<span class="task done" aria-hidden="true"></span>'
        : '<span class="task" aria-hidden="true"></span>';
  const html =
    `<${tag}>` +
    items
      .map(
        (it) =>
          `<li>${mark(it.task)}<span>${inline(it.text)}</span>${it.extra.join('')}</li>`
      )
      .join('') +
    `</${tag}>`;
  return { html, next: i };
}

function parseMarkdown(md) {
  const source = md.replace(/\r\n/g, '\n');
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(source);
  const fmTitle = fm ? (/^title:\s*"?(.+?)"?\s*$/m.exec(fm[1]) || [])[1] : '';
  const lines = source.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n');
  const body = [];
  const toc = [];
  const used = new Map();
  let i = 0;
  let title = fmTitle || '';
  let titleFromBody = false;

  const nextId = (text) => {
    const base = slug(text) || 'section';
    const n = (used.get(base) || 0) + 1;
    used.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    const fence = /^\s*```+\s*(\S*)\s*$/.exec(line);
    if (fence) {
      const ind = indentOf(line);
      const lang = fence[1];
      const buf = [];
      i++;
      while (i < lines.length && !/^\s*```+\s*$/.test(lines[i])) {
        buf.push(lines[i].slice(Math.min(ind, indentOf(lines[i]))));
        i++;
      }
      i++;
      body.push(renderCode(buf, lang));
      continue;
    }

    const heading = /^\s{0,3}(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      let level = heading[1].length;
      const text = heading[2].trim();
      i++;
      if (level === 1) {
        const sameAsFrontmatter = fmTitle && text.replace(/\s+/g, '') === fmTitle.replace(/\s+/g, '');
        if (!titleFromBody && (sameAsFrontmatter || !fmTitle)) {
          title = text;
          titleFromBody = true;
          continue;
        }
        // 正文里用一级标题作章节分节时，降为二级标题保留在目录中
        level = 2;
      }
      const id = nextId(text);
      if (level <= 3) toc.push({ level, id, text });
      body.push(
        `<h${level} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true">#</a>${inline(text)}</h${level}>`
      );
      continue;
    }

    if (/^\s*---+\s*$/.test(line)) {
      body.push('<hr>');
      i++;
      continue;
    }

    if (/^\s*>/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      const paras = buf
        .join('\n')
        .split(/\n\s*\n/)
        .filter((p) => p.trim())
        .map((p) => `<p>${p.split('\n').map((l) => inline(l.trim())).join(' ')}</p>`)
        .join('');
      body.push(`<blockquote>${paras}</blockquote>`);
      continue;
    }

    if (/^\s*\|/.test(line) && /^\s*\|[\s:|-]+\|\s*$/.test((lines[i + 1] || '').trim())) {
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        rows.push(lines[i].trim());
        i++;
      }
      body.push(renderTable(rows));
      continue;
    }

    if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
      const res = parseList(lines, i, indentOf(line));
      body.push(res.html);
      i = res.next > i ? res.next : i + 1;
      continue;
    }

    const buf = [];
    while (i < lines.length && lines[i].trim()) {
      const cur = lines[i];
      if (
        /^\s*```/.test(cur) ||
        /^\s{0,3}#{1,6}\s/.test(cur) ||
        /^\s*>/.test(cur) ||
        /^\s*\|/.test(cur) ||
        /^\s*---+\s*$/.test(cur) ||
        /^\s*([-*+]|\d+\.)\s+/.test(cur)
      ) {
        break;
      }
      buf.push(cur.trim());
      i++;
    }
    if (buf.length) body.push(`<p>${inline(buf.join(' '))}</p>`);
    else i++;
  }

  return { title, body: body.join('\n'), toc };
}

function relPrefix(out) {
  const depth = out.split('/').length - 1;
  return depth > 0 ? '../'.repeat(depth) : '';
}

function buildPage(page, parsed, index) {
  const rel = relPrefix(page.out);
  const titleText = parsed.title || SITE.title;
  const docTitle = page.out === 'index.html' ? SITE.title : `${titleText} · ${SITE.title}`;

  let currentGroup = '';
  const pageLinks = PAGES.map((p) => {
    let head = '';
    if (p.group && p.group !== currentGroup) {
      head = `<p class="nav-label">${esc(p.group)}</p>`;
      currentGroup = p.group;
    }
    const active = p.out === page.out ? ' is-active' : '';
    return (
      head +
      `<a class="page-link${active}" href="${rel}${p.out}"><span class="page-name">${esc(p.nav)}</span><span class="page-desc">${esc(p.desc)}</span></a>`
    );
  }).join('');

  const sections = parsed.toc
    .filter((t) => t.level <= 3)
    .map((t) => `<li class="lvl-${t.level}"><a href="#${t.id}" data-id="${t.id}">${inline(t.text)}</a></li>`)
    .join('');

  const sectionsHtml = sections
    ? `<p class="nav-label">本页内容</p>\n      <ol id="tocList">${sections}</ol>`
    : '<p class="nav-label">本页内容</p>\n      <p class="nav-empty">本页未设置小标题</p>';

  const prev = PAGES[index - 1];
  const next = PAGES[index + 1];
  const pager = [
    prev
      ? `<a class="pager prev" href="${rel}${prev.out}"><span class="pager-dir">上一页</span><span class="pager-title">${esc(prev.nav)}</span></a>`
      : '<span class="pager placeholder"></span>',
    next
      ? `<a class="pager next" href="${rel}${next.out}"><span class="pager-dir">下一页</span><span class="pager-title">${esc(next.nav)}</span></a>`
      : '<span class="pager placeholder"></span>',
  ].join('');

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(docTitle)}</title>
<meta name="description" content="${esc(SITE.tagline)}。${esc(page.desc)}">
<link rel="stylesheet" href="${rel}assets/site.css">
</head>
<body>
<div class="progress" aria-hidden="true"><span id="progress"></span></div>

<header class="topbar">
  <button class="menu-btn" id="menuBtn" type="button" aria-label="打开目录" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
  <span class="topbar-title">${esc(page.nav)}</span>
  <button class="theme-btn icon" id="themeBtnMobile" type="button" aria-label="切换主题">◐</button>
</header>

<div class="layout">
  <aside class="sidebar" id="sidebar">
    <div class="brand">
      <a class="brand-link" href="${rel}index.html">${esc(SITE.title)}</a>
      <p class="brand-sub">${esc(SITE.tagline)}</p>
    </div>

    <nav class="pages" aria-label="文档">
${pageLinks}
    </nav>

    <nav class="sections" aria-label="本章目录">
${sectionsHtml}
    </nav>

    <div class="side-foot">
      <button class="theme-btn" id="themeBtn" type="button" aria-label="切换主题">
        <span class="theme-icon">◐</span><span id="themeLabel">深色</span>
      </button>
      <a class="repo-link" href="${SITE.repo}" target="_blank" rel="noopener noreferrer">GitHub 仓库</a>
    </div>
  </aside>

  <main class="content" id="top">
    <article class="doc">
      <header class="hero">
        <p class="eyebrow">${esc(page.nav)}</p>
        <h1>${esc(titleText)}</h1>
        <p class="hero-sub">${esc(page.desc)}</p>
      </header>
${parsed.body}
      <nav class="pager-nav" aria-label="翻页">${pager}</nav>
    </article>

    <footer class="doc-foot">
      <p>正文源自个人 Obsidian 笔记，章节结构、技术内容与代码块保持原样，仅做站点化排版与链接转换。</p>
      <p><a href="${SITE.repo}" target="_blank" rel="noopener noreferrer">cherryi6081 / tech-notes</a></p>
    </footer>
  </main>
</div>

<div class="scrim" id="scrim"></div>
<button class="to-top" id="toTop" type="button" aria-label="回到顶部">↑</button>
<script src="${rel}assets/site.js" defer></script>
</body>
</html>
`;
}

PAGES.forEach((page, idx) => {
  const md = fs.readFileSync(path.join(ROOT, page.src), 'utf8');
  const parsed = parseMarkdown(md);
  const html = buildPage(page, parsed, idx);
  const outPath = path.join(ROOT, page.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`${page.src} -> ${page.out}  (${parsed.toc.length} 个章节锚点)`);
});
