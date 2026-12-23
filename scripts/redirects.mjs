/** Keep Sphinx page URLs working without overwriting MyST-generated pages. */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = '_build/html';
const { projects: [book] } = JSON.parse(readFileSync('_build/site/config.json', 'utf8'));
const marker = '<!doctype html>\n<!-- Generated legacy redirect -->';

/** Preserve query strings and fragments; a plain link also works without JavaScript. */
function redirect(legacy, target, aliases = {}) {
  const path = join(root, legacy);
  if (!existsSync(join(root, target, 'index.html'))) throw new Error(`Missing redirect target ${target}`);
  if (existsSync(path) && !readFileSync(path, 'utf8').startsWith(marker)) {
    throw new Error(`Refusing to overwrite ${path}`);
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${marker}
<meta charset="utf-8">
<title>Page moved</title>
<script>
const aliases = ${JSON.stringify(aliases)};
const id = location.hash.slice(1);
const fragment = Object.hasOwn(aliases, id) ? '#' + aliases[id] : location.hash;
location.replace(${JSON.stringify(target)} + location.search + fragment);
</script>
<meta http-equiv="refresh" content="0; url=${target}">
<a href="${target}">Continue</a>
`);
}

const files = (entries) => entries.flatMap(({ file, children }) => [file, ...files(children ?? [])]);
const chapters = files(book.toc).slice(1);
if (chapters.length !== book.pages.length) throw new Error('TOC and generated page count differ.');
for (const [i, file] of chapters.entries()) {
  const old = file.replace(/^chapters\//, '').replace(/\.md$/, '.html');
  const target = '/' + book.pages[i].slug.replaceAll('.', '/') + '/';
  redirect(old, target, old === 'ui/overview.html' ? { 'terminal-user-interfaces': 'user-interfaces' } : {});
}

mkdirSync(join(root, '_public'), { recursive: true });
copyFileSync('chapters/_static/logo.png', join(root, '_public/logo.png'));
writeFileSync(join(root, 'CNAME'), 'introcs-python.cs.luc.edu\n');