```{index}
single: path string
single: file; path
single: absolute path
single: relative path
```

(path-strings)=

# Path Strings

When a program runs there is always a *current working directory*. Files in
that directory can be opened by their plain name, like `"data.txt"`. Files
elsewhere require a *path string* — a chain of directory names leading to
the target file.

## Absolute and Relative Paths

```{index}
single: absolute path
single: relative path
single: current working directory
```

An *absolute path* starts from the root of the file system:

```none
/Users/alice/Documents/data.txt       (macOS / Linux)
C:\Users\alice\Documents\data.txt     (Windows)
```

A *relative path* starts from the current working directory and does not
begin with a separator:

```none
data.txt                  (file in the current directory)
reports/summary.txt       (subdirectory of the current directory)
../other_project/run.py   (one level up, then into another folder)
```

`..` means "the parent directory"; `.` means "the current directory."

```{index}
single: cross-platform; paths
single: portability
```

## Cross-Platform Path Separators

```{index}
single: path separator
single: pathlib.Path; / operator
```

Windows uses `\` and macOS/Linux use `/`. Hard-coding either character
makes scripts fragile. Python's `pathlib` module handles this automatically
using the `/` operator to join path components:

```python
from pathlib import Path

p = Path("reports") / "2024" / "summary.txt"
print(p)
```

Output (macOS/Linux):

```none
reports/2024/summary.txt
```

The `/` operator always uses the correct separator for the current OS.

## Finding the Current Directory

```{index}
single: Path.cwd()
single: Path.home()
```

```python
from pathlib import Path

print(Path.cwd())    # current working directory
print(Path.home())   # user's home directory
```

Output (example):

```none
/Users/alice/projects/myapp
/Users/alice
```

Full details on working with `Path` objects — reading attributes,
checking existence, and listing directories — are in {ref}`Pathlib`.
