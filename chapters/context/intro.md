```{index}
single: ACM-IEEE CS2013; SP1 Social Context
single: ACM-IEEE CS2023; SP1 Social Context
```

(resources-online)=

# Resources Online

This book is designed for the introductory computer science course at Loyola
University Chicago. The materials are available to all on the web.

:::{note}
For all work in this course, install Python 3 and use the command-line
tools. The basic workflow is:

1. Write a `.py` file in a text editor (Vim or Emacs recommended).

2. Run it from the terminal:

   ```
   python3 filename.py
   ```

You can also experiment interactively by typing `python3` at the
terminal to enter the interactive shell.
:::

- The course example repository will contain all example programs referenced
  in the book. Download or clone it and keep it alongside your work.
- [python.org](https://www.python.org) is the official Python website.
  It includes documentation for the standard library and language reference.
- We recommend learning a terminal-based editor such as [Vim](https://www.vim.org)
  or [GNU Emacs](https://www.gnu.org/software/emacs/). Mastering one of these
  builds habits — editing, navigating, and running code — that transfer directly
  to any command-line environment. [Visual Studio Code](https://code.visualstudio.com) is an acceptable alternative, but you will get
  more out of it once you are comfortable working between an editor and the shell.

```{index}
single: Python; interactive shell
single: REPL
```

## The Interactive Shell

Python provides an interactive shell (also called a REPL, for
Read-Evaluate-Print Loop) that lets you type expressions and see their
values immediately. Start it by typing `python3` at your terminal:

```none
$ python3
Python 3.12.0 (default, ...)
Type "help", "copyright", "credits" or "license" for more information.
>>>
```

Type any expression and press Enter:

```
>>> 2 + 3
5
>>> "Hello, world!"
'Hello, world!'
```

This is very useful for experimenting with small pieces of code. We will use
the `>>>` prompt throughout the book to show interactive examples.

To exit the shell, type `quit()` or press Ctrl-D.

```{index}
single: Python; running examples
single: interactive shell; running examples
```

(try-it-live)=

## Running the Examples

Open `python3` in a terminal to try the interactive examples. Type the code
after the `>>>` and `...` prompts, without typing the prompts themselves.
Lines without a prompt show sample output. Change the greeting below and run
the example again; the date and time will be the moment *you* run it:

```pycon
>>> print("Hello, world!")
Hello, world!
>>> from datetime import datetime
>>> print("The current date and time is", datetime.now())
The current date and time is 2026-06-18 09:15:42.531809
```

The time shown above is only a sample; your computer prints its current date
and time.

(alt-formats)=

## Alternate Formats

This book is available in HTML, PDF, and EPUB formats. See the
[latest release](https://github.com/LoyolaChicagoBooks/introcs-python-ai/releases/latest)
for the PDF and EPUB.
