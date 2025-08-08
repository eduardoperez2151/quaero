
# Language

The Quaero language is a simple imperative language intended for handling data from different sources. Its syntax is inspired by languages such as Java, JavaScript, and Haskell.

A Quaero program is composed of a sequence of function definitions and a main body. Constructs are divided into statements and expressions.

## Expressions

Expressions support the following base cases:

+ Truth or boolean constants: `true` and `false`.

+ Numerals (with Java-like syntax): base-10 integers (`123`), hexadecimal integers (`0xC4f3`), floating point (`0.51`), floating point in scientific notation (`1e-4`, `0.5E-11`), and the two constants `Infinity` and `NaN`. Octal is not supported; therefore the numeral `010` has the value 10, not 8.

+ String literals: same syntax as Java using double quotes (`""`, `"¡hola mundo!"`, `"\u00a1\"hola\tmundo!\""`).

+ Null value: `null`.

+ Variables, whose identifiers start with an underscore or a letter (lowercase or uppercase) and continue with zero or more of these or numeric digits. For example: `x`, `x1`, `x1Y2`, `X1_y2`, `_1_`, etc.

The language supports two kinds of collections: lists of elements with a defined order, and sets of elements without a defined order. Elements of both collection types may have string keys associated with them. Not all elements need to have a key. An element may have more than one key, but a key cannot be associated with more than one element. Elements can be of any type, including collections.

Lists are enclosed in square brackets, while sets are enclosed in braces. When defined by extension, elements are listed separated by commas. Elements with associated keys are written as `key : value` pairs. If the key follows the identifier syntax, it may be written as such; otherwise, the string literal syntax must be used. For example: `[]`, `[1, 2, 3]`, `[x:1, y:2, z:3]`, `[1, "!":2, _:3]`, `{}`, `{1, 2, 3}`, `{x:1, y:2, z:3}`, `{1, "y":2, 3}`.

The available operations are:

+ Arithmetic operations: negation `-x`, addition `(1 + 2.3)`, subtraction `(2 - 1)`, product `(x * 2)`, division `(1 / p)`.

Arithmetic operations are only between numbers.

+ Comparisons: equal `(x == y)`, not equal `(x /= y)`, less than `(x < y)`, greater than `(x > y)`, less than or equal `(x <= y)`, greater than or equal `(x >= y)`.

Comparisons apply to all types. For booleans, `true` is considered greater than `false`. All comparisons of a number with `NaN` must yield `false`. Lists are equal if they have the same elements in the same order. Lists are compared lexicographically. Strings are compared the same way as lists. For sets, `s < S` is understood as "s is included in S", and `S > s` as "S includes s".

+ Boolean operations: negation `!b`, conjunction `p && q`, disjunction `p || q`.

Boolean operations are only between truth values.

+ Set and list operations: cardinality `#xs`, membership `x <- xs`, indexing `xs[i]`, abbreviated indexing by identifier key `xs.k`, concatenation `xs ++ ys`, union `xs \/ ys`, intersection `xs /\ ys`, difference `xs -- ys`.

Indexing can be used with the string value of a key for both sets and lists. Indexing with an integer is only possible with lists. Set operations (union, intersection, and difference) can be applied to lists and yield lists. List operations can be applied to strings, which are treated as lists of single-character strings, one per character.

+ Enumerations: `[0..10]` is equivalent to `[0,1,2,3,4,5,6,7,8,9,10]`, `[0,2..10]` is equivalent to `[0,2,4,6,8,10]`, `[0,3..10]` is equivalent to `[0,3,6,9]`, `[10,7..0]` is equivalent to `[10,7,4,1]`, `[0,0.31..1]` is equivalent to `[0,0.31,0.62,0.93]`.

Enumerations compute lists of numbers given a start, an end, and optionally a second value (by default, start + 1). Enumerations can be used to build sets by enclosing them in braces.

+ Conditional expression: `(vt if b else vf)`.

+ Set or list comprehensions: `[x * 2 for x <- {0..3}]`, `{x * y for x <- [1..3], y <- [1..3], x <= y}`.

Comprehension expressions use membership conditions `x <- xs` with unbound variables to define traversals of other sets or lists. Other conditions are used as filters.

+ Function calls: `join([0..10], ",")`, `signum(x - y)`.

## Statements

Statements include the following cases:

+ Assignments: `x = e;`.

Variables are not declared; they come into existence when assigned. Assignments cannot appear inside expressions as in Java or JavaScript.

+ Conditional: `if (x > 0) y = x; else y = -x;`, `if (x < 0) x = -x;`.

Unlike the conditional expression, the `else` can be omitted in a conditional statement.

+ Loops: `for (x <- xs) y = y * x;`, `for (x <- [1..3], y <- [1..3], x <= y) z = z + x * y;`.

`for` loops behave very similarly to list comprehensions.

+ Sequences and blocks: `{ x = 1; y = x + 1; }`.

Two statements in sequence execute in order. To group them as bodies of conditionals or loops, they are enclosed in braces. The main program body is a block.

+ Expressions as statements: `print(x);`, `1 + x;`.

Expressions can be embedded at the statement level to allow calling functions and discarding the result.

## Functions

Functions must be declared before the program's main body. They can be defined as follows:

```
function potencia(b, e) {
    r = 1;
    for (_ <- [1..e])
        r = r * b;
    return r;
}
```

The following functions must be predefined in the runtime environment:

+ `print`: Takes a value and prints it to the screen.

+ `div` and `mod`: Integer division and remainder of integer division.

+ `string`: Converts a given value to text.

+ `int`: Converts a given value to an integer (truncating to the integer part if necessary).

+ `number`: Converts a given value to a number.

+ `boolean`: Converts to a truth value. The values `0`, `null`, `""`, `[]`, and `{}` are understood as `false`. Everything else is `true`.

# Implementation

The Quaero implementation to be built includes an interpreter that takes source code as text and executes it. The interpreter must be programmed in [TypeScript](https://www.typescriptlang.org/), using the tools covered in the course: [Gulp](https://gulpjs.com), [Nearley](https://nearley.js.org/), and [Moo](https://github.com/no-context/moo).

The interpreter must be able to run in [REPL](https://en.wikipedia.org/wiki/Read%E2%80%93eval%E2%80%93print_loop) mode and in batch mode, taking the source code from a file or from standard input. Source files must have the `.qr` extension.
