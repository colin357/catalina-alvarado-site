// Post-build checks. Run after `npm run build`. Fails on broken links, bad metadata, invalid JSON-LD,
// schema that doesn't match visible text, and topics Catalina asked to keep off the site.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
const root = new URL('../dist/', import.meta.url).pathname;
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? walk(join(d, f.name)) : [join(d, f.name)]));
const pages = walk(root).filter((f) => f.endsWith('.html'));
const errors = [], titles = new Map(), descs = new Map();
const decode = (s) => s.replace(/&#39;|&#x27;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const text = (h) => decode(h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const html = new Map(pages.map((p) => [relative(root, p), readFileSync(p, 'utf8')]));
const resolve = (href) => { const p = href.split(/[?#]/)[0]; return p === '/' ? 'index.html' : [p.slice(1), p.slice(1) + '.html'].find((c) => existsSync(join(root, c)) && /\.\w+$/.test(c)); };

for (const [name, h] of html) {
  const err = (m) => errors.push(`${name}: ${m}`);
  const title = decode(h.match(/<title>(.*?)<\/title>/s)?.[1] ?? ''), desc = decode(h.match(/<meta name="description" content="(.*?)"/s)?.[1] ?? '');
  const noindex = /content="noindex"/.test(h);
  if (!title) err('no title'); if (!desc) err('no description');
  if (desc.length > 165) err(`description is ${desc.length} characters`);
  if (titles.has(title)) err(`title duplicates ${titles.get(title)}`); titles.set(title, name);
  if (descs.has(desc)) err(`description duplicates ${descs.get(desc)}`); descs.set(desc, name);
  if ((h.match(/<h1[\s>]/g) ?? []).length !== 1) err('needs exactly one h1');
  if (!noindex && !/rel="canonical"/.test(h)) err('no canonical');
  for (const [tag] of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt(=|\s|>)/.test(tag)) err('img without alt');
  for (const [, href] of h.matchAll(/href="(\/[^"]*)"/g)) {
    const target = resolve(href), hash = href.split('#')[1];
    if (!target) err(`broken link ${href}`);
    else if (hash && !new RegExp(`id="${hash}"`).test(html.get(target) ?? '')) err(`missing anchor ${href}`);
  }
  const visible = text(h);
  for (const [, j] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let g; try { g = JSON.parse(j)['@graph']; } catch { err('invalid JSON-LD'); continue; }
    for (const n of g.filter((n) => n['@type'] === 'FAQPage').flatMap((n) => n.mainEntity))
      for (const s of [n.name, n.acceptedAnswer.text]) if (!visible.includes(s.replace(/\s+/g, ' '))) err(`FAQ schema text not visible: "${s.slice(0, 60)}"`);
  }
  if (/\bITIN\b/i.test(visible)) err('mentions ITIN loans (off-limits topic)');
  if (/\d(\.\d+)?% (APR|interest)|today.s rates|current rates|rates (are|have) (falling|rising|low|high|dropp)/i.test(visible)) err('talks about rates (off-limits topic)');
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`${html.size} pages checked, no problems.`);
