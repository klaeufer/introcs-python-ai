```{index}
single: lists of dictionaries
single: nested data
single: records
single: CRUD
single: factory function
single: ACM-IEEE CS2013; SDF3 Fundamental Data Structures
single: ACM-IEEE CS2023; SDF3 Fundamental Data Structures
```

(lists-of-dictionaries)=

# Lists of Dictionaries

:::{note}
*Source:* Contributed by PhD students in COMP 501 at Loyola University Chicago.
:::

In earlier chapters we learned that a dictionary represents a single entity with
labeled fields — one student, one product, one book. But real applications rarely
manage just one record. A school tracks hundreds of students; a store manages
thousands of products. When you need a collection of records that all share the same
structure, a **list of dictionaries** is the natural tool.

Think of it like a spreadsheet: each dictionary is one row, with consistent column
names (keys) across every row. The list holds all the rows together.

```{index}
single: lists of dictionaries; motivation
single: parallel lists; problem
```

## Why Lists of Dictionaries?

Consider tracking students with separate parallel lists:

```python
names = ["Alice", "Bob", "Charlie"]
ages  = [20,      22,    21      ]
gpas  = [3.8,     3.6,   3.9     ]
```

Adding a student means appending to three lists. Removing one means deleting from
three lists at the correct index. One mistake and the data is misaligned.

A list of dictionaries keeps each record self-contained:

```{literalinclude} ../../examples/introcs-python/lists_of_dicts/student_records.py
:end-before: # end: students
:language: python
:start-after: # start: students
```

Adding or removing a student now touches exactly one item in the list. The data
stays synchronized because each record is a complete, independent unit.

```{index}
single: one-dictionary-per-record principle
single: records; consistent structure
```

## The One-Dictionary-Per-Record Principle

Each dictionary in the list should represent exactly one complete entity.

```python
# INCORRECT — one student split across three dictionaries
students = [
    {"name": "Alice"},
    {"age": 20},
    {"gpa": 3.8},
]

# CORRECT — each dictionary is one complete student
students = [
    {"name": "Alice", "age": 20, "gpa": 3.8},
    {"name": "Bob",   "age": 22, "gpa": 3.6},
]
```

```{index}
single: factory function; record creation
single: records; validation
```

## Consistent Structure with a Factory Function

When all records must share the same keys and value types, a **factory function**
enforces that consistency:

```{literalinclude} ../../examples/introcs-python/lists_of_dicts/student_records.py
:end-before: # end: create_student
:language: python
:start-after: # start: create_student
```

The factory function is a single source of truth for what a record looks like. It
prevents key-name typos, sets sensible defaults, and catches invalid values early.

```{index}
single: lists of dictionaries; access pattern
single: dict.get(); safe access
```

## Accessing Data

Accessing data in a list of dictionaries chains two operations: a list index, then
a dictionary key. Run the example and index a different student:

```pycon
>>> students = [
...     {"name": "Alice Johnson", "age": 20, "major": "Computer Science", "gpa": 3.8},
...     {"name": "Bob Martinez", "age": 22, "major": "Mathematics", "gpa": 3.6},
...     {"name": "Charlie Davis", "age": 21, "major": "Undecided", "gpa": 3.9},
... ]
>>> first_name = students[0]["name"]
>>> last_gpa = students[-1]["gpa"]
>>> print(first_name)
Alice Johnson
>>> print(last_gpa)
3.9
```

To safely access a key that might be missing, use `.get()`, which returns a
default instead of raising `KeyError`:

```pycon
>>> students = [
...     {"name": "Alice Johnson", "age": 20, "major": "Computer Science", "gpa": 3.8},
... ]
>>> students[0].get("email", "not provided")
'not provided'
```

```{index}
single: lists of dictionaries; iteration
single: for; dict records
```

## Iterating Over Records

A `for` loop processes every record in the collection. Run it and edit the
format string:

```pycon
>>> students = [
...     {"name": "Alice Johnson", "age": 20, "major": "Computer Science", "gpa": 3.8},
...     {"name": "Bob Martinez", "age": 22, "major": "Mathematics", "gpa": 3.6},
...     {"name": "Charlie Davis", "age": 21, "major": "Undecided", "gpa": 3.9},
... ]
>>> for student in students:
...     print(f"{student['name']} ({student['major']}) — GPA: {student['gpa']}")
...
Alice Johnson (Computer Science) — GPA: 3.8
Bob Martinez (Mathematics) — GPA: 3.6
Charlie Davis (Undecided) — GPA: 3.9
```

```{index}
single: lists of dictionaries; filtering
single: list comprehension; filtering records
```

## Filtering Records

Collect records that meet a condition into a new list. Run it and change the
GPA cutoff:

```pycon
>>> students = [
...     {"name": "Alice Johnson", "age": 20, "major": "Computer Science", "gpa": 3.8},
...     {"name": "Bob Martinez", "age": 22, "major": "Mathematics", "gpa": 3.6},
...     {"name": "Charlie Davis", "age": 21, "major": "Undecided", "gpa": 3.9},
... ]
>>> honor_roll = []
>>> for student in students:
...     if student["gpa"] >= 3.7:
...         honor_roll.append(student)
...
>>> [s["name"] for s in honor_roll]
['Alice Johnson', 'Charlie Davis']
```

Or using a list comprehension, which expresses the same filter in one line:

```pycon
>>> students = [
...     {"name": "Alice Johnson", "age": 20, "major": "Computer Science", "gpa": 3.8},
...     {"name": "Bob Martinez", "age": 22, "major": "Mathematics", "gpa": 3.6},
...     {"name": "Charlie Davis", "age": 21, "major": "Undecided", "gpa": 3.9},
... ]
>>> honor_roll = [s for s in students if s["gpa"] >= 3.7]
>>> [s["name"] for s in honor_roll]
['Alice Johnson', 'Charlie Davis']
```

```{index}
single: lists of dictionaries; search
single: linear search; dict records
```

## Searching for a Record

Find the first record that matches a condition:

```{literalinclude} ../../examples/introcs-python/lists_of_dicts/student_records.py
:end-before: # end: find_student
:language: python
:start-after: # start: find_student
```

```{index}
single: lists of dictionaries; update record
single: CRUD; update
```

## Updating a Record

Locate the record and assign a new value to its key. Run it and confirm the
change took effect:

```pycon
>>> students = [
...     {"name": "Alice Johnson", "age": 20, "major": "Computer Science", "gpa": 3.8},
...     {"name": "Bob Martinez", "age": 22, "major": "Mathematics", "gpa": 3.6},
...     {"name": "Charlie Davis", "age": 21, "major": "Undecided", "gpa": 3.9},
... ]
>>> for student in students:
...     if student["name"] == "Alice Johnson":
...         student["gpa"] = 3.9
...         break
...
>>> students[0]["gpa"]
3.9
```

```{index}
single: lists of dictionaries; sorting
single: sorted(); key function
single: lambda; sort key
```

## Sorting

`sorted()` accepts a `key` function that extracts the value to sort by. Run
it and try sorting by `age` instead:

```pycon
>>> students = [
...     {"name": "Alice Johnson", "age": 20, "major": "Computer Science", "gpa": 3.8},
...     {"name": "Bob Martinez", "age": 22, "major": "Mathematics", "gpa": 3.6},
...     {"name": "Charlie Davis", "age": 21, "major": "Undecided", "gpa": 3.9},
... ]
>>> by_gpa = sorted(students, key=lambda s: s["gpa"], reverse=True)
>>> by_name = sorted(students, key=lambda s: s["name"])
>>> [s["name"] for s in by_gpa]
['Charlie Davis', 'Alice Johnson', 'Bob Martinez']
>>> [s["name"] for s in by_name]
['Alice Johnson', 'Bob Martinez', 'Charlie Davis']
```

```{index}
single: lists of dictionaries; grouping
single: dict.setdefault(); grouping
```

## Grouping Records

Collect records that share a common field value into a dictionary of lists:

```{literalinclude} ../../examples/introcs-python/lists_of_dicts/student_records.py
:end-before: # end: group_by_major
:language: python
:start-after: # start: group_by_major
```

```{index}
single: JSON; lists of dictionaries
single: json.dumps()
single: json.loads()
single: API response; Python dict
```

## Lists of Dictionaries and JSON

JSON data maps directly to Python lists and dictionaries. The `json` module
handles the conversion:

```{literalinclude} ../../examples/introcs-python/lists_of_dicts/student_records.py
:end-before: # end: json_conversion
:language: python
:start-after: # start: json_conversion
```

This makes lists of dictionaries the natural format for reading API responses and
working with data files.

## Exercises

1. Create a list of at least five product dictionaries, each with keys `id`,
   `name`, `price`, `quantity`, and `category`.
2. Write a function `total_value(products)` that returns the total inventory
   value (sum of `price * quantity` for all products).
3. Write a function `low_stock(products, threshold)` that returns a list of
   products with `quantity` below the threshold.
4. Sort the product list by price (ascending) and print the result.
5. Group the products by `category` and print how many items are in each group.
6. Write a factory function `create_product(...)` with appropriate validation,
   then rebuild the list using it.
