```{index}
single: review questions; classes
```

(review-classes)=

# Chapter Review Questions

01. What is the difference between a *class* and an *instance* of a class?

02. What is `__init__` and when is it called?

03. The `self` parameter.

    1. Why does every instance method have `self` as its first parameter?
    2. Do you pass `self` explicitly when calling a method?

04. Instance variables vs. local variables.

    1. What is an *instance variable*?
    2. What is a *local variable* inside a method?
    3. How long does each live?

05. The `__str__` method.

    1. What should `__str__` return?
    2. When does Python call it automatically?

06. What is the difference between `__str__` and `__repr__`?

07. Given a class `Dog` with `__init__(self, name, breed)`, write the
    line that creates a `Dog` named `"Rex"` of breed `"Lab"`.

08. What Python convention signals that an attribute is intended to be
    private (not accessed from outside the class)?

09. In the `Rational` class, `__add__` is defined. What expression in
    user code triggers a call to `__add__`?

10. The `@dataclass` decorator.

    1. What does `@dataclass` generate automatically?
    2. What does it *not* generate?

11. When would you prefer `@dataclass(frozen=True)` over a plain
    `@dataclass`?

12. What is *composition* in object-oriented design? Give a one-sentence
    example.
