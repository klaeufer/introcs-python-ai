```{index}
single: list
single: list; syntax
single: list; indexing
single: list; slicing
single: ACM-IEEE CS2013; SDF3 Fundamental Data Structures
single: ACM-IEEE CS2023; SDF3 Fundamental Data Structures
```

(list-syntax)=

# List Syntax

A *list* is an ordered, mutable sequence of values. It is the most
commonly used collection in Python.

## Creating Lists

```{index}
single: list; literal
single: list; constructor method
```

Use square brackets to write a list literal:

```python
nums = [4, 7, -2, 5]
words = ["up", "down", "over"]
empty = []
mixed = [1, "hello", 3.14]   # mixed types are allowed
```

`list()` converts any iterable to a list. Run the example and convert a
string of your own:

```pycon
>>> chars = list("abc")
>>> print(chars)
['a', 'b', 'c']
```

## Indexing and Length

```{index}
single: list; index
single: list; len()
single: negative index
```

Elements are accessed by integer index starting at 0. Run the example and
index into the list yourself:

```pycon
>>> nums = [4, 7, -2, 5]
>>> print(nums[0])    # first element
4
>>> print(nums[3])    # last element
5
>>> print(len(nums))  # number of elements
4
```

Negative indices count from the end: `nums[-1]` is the last element,
`nums[-2]` is the second-to-last, and so on.

## Mutation

```{index}
single: list; mutable
```

Unlike strings, lists can be changed after creation. Run the example and
assign to a different index:

```pycon
>>> nums = [4, 7, -2, 5]
>>> nums[2] = 99
>>> print(nums)
[4, 7, 99, 5]
```

## Slicing

```{index}
single: list; slicing
single: slice
```

A *slice* extracts a sub-list. The syntax is `lst[start:stop]`, which
returns elements from index `start` up to (but not including) `stop`.
Run the example and edit the slice bounds:

```pycon
>>> nums = [10, 20, 30, 40, 50]
>>> print(nums[1:4])   # indices 1, 2, 3
[20, 30, 40]
>>> print(nums[:3])    # from the beginning through index 2
[10, 20, 30]
>>> print(nums[2:])    # from index 2 to the end
[30, 40, 50]
>>> print(nums[:])     # a copy of the whole list
[10, 20, 30, 40, 50]
```

A slice always produces a new list; the original is unchanged.

```{index}
single: list; membership test
```

## Membership Test

```{index}
single: in; list membership
```

The `in` operator tests whether a value is anywhere in the list. Try it
live and test for values of your own:

```pycon
>>> words = ["up", "down", "over"]
>>> print("down" in words)
True
>>> print("around" in words)
False
```

## Iterating Over a List

```{index}
single: for; list iteration
```

Use a `for` loop to visit each element. Run the example and edit the words:

```pycon
>>> for word in ["cat", "dog", "bird"]:
...     print(word.upper())
...
CAT
DOG
BIRD
```

To iterate with an index, use `enumerate()`. Run the example:

```pycon
>>> scores = [88, 73, 95]
>>> for i, score in enumerate(scores):
...     print(f"{i}: {score}")
...
0: 88
1: 73
2: 95
```
