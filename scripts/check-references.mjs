/** Audit the generated MyST navigation, references, and Sphinx redirects. */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const { projects: [book] } = JSON.parse(readFileSync('_build/site/config.json', 'utf8'));
const site = '_build/html';
const pages = [{ slug: 'index' }, ...book.pages];

/** Walk the structural page AST rather than parsing embedded rendering state. */
function check(node, page) {
  if (node.type === 'crossReference') assert.notEqual(node.resolved, false, `${page}: ${node.label}`);
  if (node.type === 'link') {
    assert.doesNotMatch(node.url ?? '', /^(?![a-z]+:|\/\/)[^#?]+\.md(?:[?#]|$)/i,
      `${page}: unresolved Markdown page ${node.url}`);
  }
  for (const child of node.children ?? []) check(child, page);
}

for (const { slug } of pages) {
  const html = join(site, slug === 'index' ? '' : slug.replaceAll('.', '/'), 'index.html');
  assert.ok(existsSync(html), html);
  const { mdast } = JSON.parse(readFileSync(join(site, `${slug}.json`), 'utf8'));
  check(mdast, slug);
}
const index = readFileSync(join(site, 'chapters/genindex/index.html'), 'utf8');
assert.match(index, /id="index-heading-a"/);
assert.match(index, /Subject Index/);
assert.equal(readFileSync(join(site, 'CNAME'), 'utf8').trim(), 'introcs-python.cs.luc.edu');
console.log(`Verified ${pages.length} HTML pages and their MyST references.`);