# Chapter Review Questions

01. Two similar-looking operators.

    1. What does `=` do in Python?
    2. What does `==` do?
    3. Give a one-line example of each.

02. Python's Boolean operators.

    1. Name all three.

03. What is printed? Predict the output first, then run the example to
    check:

    ```pycon
    >>> x = 7
    >>> if x > 5:
    ...     print("big")
    ...
    big
    >>> if x > 10:
    ...     print("very big")
    ... else:
    ...     print("not very big")
    ...
    not very big
    ```

04. Short-circuit evaluation.

    1. What does *short-circuit evaluation* mean?
    2. Give an example where it prevents a runtime error.

05. Rewrite this nested `if` using a single condition with `and`:

    ```python
    if age >= 18:
        if has_id:
            print("Entry allowed.")
    ```

06. What is the bug in this code? Fix it.

    ```python
    score = 85
    if score >= 90:
        grade = "A"
    if score >= 80:
        grade = "B"
    if score >= 70:
        grade = "C"
    print(grade)
    ```

07. Write a function `absolute_value(x)` using an `if`/`else`
    statement that returns the absolute value of `x` without using
    `abs()`.

08. Write a function `sign(x)` that returns `1` if `x > 0`,
    `-1` if `x < 0`, and `0` if `x == 0`.

09. Write a function `is_leap_year(year)` that returns `True` if
    `year` is a leap year. A year is a leap year if it is divisible
    by 4, *except* centuries (divisible by 100) are not leap years, *unless*
    they are also divisible by 400.

10. What does this expression evaluate to, and what type does it produce?
    Predict first, then run the example to confirm:

    ```pycon
    >>> "pass" if 75 >= 60 else "fail"
    'pass'
    >>> type("pass" if 75 >= 60 else "fail")
    <class 'str'>
    ```
