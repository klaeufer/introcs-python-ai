```{index}
single: list; methods
single: list; built-in functions
```

(list-methods)=

# List Methods

Python lists come with a rich set of methods for adding, removing,
searching, and reordering elements.

## Adding Elements

```{index}
single: list.append()
single: list.insert()
single: list.extend()
```

- `append(x)` adds `x` to the end — the most common way to grow a list.
- `insert(i, x)` inserts `x` before index `i`.
- `extend(other)` appends all elements of `other` to the list.

Run the example and add elements of your own:

```pycon
>>> words = ["up", "down"]
>>> words.append("over")
>>> print(words)
['up', 'down', 'over']
>>> words.insert(1, "under")
>>> print(words)
['up', 'under', 'down', 'over']
>>> words.extend(["in", "out"])
>>> print(words)
['up', 'under', 'down', 'over', 'in', 'out']
```

## Removing Elements

```{index}
single: list.remove()
single: list.pop()
single: del
```

- `remove(x)` deletes the *first* occurrence of `x`; raises
  `ValueError` if not found.
- `pop(i)` removes and *returns* the element at index `i` (default:
  last element).
- `del lst[i]` removes the element at index `i` without returning it.

Run the example and watch how each call changes the list:

```pycon
>>> nums = [3, 1, 4, 1, 5]
>>> nums.remove(1)     # removes the first 1
>>> print(nums)
[3, 4, 1, 5]
>>> last = nums.pop()  # removes and returns 5
>>> print(last, nums)
5 [3, 4, 1]
```

## Searching

```{index}
single: list.index()
single: list.count()
```

- `index(x)` returns the index of the first occurrence of `x`;
  raises `ValueError` if not found.
- `count(x)` returns how many times `x` appears.

Run the example and search for other values:

```pycon
>>> nums = [3, 1, 4, 1, 5]
>>> print(nums.index(4))   # position of the first 4
2
>>> print(nums.count(1))   # how many 1s
2
```

## Sorting and Reversing

```{index}
single: list.sort()
single: list.reverse()
```

- `sort()` sorts the list *in place* (ascending by default).
- `reverse()` reverses the list *in place*.

Run the example and see how `sort` and `reverse` change the list:

```pycon
>>> nums = [3, 1, 4, 1, 5, 9]
>>> nums.sort()
>>> print(nums)
[1, 1, 3, 4, 5, 9]
>>> nums.reverse()
>>> print(nums)
[9, 5, 4, 3, 1, 1]
```

List methods mutate the list in place. Run this, then add your own
`append`, `insert`, `pop`, and `sort` calls to see the effect:

```pycon
>>> words = ["up", "down"]
>>> words.append("over")
>>> words.insert(1, "under")
>>> words.extend(["in", "out"])
>>> print(words)
['up', 'under', 'down', 'over', 'in', 'out']
>>> nums = [3, 1, 4, 1, 5]
>>> print("first index of 1:", nums.index(1))
first index of 1: 1
>>> print("count of 1:", nums.count(1))
count of 1: 2
>>> nums.sort()
>>> print("sorted:", nums)
sorted: [1, 1, 3, 4, 5]
```

## Built-in Functions

```{index}
single: sorted()
single: min()
single: max()
single: sum()
single: reversed()
```

These built-in functions work on any iterable and do *not* modify the
original list:

- `sorted(lst)` returns a new sorted list.
- `reversed(lst)` returns an iterator over the list in reverse order.
- `min(lst)`, `max(lst)` return the smallest and largest element.
- `sum(lst)` returns the sum of all elements (numbers only).

Run the example and confirm the original list is unchanged:

```pycon
>>> nums = [3, 1, 4, 1, 5]
>>> print(sorted(nums))    # new list; nums unchanged
[1, 1, 3, 4, 5]
>>> print(min(nums), max(nums), sum(nums))
1 5 14
```

```{index}
single: list; concatenation
single: list; repetition
```

## Concatenation and Repetition

```{index}
single: list; +
single: list; *
```

The `+` operator concatenates two lists into a new one; `*`
repeats a list. Run the example and edit the operands:

```pycon
>>> a = [1, 2]
>>> b = [3, 4]
>>> print(a + b)
[1, 2, 3, 4]
>>> print(a * 3)
[1, 2, 1, 2, 1, 2]
```

Note that `+` is different from `extend`: `+` produces a *new*
list and leaves both operands unchanged, while `extend` mutates the
list it is called on.
