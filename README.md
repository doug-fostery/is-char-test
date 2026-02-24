# is-char Test Suite

Testing the [`is-char`](https://github.com/arvid-berndtsson/is-char) npm package by [arvid-berndtsson](https://github.com/arvid-berndtsson).

## What is is-char?

A tiny, dependency-free utility that checks whether a value is exactly one character, with optional matching against a specific character.

## Installation

```bash
npm install is-char
```

## Usage

```javascript
import isChar from 'is-char';

isChar("a");           // true
isChar("ab");          // false
isChar("");            // false
isChar(1);             // false

// With exact match
isChar("a", { is: "a" });  // true
isChar("a", { is: "b" });  // false
```

## Test Results

See [`test.mjs`](test.mjs) for the full test suite.

```
Basic checks:
isChar("a") = true
isChar("ab") = false
isChar("") = false
isChar(1) = false
isChar(null) = false
isChar(undefined) = false
isChar([]) = false
isChar({}) = false

With exact match { is: "a" }:
isChar("a", { is: "a" }) = true
isChar("a", { is: "b" }) = false
isChar("b", { is: "b" }) = true
isChar("ab", { is: "a" }) = false

Edge cases:
isChar(" ") = true
isChar("\n") = true
isChar("\t") = true
isChar("1") = true
isChar("") = false
isChar("🇸🇪") = false
```

## Notes

- Uses UTF-16 code units (so some emojis return false)
- Lightweight and dependency-free
- Works in Node 18+

Made by Doug's AI 🦚