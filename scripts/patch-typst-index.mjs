/** Render the MyST subject index using stable book destinations and printed folios. */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [dir, indexJson] = process.argv.slice(2);
const source = JSON.parse(readFileSync(indexJson, 'utf8'));
/** The site's page JSON may wrap the index in nested blocks. */
function findDefinition(node) {
  if (node.type === 'definitionList') return node;
  return (node.children ?? []).map(findDefinition).find(Boolean);
}
const definition = findDefinition(source.mdast);
if (!definition) throw new Error('MyST did not generate a subject index.');

const quote = JSON.stringify;
/** Keep plain index prose literal in Typst; use chapter anchors for resolved links. */
function render(node) {
  if (node.type === 'text') return `#text(${quote(node.value)})`;
  if (node.type === 'crossReference' && node.url?.startsWith('/chapters/')) {
    const id = node.url.slice('/chapters/'.length).replace(/\/$/, '').replaceAll('/', '.');
    return `#folio(label(${quote(`course-chapter:${id}`)}))`;
  }
  const children = (node.children ?? []).map(render).join('');
  if (node.type === 'emphasis') return `#emph[${children}]`;
  if (node.type === 'listItem') return `#block(inset: (left: 1em))[${children}]\n`;
  return children;
}

const lines = definition.children.flatMap((node) => {
  if (node.type === 'definitionTerm') return [`#block[ #strong[${render(node)}] ]`];
  const out = [];
  let current = '';
  for (const child of node.children ?? []) {
    if (child.type === 'list') {
      out.push(current + '\n' + render(child));
      current = '';
    } else current += render(child);
  }
  if (current) out.push(current);
  return out;
});
writeFileSync(join(dir, 'introcs-python-chapters.genindex.typ'), `= Subject Index

#let folio(destination) = context {
  let target = query(destination).first()
  link(target.location(), str(counter(page).at(target.location()).first()))
}

#columns(2, gutter: 1.5em)[
${lines.join('\n\n')}
]
`);