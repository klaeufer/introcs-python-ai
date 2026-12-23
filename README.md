# Introduction to Computer Science in Python

*Principles and Practice* is an introductory textbook from the Loyola
University Chicago Computer Science Department, edited by George K.
Thiruvathukal.

## Build the book

Use Node.js 24 or newer and install `mystmd@1.15.0`. The PDF also needs Typst
and one of JuliaMono, JuliaMono Nerd Font, or DejaVu Sans Mono. EPUB requires
Pandoc with `--split-level` support.

```sh
npm install --global mystmd@1.15.0
make site          # Generate MyST site data
make html          # Generate and check the static site
make pdf           # Build the Typst PDF
make epub          # Build the EPUB from the static HTML
make all epub      # Build all three formats
```

The entry points are `_build/html/index.html`,
`_build/typst/introcs-python.pdf`, and `_build/epub/introcs-python.epub`.
For a live preview, run `myst start`. The first build may need network access
for the theme, Typst packages, and citation metadata.

Edit content in `chapters/`, and add new pages to `project.toc` in `myst.yml`.
Longer code examples live under `examples/introcs-python/` and are included
directly from their source. REPL examples are static transcripts you can try
in a local `python3` session; the old Sphinx browser execution is not included.
`requirements.txt` lists dependencies for running and testing Python examples,
not for publishing the book.