```{index}
single: dict; efficiency
single: hash table
single: O(1) lookup
single: ACM-IEEE CS2013; AL3 Fundamental Data Structures and Algorithms
single: ACM-IEEE CS2023; AL3 Fundamental Data Structures and Algorithms
```

(dictionary-efficiency)=

# Dictionary Efficiency

Why is dictionary lookup so fast? This section explains the idea behind
hash tables — the data structure that makes O(1) average lookup possible.

## The Naive Approach: Parallel Lists

```{index}
single: parallel lists
```

You could simulate a dictionary with two parallel lists — one for keys,
one for values — and search for a key with a linear scan:

```python
keys   = ["one", "two", "three"]
values = ["uno", "dos", "tres"]

def slow_lookup(keys: list[str], values: list[str], key: str) -> str:
    i = keys.index(key)   # linear search: O(N)
    return values[i]
```

`list.index()` scans from left to right, so on average it examines
N/2 elements — *linear order* O(N). For a dictionary with one million
entries, this means up to a million comparisons per lookup.

## Hash Tables

```{index}
single: hash table
single: hash function
```

A *hash table* uses a *hash function* to convert a key directly into an
array index. The idea:

1. Compute `h = hash(key)` — a large integer derived from the key's
   content.
2. Use `h % table_size` to pick a slot in an internal array.
3. Store the value in that slot.

For lookup, repeat steps 1–2 to find the same slot without searching.
This makes both insert and lookup O(1) *on average*, regardless of how
many entries the dictionary holds.

```python
print(hash("one"))      # some large integer, e.g. 3713082716806266542
print(hash("two"))      # a different integer
print(hash(42))         # integers hash to themselves (usually)
```

## The Immutability Requirement

```{index}
single: dict; key must be immutable
single: hash; immutability
```

For a hash table to work, the hash of a key must never change while it
is in the dictionary. If it did, the key could no longer be found.
This is why dictionary keys must be *immutable*: strings, numbers, and
tuples are allowed; lists and other mutable objects are not.

```python
d = {}
d[(1, 2)] = "point"   # tuple key: OK
# d[[1, 2]] = "point" # list key: TypeError
```

```{index}
single: Big-O notation; dictionary
single: O(1); dict operations
```

## Performance Summary

```{index}
single: O(1) vs O(N)
```

| Operation         | Average time |
| ----------------- | ------------ |
| `key in d`        | O(1)         |
| `d[key]`          | O(1)         |
| `d[key] = value`  | O(1)         |
| `key in list`     | O(N)         |
| `list.index(key)` | O(N)         |

The constant-time guarantee makes dictionaries the right tool whenever
you need to look up data by a meaningful key rather than by position.
