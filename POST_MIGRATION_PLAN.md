I would prioritize restoring the live Python examples as the next major feature of the migration. They are particularly valuable in an introductory programming textbook, where students should be able to experiment with an expression immediately after encountering it.

**The good news is that MyST already supports in-browser Python execution using JupyterLite and Pyodide.** We don't need to bring Sphinx back, maintain a separate Jupyter server, or abandon static GitHub Pages hosting.

I also confirmed that our generated website already contains the `thebe-lite` JavaScript bundles, although we haven't enabled or integrated them.

## 1. What we want to restore

The previous Sphinx implementation provided a particularly nice pedagogical experience:

- Students see a conventional Python REPL transcript.
- A **Try it live ▶** button appears alongside the example.
- Clicking it opens an editable Python environment embedded in the page.
- Students can modify and execute the example.
- Python runs entirely in the browser.
- No account, Python installation, or remote computation server is required.
- PDF and EPUB readers see the original transcript and expected output.

I would preserve that experience rather than redesign the textbook around computational notebooks.

## 2. Available approaches

I've investigated three viable approaches.

| Feature | Native MyST + Thebe Lite | MyST Pyodide plugin | Custom Pyodide integration |
|---|---|---|---|
| Browser-based execution | ✅ | ✅ | ✅ |
| Static GitHub Pages hosting | ✅ | ✅ | ✅ |
| Editable Python | ✅ | ✅ | ✅ |
| Individual example activation | Requires investigation | ✅ | ✅ |
| Preserve existing `pycon` markup | Requires adaptation | Requires adaptation | ✅ |
| Preserve REPL output semantics | Requires adaptation | Requires adaptation | ✅ With implementation |
| Control over student experience | Moderate | Moderate | High |
| Maintenance burden | Low | Moderate | Higher |
| No separate Jupyter server | ✅ | ✅ | ✅ |

### Option A — Native MyST execution with Thebe Lite

MyST provides built-in in-page execution using JupyterLite's WebAssembly-based Python environment. It can be enabled through the project's Jupyter configuration. The feature is currently documented as beta. ([mystmd.org](https://mystmd.org/guide/in-page-execution?utm_source=openai))

This is the most natural starting point because the relevant infrastructure is already distributed with our MyST site theme.

The limitation is that MyST's native execution model is oriented toward executable documents and notebook-style code cells, whereas our book contains carefully curated REPL transcripts. ([mystmd.org](https://mystmd.org/guide/notebooks-with-markdown?utm_source=openai))

I would investigate this first, particularly the lower-level Thebe Lite integration, before introducing another runtime.

### Option B — MyST's community `pyodide-editable` plugin

There is also an existing community plugin specifically designed for editable, browser-executed Python cells in MyST.

It supports examples involving `pandas` and `matplotlib` as well as ordinary Python, making it interesting for our later chapters. ([contrib.mystmd.org](https://contrib.mystmd.org/myst-plugins/pyodide-editable/?utm_source=openai))

However, adopting its directive directly would introduce another authoring convention and potentially couple our content to a particular plugin.

It is worth evaluating as an implementation component, but I would not immediately convert our 232 examples to its syntax.

### Option C — A lightweight, textbook-specific integration

Use the existing in-browser Python infrastructure, but provide our own small integration layer responsible for:

- Recognizing curated REPL examples.
- Extracting executable Python.
- Presenting an editor.
- Preserving interactive expression output.
- Running and resetting individual examples.
- Keeping interactive controls out of PDF and EPUB.

Thebe's lower-level API is explicitly designed to support custom user interfaces and kernel connections, including JupyterLite. ([mystmd.org](https://mystmd.org/thebe?utm_source=openai))

**My recommendation is a combination of A and C:** reuse the established execution infrastructure, while retaining control of the textbook-specific authoring and student experience.

## 3. Preserve the existing Markdown

This is an important architectural requirement.

We already have **232 `pycon` blocks**, corresponding to the 232 original `try_examples` directives. We should take advantage of that.

For example, [chapters/data/arithmetic.md](/Users/laufer/Work/writing/introcs-python-ai/chapters/data/arithmetic.md#L61) currently contains:

````markdown
```pycon
>>> type(42)
<class 'int'>
>>> type(3.14)
<class 'float'>
```
````

I would leave that source unchanged.

The website would initially display something like:

```text
┌───────────────────────────────────────────┐
│ >>> type(42)                              │
│ <class 'int'>                             │
│ >>> type(3.14)                            │
│ <class 'float'>                           │
├───────────────────────────────────────────┤
│                         [ Try it live ▶ ] │
└───────────────────────────────────────────┘
```

After activation:

```text
┌─ Python ──────────────────────────────────┐
│ 1 │ type(42)                              │
│ 2 │ type(3.14)                            │
│ 3 │                                       │
├───────────────────────────────────────────┤
│ [ ▶ Run ]  [ Reset ]  [ Show original ]   │
├───────────────────────────────────────────┤
│ Output                                    │
│ <class 'int'>                             │
│ <class 'float'>                           │
└───────────────────────────────────────────┘
```

The student could then change either expression and rerun it.

The original Markdown would remain the single source of truth for:

- Executable statements.
- Sample input.
- Expected output.
- HTML presentation.
- PDF presentation.
- EPUB presentation.

There would be no duplicate Python snippets to maintain.

## 4. An important technical detail: REPL semantics

This is where simply replacing `pycon` with executable notebook cells would be inadequate.

Consider this example:

```pycon
>>> 2 + 3
5
>>> 2 * 3
6
>>> 2 ** 3
8
```

Removing the prompts and running the resulting text as a conventional Python script would produce **no output**. A conventional notebook cell would ordinarily display only the final expression's result.

Neither behavior is appropriate for this textbook.

Our execution adapter needs to reproduce Python's interactive behavior:

- Display the result of each expression.
- Suppress implicit display of `None`.
- Preserve explicit `print()` output.
- Support multiline statements and function definitions.
- Handle continuation prompts (`...`).
- Preserve variable bindings within an example.
- Display exceptions naturally.
- Allow subsequent statements to execute after an expected exception, as in a REPL.

For example, [chapters/decisions/reviewdecisions.md](/Users/laufer/Work/writing/introcs-python-ai/chapters/decisions/reviewdecisions.md#L16) contains multiline conditional statements:

```pycon
>>> x = 7
>>> if x > 5:
...     print("big")
...
big
>>> if x > 10:
...     print("very big")
... else:
...     print("not very big")
...
not very big
```

I would use Python's own parsing and interactive compilation facilities rather than attempt to interpret Python syntax using JavaScript regular expressions.

## 5. Proposed architecture

Keep this feature separate from both the Typst publishing infrastructure and the textbook's prose.

```text
MyST Markdown
    │
    ├── pycon transcript
    │       │
    │       ├── HTML
    │       │     ├── Original transcript
    │       │     ├── Try it live button
    │       │     └── Browser execution adapter
    │       │             └── Python runtime
    │       │
    │       ├── Typst PDF
    │       │     └── Original transcript
    │       │
    │       └── EPUB
    │             └── Original transcript
    │
    └── Ordinary Python code blocks
            └── Unchanged
```

A possible repository organization would be:

```text
introcs-python-ai/
├── myst.yml
├── Makefile
├── version.mjs
├── chapters/
│   ├── style.css
│   └── ...
├── scripts/
│   ├── build-pdf.mjs
│   ├── build-epub.mjs
│   ├── check-references.mjs
│   ├── check-examples.mjs          # New
│   └── ...
├── interactive/                    # New
│   ├── try-python.mjs
│   ├── transcript.mjs
│   ├── runtime.mjs
│   └── try-python.css
└── templates/
    └── typst/
```

The exact organization would depend on the results of the native MyST integration prototype.

I would prefer a proper MyST integration over postprocessing generated HTML, particularly because the book theme supports client-side navigation.

## 6. Runtime behavior

I recommend the following defaults.

| Concern | Proposed behavior |
|---|---|
| Python initialization | Lazy, upon first activation |
| Runtime reuse | Reuse the loaded runtime where practical |
| Example state | Independent namespace per example by default |
| Repeated execution | Start from a clean namespace unless explicitly configured otherwise |
| Editor contents | Retain student edits until reset or navigation |
| Reset | Restore original executable source |
| Long-running programs | Provide Stop or restart capability |
| Infinite loops | Keep execution off the browser's main UI thread |
| Loading failure | Retain the original readable transcript |
| Mobile devices | Responsive editor and controls |
| Accessibility | Keyboard-accessible controls and announced execution status |
| PDF and EPUB | No interactive controls or runtime dependencies |
| Hosting | Continue using static GitHub Pages |

The independent namespace is especially important for an introductory course. Students shouldn't encounter unexpected behavior because they modified a variable in an unrelated example earlier on the page.

If particular examples intentionally depend on earlier definitions, we'll identify those during the audit and provide explicit setup or controlled session sharing.

## 7. Audit the 232 examples before enabling them

Not every transcript is necessarily self-contained or browser-compatible.

I would classify them into categories:

| Category | Treatment |
|---|---|
| Arithmetic and expressions | Direct execution |
| Strings, lists, tuples, dictionaries | Direct execution |
| Functions and classes | Interactive compilation |
| Loops and conditionals | Multiline execution |
| Intentional exceptions | Preserve REPL exception behavior |
| Random numbers and dates | Allow nondeterministic results |
| Examples requiring previous definitions | Explicit initialization or session dependency |
| `input()` examples | Browser input integration |
| Filesystem examples | Review for virtual filesystem support |
| Network-dependent examples | Explicit compatibility review |
| Third-party packages | Evaluate individually |

I would initially limit activation to the existing curated `pycon` examples. Ordinary `python` fences and external `literalinclude` programs should remain static unless we explicitly decide otherwise.

## 8. Implementation plan

### Phase 1 — Technical prototype

Test the native MyST/Thebe Lite execution path with representative examples:

- [Arithmetic](/Users/laufer/Work/writing/introcs-python-ai/chapters/data/arithmetic.md)
- [Variables](/Users/laufer/Work/writing/introcs-python-ai/chapters/data/variables.md)
- [Functions](/Users/laufer/Work/writing/introcs-python-ai/chapters/functions/firstfunc.md)
- [Decisions](/Users/laufer/Work/writing/introcs-python-ai/chapters/decisions/reviewdecisions.md)
- [Dataclasses](/Users/laufer/Work/writing/introcs-python-ai/chapters/classes/dataclasses.md)

Verify individual activation, editable code, execution semantics, runtime isolation, and navigation behavior before committing to the integration architecture.

### Phase 2 — Restore the complete experience

- Enable all compatible curated examples.
- Add loading, execution, reset, stop, and original-transcript controls.
- Integrate styling with `book-theme`, including dark mode.
- Restore the **Try it live ▶** instructional language.
- Restore the browser-execution introduction in [chapters/context/intro.md](/Users/laufer/Work/writing/introcs-python-ai/chapters/context/intro.md).
- Preserve the instructions for local Python installation and coursework.

### Phase 3 — Automated verification

- Inventory all 232 transcripts.
- Validate extraction of executable Python.
- Test deterministic examples against their expected output.
- Check multiline input and intentional exceptions.
- Test representative examples in an actual browser.
- Verify browser navigation does not duplicate or lose controls.
- Confirm the website remains readable without JavaScript or a successfully loaded Python runtime.
- Rebuild HTML, Typst PDF, and EPUB to verify no publishing regressions.

### Phase 4 — Optional expansion

After restoring parity with the original Sphinx website, consider extending browser execution to selected examples involving:

- NumPy
- pandas
- Matplotlib
- Data visualization
- Simulations
- Functional programming experiments

I would treat this as an enhancement rather than a prerequisite for restoring the original functionality.

## 9. Long-term authoring convention

Ideally, contributors should need to learn only three conventions:

| MyST markup | Meaning |
|---|---|
| `pycon` | Interactive Python REPL transcript with expected output |
| `python` | Ordinary Python source listing |
| `{literalinclude}` | Code maintained in an external source file |

No Jupyter notebooks required. No duplicated executable source. No Sphinx-specific directives. No embedded JavaScript in chapter Markdown.

---

**My recommendation is to restore the live examples through progressive enhancement of the existing `pycon` blocks, using the browser execution infrastructure already available in MyST wherever possible.**

That preserves the pedagogical experience of the original website while keeping the textbook source portable, maintainable, and independent of any particular publishing template. It also gives us a potentially reusable interactive Python component for your other MyST-based textbooks.