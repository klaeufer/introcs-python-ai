```{index}
single: comparison operators
single: relational operators
```

# More Conditional Expressions

We introduced the basic comparison operators in the previous section.
Here we look at a few more expressions that produce Boolean results.

```{index}
single: in operator
single: not in operator
```

## Membership Testing

The `in` operator tests whether a value appears in a sequence (string,
list, tuple, etc.). Run the example and change the operands:

```pycon
>>> "lo" in "hello"
True
>>> "xyz" in "hello"
False
>>> 3 in [1, 2, 3, 4]
True
```

`not in` is the negation. Run the example:

```pycon
>>> "xyz" not in "hello"
True
```

```{index}
single: is operator
single: is not operator
single: None; testing
```

## Identity: `is` and `is not`

The `is` operator tests whether two names refer to the *same object*, not
just equal values. Its most common use is testing for `None`. Run the example:

```pycon
>>> x = None
>>> x is None
True
>>> x is not None
False
```

Use `is None` rather than `== None` — it is more precise and Pythonic.

```{index}
single: string; comparison
single: lexicographic order
single: ASCII; ordering
```

## Comparison with Strings

String comparison uses lexicographic (dictionary) order. Run the example:

```pycon
>>> "apple" < "banana"
True
>>> "Z" < "a"    # uppercase letters come before lowercase in ASCII
True
>>> "cat" == "cat"
True
```

```{index}
single: chained comparison
```

## Chained Comparisons Revisited

Python's chained comparisons work with all comparison operators. Run the example:

```pycon
>>> score = 85
>>> 0 <= score <= 100
True
>>> 'a' <= 'c' <= 'z'
True
```

Each expression below evaluates to `True` or `False`. Press **Try it
live**, then change the operands and operators to test your understanding:

```pycon
>>> "lo" in "hello"        # membership
True
>>> 3 in [1, 2, 3, 4]
True
>>> "apple" < "banana"     # lexicographic order
True
>>> "Z" < "a"              # uppercase sorts before lowercase
True
>>> score = 85
>>> 0 <= score <= 100      # chained comparison
True
```

Be cautious when mixing `is` in a chain — it is unusual and can be
confusing. For numeric range checks, chaining is clear and idiomatic.
