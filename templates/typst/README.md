# PDF book template

Based on the MIT-licensed MyST `plain_typst_book` template at upstream commit `031d1bd7f930719979f994858cf0f71a85e570a5`. See `LICENSE` and the upstream repository listed in `template.yml`.

Build with `make pdf`. The wrapper supplies the font stack, adds chapter anchors using MyST 1.15.0's generated include filenames, and renders a subject index that links to chapter folios. The template resolves site-relative chapter links using those anchors.

If a project defines a `preface` part, its headings remain in the PDF outline but do not contribute to chapter numbering. This book starts its numbered chapters with Context.