/** Isolate Typst's automatic section labels, which are page-local in HTML. */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
const paths = readdirSync(dir).filter((name) => /^introcs-python-chapters\..+\.typ$/.test(name));
const chapters = new Map(paths.map((name) => [name, readFileSync(join(dir, name), 'utf8')]));
const label = /(?<=\s)<([\w.:-]+)>(?=\s|$)/g;
const owners = new Map();
for (const [name, text] of chapters) {
  for (const [, id] of text.matchAll(label)) {
    if (!owners.has(id)) owners.set(id, new Set());
    owners.get(id).add(name);
  }
}

/** Duplicate automatic section labels are local to their chapter in HTML. */
function qualify(name, id) {
  return `${name.slice('introcs-python-chapters.'.length, -4)}:${id}`;
}

for (const [name, text] of chapters) {
  if (name.endsWith('.genindex.typ')) continue;
  const scoped = (id) => owners.get(id)?.size > 1 && owners.get(id).has(name) ? qualify(name, id) : id;
  const result = text.replace(label, (_, id) => `<${scoped(id)}>`)
    .replace(/#link\(<([\w.:-]+)>\)/g, (_, id) => {
      const choices = owners.get(id);
      return `#link(<${choices?.size > 1 && !choices.has(name) ? qualify(choices.values().next().value, id) : scoped(id)}>)`;
    });

  writeFileSync(join(dir, name), result);
}