// Writes a real 301 for every old address into the Caddyfile (2 Dec 2026, SEO).
//
// Astro builds each old address (the pages folded into others, the old solution pages) as a small page that sends the
// visitor on with an instant refresh. Search engines treat that as a weak signal, so Railway's server answers those
// addresses with a permanent redirect instead. The list between the two markers in the Caddyfile is generated: run
// `npm run build` and then `node scripts/seo/caddy-redirects.mjs` whenever an address is moved or added in routes.ts.
// The small redirect pages stay in the build as the fallback for any other host.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const caddyfile = join(root, 'Caddyfile');
const BEGIN = '\t# BEGIN generated redirects (scripts/seo/caddy-redirects.mjs)';
const END = '\t# END generated redirects';

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name === 'index.html') out.push(p);
  }
  return out;
}

const caddy = readFileSync(caddyfile, 'utf8');
const lines = [];
for (const file of walk(dist).sort()) {
  const html = readFileSync(file, 'utf8').slice(0, 4000);
  const m = html.match(/<meta http-equiv="refresh" content="0;\s*url=([^"]+)"/i);
  if (!m) continue;
  const from = '/' + relative(dist, file).split(sep).slice(0, -1).join('/') + '/';
  if (from === '//') continue; // the bare domain has its own rule
  const to = m[1].replace(/&amp;/g, '&');
  // addresses the Caddyfile already sends somewhere by hand keep that rule
  if (caddy.includes(`redir ${from.replace(/\/$/, '')}*`)) continue;
  lines.push(`\tredir ${from} ${to} permanent`);
}

const start = caddy.indexOf(BEGIN);
const end = caddy.indexOf(END);
if (start < 0 || end < 0) throw new Error('Caddyfile: generated redirects markers not found');
const next = caddy.slice(0, start) + BEGIN + '\n' + lines.join('\n') + '\n' + caddy.slice(end);
writeFileSync(caddyfile, next);
console.log(`Caddyfile: ${lines.length} redirects written`);
