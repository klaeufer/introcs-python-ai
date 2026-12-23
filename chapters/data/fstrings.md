```{index}
single: f-string
single: format string
single: ACM-IEEE CS2013; AR2 Machine Level Representation of Data
single: ACM-IEEE CS2023; AR2 Machine Level Representation of Data
```

(fstrings)=

# F-Strings and String Formatting

Combining strings with variable values is one of the most common tasks in a
program. Python's *f-strings* (formatted string literals) are the modern,
readable way to do it.

```{index}
single: f-string; basic syntax
```

## Basic F-Strings

An f-string is a string literal prefixed with `f` (or `F`). Inside the
string, any expression enclosed in curly braces `{}` is evaluated and its
value is inserted. Any Python expression can go inside `{}`. Run the example and edit the names, ages, and expressions:

```pycon
>>> name = "Alice"
>>> age = 20
>>> print(f"My name is {name} and I am {age} years old.")
My name is Alice and I am 20 years old.
>>> x = 5
>>> print(f"The square of {x} is {x ** 2}.")
The square of 5 is 25.
>>> a, b = 3, 4
>>> print(f"The hypotenuse is {(a**2 + b**2) ** 0.5:.2f}.")
The hypotenuse is 5.00.
```

```{index}
single: format specifier
```

## Format Specifiers

After the expression you can add a *format specifier* separated by a colon to
control how the value is displayed.

**Floating-point precision:** run the example and change the precision:

```pycon
>>> pi = 3.141592653589793
>>> print(f"pi ≈ {pi:.4f}")
pi ≈ 3.1416
>>> price = 9.5
>>> print(f"Price: ${price:.2f}")
Price: $9.50
```

```{index}
single: f-string; field width
single: f-string; alignment
```

**Field width and alignment:** run the example and try the alignment
specifiers in the comments below:

```pycon
>>> for i in range(1, 4):
...     print(f"{i:3}  {i**2:5}")
...
  1      1
  2      4
  3      9
```

- `:3` means: right-align in a field of width 3.
- `:<10` means: left-align in a field of width 10.
- `:^10` means: center in a field of width 10.

```{index}
single: f-string; integer format
single: f-string; binary
single: f-string; hexadecimal
```

**Integer formatting:** format specifiers are easiest to learn by experiment.
Run the example and change the values and the specifiers:

```pycon
>>> n = 255
>>> print(f"{n:d}")       # decimal
255
>>> print(f"{n:08b}")     # binary, zero-padded to 8 digits
11111111
>>> print(f"{n:x}")       # hexadecimal
ff
>>> print(f"{n:#x}")      # hexadecimal with 0x prefix
0xff
>>> pi = 3.141592653589793
>>> print(f"pi to 4 places: {pi:.4f}")
pi to 4 places: 3.1416
```

```{index}
single: str.format()
```

## Older Formatting Methods

You may encounter two older formatting styles in existing code.

*The* `.format()` *method:*

```python
print("The wall area is {} square feet.".format(wall_area))
print("Name: {0}, Age: {1}".format(name, age))
```

*Percent-style formatting* is the oldest style. Try this example:

```pycon
>>> print("pi = %.4f" % 3.14159)
pi = 3.1416
```

F-strings are preferred in new code because they are more readable and
slightly faster.

## The Painting Program Revisited

Here is the output section of the painting program using f-strings:

```python
print(f"The wall area is {wall_area} square feet.")
print(f"The ceiling area is {ceiling_area} square feet.")
```

To display the areas with exactly one decimal place:

```python
print(f"The wall area is {wall_area:.1f} square feet.")
print(f"The ceiling area is {ceiling_area:.1f} square feet.")
```
