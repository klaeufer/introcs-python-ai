/** Install a fresh book PDF only after Typst compiles and layout converges. */
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { stripVTControlCharacters } from 'node:util';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('.', import.meta.url));
const pdf = join(cwd, '../_build/typst/introcs-python.pdf');
const preference = ['JuliaMono', 'JuliaMono Nerd Font', 'DejaVu Sans Mono'];

/** Use the same font search configuration as the compiler, without naming missing fonts. */
function availableCodeFonts() {
  const families = execFileSync('typst', ['fonts'], { cwd, encoding: 'utf8' });
  const available = new Set(families.trim().split(/\r?\n/));
  const fonts = preference.filter((name) => available.has(name));
  if (!fonts.length) throw new Error(`Typst could not find any code font: ${preference.join(', ')}`);
  return fonts;
}

/** Intercept MyST's compile so only a successful, verified PDF reaches the output path. */
function build(fonts) {
  const shim = mkdtempSync(join(tmpdir(), 'course-typst-'));
  try {
    const diagnostics = join(shim, 'compile.stderr');
    const compileStatus = join(shim, 'compile.status');
    const candidate = join(shim, 'introcs-python.pdf');
    // MyST 1.15 invokes `typst compile` itself and doesn't accept compiler arguments.
    writeFileSync(join(shim, 'typst'), `#!/bin/sh
PATH="$COURSE_TYPST_PATH"
export PATH
if [ "$1" = compile ]; then
  shift
  (
    set -e
    input="$1"
    dir=$(dirname "$input")
    # Relabel MyST's generated text diagrams without changing the Markdown.
    for f in "$dir"/*.typ; do
      sed 's/supplement: .Program.,/supplement: [Figure],/' "$f" > "$f.tmp"
      mv "$f.tmp" "$f"
    done
    node "${join(cwd, 'patch-typst-chapters.mjs')}" "$input"
    node "${join(cwd, 'normalize-book.mjs')}" "$dir"
    node "${join(cwd, 'patch-typst-index.mjs')}" "$dir" "${join(cwd, '../_build/site/content/chapters.genindex.json')}"
    if [ -s "$dir/main.bib" ]; then
      printf '\\n#bibliography("main.bib")\\n' >> "$input"
    fi
    typst compile --input "course-code-fonts=$COURSE_CODE_FONTS" "$input" "$COURSE_TYPST_PDF"
  ) 2>"$COURSE_TYPST_DIAGNOSTICS"
  status=$?
  echo "$status" > "$COURSE_TYPST_STATUS"
  cat "$COURSE_TYPST_DIAGNOSTICS" >&2
  exit "$status"
fi
exec typst "$@"
`, { mode: 0o700 });
    console.log(`PDF code fonts: ${fonts.join(' → ')}`);
    const result = spawnSync('myst', ['build', '--typst', '--strict', '--ci'], {
      cwd,
      stdio: 'inherit',
      env: {
        ...process.env,
        PATH: `${shim}${delimiter}${process.env.PATH}`,
        COURSE_TYPST_PATH: process.env.PATH,
        COURSE_CODE_FONTS: fonts.join('|'),
        COURSE_TYPST_DIAGNOSTICS: diagnostics,
        COURSE_TYPST_STATUS: compileStatus,
        COURSE_TYPST_PDF: candidate,
      },
    });
    if (result.error) throw result.error;
    // MyST can log the compiler error but still exit zero.
    const status = existsSync(compileStatus) ? readFileSync(compileStatus, 'utf8').trim() : null;
    if (status !== null && status !== '0') {
      throw new Error(`Typst compile step exited with status ${status}; see diagnostics above.`);
    }
    if (result.status !== 0) return result.status ?? 1;
    if (status === null) throw new Error('MyST did not complete the Typst compile step.');
    const outputFile = statSync(candidate, { throwIfNoEntry: false });
    if (!outputFile?.isFile() || outputFile.size === 0) {
      throw new Error('Typst reported success but did not produce a fresh PDF.');
    }

    // Both supported Typst versions can emit a PDF and exit zero without converging.
    const output = stripVTControlCharacters(readFileSync(diagnostics, 'utf8'));
    if (/^warning: (?:layout|document) did not converge\b/im.test(output)) {
      throw new Error('Typst layout did not converge; the generated PDF is not valid for release. Try building with JuliaMono.');
    }
    if (!readFileSync(candidate).subarray(0, 5).equals(Buffer.from("%PDF-"))) {
      throw new Error("Typst did not produce a PDF.");
    }
    copyFileSync(candidate, pdf);
    return 0;
  } finally {
    rmSync(shim, { recursive: true, force: true });
  }
}

try {
  process.exitCode = build(availableCodeFonts());
} catch (error) {
  console.error(`PDF build failed: ${error.message}`);
  process.exitCode = 1;
}