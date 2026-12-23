# Site and book use the same MyST project. Serialize combined builds because
# both exports write to the shared _build directory.
MYST = myst build --strict --ci --max-size-webp 2

.NOTPARALLEL:
.PHONY: all site html pdf epub check
all: html pdf

site:
	$(MYST) --site

html:
	$(MYST) --html
	node scripts/redirects.mjs
	node scripts/check-references.mjs

pdf: site
	node scripts/build-pdf.mjs

epub: html
	node scripts/build-epub.mjs

check:
	node scripts/check-references.mjs
