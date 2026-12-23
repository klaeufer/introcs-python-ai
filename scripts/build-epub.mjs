/** Bundle rendered MyST chapter bodies into a portable EPUB using Pandoc. */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const site = resolve('_build/html');
const output = resolve('_build/epub/introcs-python.epub');
const { projects: [book] } = JSON.parse(readFileSync('_build/site/config.json', 'utf8'));
const pages = new Map(book.pages.map((page) => ['/' + page.slug.replaceAll('.', '/'), page]));
const bodies = new Map([...pages].map(([path]) => {
  const html = readFileSync(`${site}${path}/index.html`, 'utf8');
  const marker = '<div id="skip-to-article"></div>';
  const start = html.indexOf(marker);
  const end = html.indexOf('</article>', start);
  if (start < 0 || end < 0) throw new Error(`No complete article in ${path}`);
  return [path, html.slice(start + marker.length, end)];
}));

/** Scope fragment IDs to their pages, then make site links and assets portable. */
function chapter(path, page) {
  const id = page.slug;
  const heading = `h${Math.min(page.level, 6)}`;
  const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const body = bodies.get(path)
    .replace(/<div class="myst-footer-links\b[\s\S]*$/, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/\s(?:srcset|sizes)="[^"]*"/g, '')
    .replace(/\bid="([^"]+)"/g, (_, fragment) => `id="${id}-${fragment}"`)
    .replace(/\b(src|href)="([^"]+)"/g, (original, attribute, url) => {
      if (url.startsWith('#')) return `${attribute}="#${id}-${url.slice(1)}"`;
      if (url.startsWith('/_public/')) return `${attribute}="${site}${url}"`;
      const [pathname, fragment] = url.split('#');
      const destinationPath = pathname.replace(/\/$/, '');
      const destination = pages.get(destinationPath);
      if (destination) {
        // Pandoc drops IDs on some HTML containers, including MyST index markers.
        // Keep index entries navigable at chapter level instead of creating dead links.
        const keepFragment = fragment && page.slug !== 'chapters.genindex'
          && bodies.get(destinationPath).includes(`id="${fragment}"`);
        return `${attribute}="#${destination.slug}${keepFragment ? '-' + fragment : ''}"`;
      }
      return original;
    });
  return `<${heading} id="${id}">${escape(page.title)}</${heading}>\n${body}`;
}

mkdirSync(resolve('_build/epub'), { recursive: true });
execFileSync('pandoc', ['--from=html', '--to=epub3', '--toc', '--split-level=2',
  '--metadata', `title=${book.title}: ${book.subtitle}`, '--metadata', 'lang=en-US',
  ...book.authors.flatMap(({ name }) => ['--metadata', `author=${name}`]),
  '--output', output], { input: [...pages].map(([path, page]) => chapter(path, page)).join('\n'),
  stdio: ['pipe', 'inherit', 'inherit'] });
console.log(`Built ${output}`);