```{index}
single: pathlib
single: Path object
single: file system
```

(pathlib)=

# Working with `pathlib`

The `pathlib` module, introduced in Python 3.4, represents file system
paths as objects rather than plain strings. This makes path manipulation
readable and cross-platform.

## Creating Path Objects

```{index}
single: Path(); constructor method
```

```python
from pathlib import Path

p = Path("data/numbers.txt")   # relative path
q = Path("/Users/alice/notes") # absolute path
r = Path.cwd() / "output.txt"  # build from current directory
```

## Path Attributes

```{index}
single: Path.name
single: Path.stem
single: Path.suffix
single: Path.parent
```

A `Path` object exposes the components of a path as attributes:

```python
p = Path("reports/2024/summary.csv")

print(p.name)    # filename with extension
print(p.stem)    # filename without extension
print(p.suffix)  # extension including the dot
print(p.parent)  # directory containing the file
```

Output:

```none
summary.csv
summary
.csv
reports/2024
```

## Checking Existence

```{index}
single: Path.exists()
single: Path.is_file()
single: Path.is_dir()
```

```python
p = Path("data.txt")

if p.exists():
    print("found")
if p.is_file():
    print("it is a regular file")
if p.is_dir():
    print("it is a directory")
```

## Listing Directory Contents

```{index}
single: Path.iterdir()
single: Path.glob()
```

`Path.iterdir()` yields all entries (files and subdirectories) in a
directory:

```python
for entry in Path(".").iterdir():
    print(entry.name)
```

`Path.glob(pattern)` filters by a wildcard pattern:

```python
for csv_file in Path("data").glob("*.csv"):
    print(csv_file)
```

Output (example):

```none
data/sales.csv
data/inventory.csv
```

```{index}
single: pathlib; convenience methods
```

## Reading and Writing via Path

```{index}
single: Path.read_text()
single: Path.write_text()
```

For simple cases, `Path` objects have `read_text()` and
`write_text()` convenience methods that open, operate, and close the
file automatically:

```python
content = Path("notes.txt").read_text()
Path("copy.txt").write_text(content)
```

For more control — reading line by line, appending, or writing with
formatted output — use `open()` as described in {ref}`fileread` and
{ref}`filewrite`.
