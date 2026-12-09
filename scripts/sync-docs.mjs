// Copies the docs in content/docs (markdown with a little Jekyll-style front matter and {% link %} tags) into Starlight's content
// folder, turning the Jekyll parts into what Starlight understands:
//   {% link page.md %}      -> a site link (/page/), with the base path
//   {% raw %}...{% endraw %} -> the text inside, left as written
//   "# Title" + {: .no_toc } -> dropped (Starlight shows the front matter title), "1. TOC {:toc}" -> dropped (Starlight has its own)
//   {: .note } / {: .warning } before a paragraph -> a Starlight aside (:::note / :::caution)
//   nav_order / parent / has_children -> the sidebar, returned by sync() for astro.config.mjs
// The output folder is generated: edit content/docs, never src/content/docs.
// The Sqiril Copilot version the install page names is content/version.json (keep it equal to the app's package.json).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const CONTENT = path.resolve(here, '../content');
export const DOCS = path.join(CONTENT, 'docs');
/** The app version the install page names. */
export const VERSION = JSON.parse(fs.readFileSync(path.join(CONTENT, 'version.json'), 'utf8')).version;
const OUT = path.resolve(here, '../src/content/docs');

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  if (e.name.startsWith('_') || e.name.startsWith('.')) return [];
  return e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.md') ? [path.join(d, e.name)] : [];
});

/** Front matter as a flat object (the docs use only simple `key: value` lines). */
export function parseFront(text) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i < 0) continue;
    let v = line.slice(i + 1).trim();
    if (/^-?\d+$/.test(v)) v = Number(v); else if (v === 'true' || v === 'false') v = v === 'true'; else v = v.replace(/^(['"])(.*)\1$/, '$2');
    data[line.slice(0, i).trim()] = v;
  }
  return { data, body: text.slice(m[0].length) };
}

/** The site path of a docs file: index.md -> /, user/index.md -> /user/, user/tour.md -> /user/tour/. */
export const slugOf = (rel) => rel.replace(/\\/g, '/').replace(/\.md$/, '').replace(/(^|\/)index$/, '');
export const urlOf = (rel, base = '/') => `${base.replace(/\/?$/, '/')}${slugOf(rel) ? slugOf(rel) + '/' : ''}`;

/** The markdown body, with Jekyll and kramdown syntax made plain. */
export function convertBody(body, base = '/') {
  const raws = [];
  let s = body.replace(/\r/g, '').replace(/\{% raw %\}([\s\S]*?)\{% endraw %\}/g, (_, inner) => `\u0000RAW${raws.push(inner) - 1}\u0000`);
  s = s.replace(/\{% link ([^ ]+) %\}/g, (_, rel) => urlOf(rel, base));
  s = s.replace(/^\s*# [^\n]*\n/, ''); // a leading H1 repeats the title, which Starlight shows
  s = s.replace(/^\{: \.no_toc[^}]*\}\n/gm, '');
  s = s.replace(/^1\. TOC\n\{:toc\}\n?/gm, '');
  s = s.replace(/^\{: \.(note|warning|important|highlight)\s*\}\n([\s\S]*?)(?=\n\n|\n?$)/gm, (_, kind, para) => {
    const type = kind === 'warning' ? 'caution' : kind === 'important' ? 'danger' : kind === 'highlight' ? 'tip' : 'note';
    return `:::${type}\n${para}\n:::`;
  });
  s = s.replace(/\u0000RAW(\d+)\u0000/g, (_, n) => raws[Number(n)]);
  return s.replace(/^\n+/, '');
}

const yamlStr = (v) => JSON.stringify(String(v));

/** Copies the docs and returns the sidebar for Starlight. */
export function sync({ base = '/', quiet = false } = {}) {
  const pages = walk(DOCS)
    .map((f) => {
      const rel = path.relative(DOCS, f).replace(/\\/g, '/');
      const { data, body } = parseFront(fs.readFileSync(f, 'utf8'));
      return { rel, data, body };
    })
    ;

  fs.rmSync(OUT, { recursive: true, force: true });
  for (const p of pages) {
    if (p.rel === 'index.md') continue; // the home page is src/pages/index.astro
    const fm = [`title: ${yamlStr(p.data.title || slugOf(p.rel))}`];
    if (p.data.description) fm.push(`description: ${yamlStr(p.data.description)}`);
    const out = path.join(OUT, p.rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const body = convertBody(p.body, base);
    fs.writeFileSync(out, `---\n${fm.join('\n')}\n---\n\n<!-- Generated from content/docs/${p.rel} by scripts/sync-docs.mjs. Edit that file instead. -->\n\n${body}`);
  }

  // Sidebar: pages with has_children become groups (their index first, as "Overview"); the rest are links. Both sorted by nav_order.
  const order = (p) => (typeof p.data.nav_order === 'number' ? p.data.nav_order : 999);
  const byOrder = (a, b) => order(a) - order(b) || String(a.data.title).localeCompare(String(b.data.title));
  const item = (label, p) => (slugOf(p.rel) ? { label, slug: slugOf(p.rel) } : { label, link: base });
  const top = pages.filter((p) => !p.data.parent).sort(byOrder);
  const sidebar = top.map((p) => {
    if (!p.data.has_children) return item(p.data.title, p);
    const kids = pages.filter((c) => c.data.parent === p.data.title).sort(byOrder);
    return { label: p.data.title, items: [item('Overview', p), ...kids.map((c) => item(c.data.title, c))] };
  });
  if (!quiet) console.log(`sync-docs: ${pages.length} pages from content/docs -> src/content/docs/ (v${VERSION})`);
  return sidebar;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) sync({ base: process.env.DOCS_BASE || '/' });
