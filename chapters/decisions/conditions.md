```{index}
single: Boolean
single: bool
single: True
single: False
single: ACM-IEEE CS2013; SDF2 Fundamental Programming Concepts
single: ACM-IEEE CS2023; SDF2 Fundamental Programming Concepts
```

(simple-conditions)=

# Conditions

So far all our programs have executed instructions sequentially. But many
problems require making a *decision*: do one thing if some condition is true,
something else otherwise.

A *condition* is an expression whose value is either `True` or `False`.
These are Python's *Boolean* values (named after 19th-century mathematician
George Boole), and their type is `bool`. Run the example to evaluate
these comparisons and edit the numbers:

```pycon
>>> 2 < 5
True
>>> 3 > 7
False
>>> x = 11
>>> x > 10
True
>>> 2 * x < x
False
```

```{index}
single: comparison operators; ==
single: !=
single: <
single: >
single: <=
single: >=
```

## Comparison Operators

The basic comparison operators that produce Boolean results are:

```{list-table}
:header-rows: 1

* - Operator
  - Meaning
* - `==`
  - Equal to
* - `!=`
  - Not equal to
* - `<`
  - Less than
* - `>`
  - Greater than
* - `<=`
  - Less than or equal to
* - `>=`
  - Greater than or equal to
```

:::{warning}
Use `==` for comparison, `=` for assignment. Writing `if x = 5:`
is a `SyntaxError` in Python.
:::

```{index}
single: bool type
single: True
single: False
single: falsy values
single: truthy values
```

## The `bool` Type

`True` and `False` are built-in constants, not strings. You can also
create Boolean values with the `bool()` conversion function. Run the example:

```pycon
>>> bool(0)
False
>>> bool(1)
True
>>> bool("")
False
>>> bool("hello")
True
```

Any non-zero number and any non-empty sequence is *truthy*; zero, `None`,
and empty sequences are *falsy*. This matters in `if` statements.

```{index}
single: chained comparison; conditions
```

## Chained Comparisons

Python allows comparisons to be *chained*. Run the example:

```pycon
>>> x = 5
>>> 0 < x < 10
True
>>> 0 < x < 4
False
```

The expression `0 < x < 10` is equivalent to `0 < x and x < 10`.
Chaining reads naturally and avoids repeating the middle variable.
