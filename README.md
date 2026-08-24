# Password Security Challenge

A JavaScript coding challenge that builds a password strength analyzer from small, testable functions.

You inspect a password for length, numbers, uppercase letters, special characters, and repeated characters, then turn those checks into a security score and a strength rating.

## Getting started

This project uses ES modules. Node.js 18+ is recommended.

```bash
npm test
```

That runs `password.test.js`, which prints each function’s output next to the expected result so you can check your work.

## Project structure

| File | Purpose |
| --- | --- |
| `password.js` | Password analysis functions |
| `password.test.js` | Manual tests with expected outputs |
| `package.json` | `"type": "module"` and the `test` script |

## The functions

### Length

`checkLength(password)` classifies a password by length:

| Length | Result |
| --- | --- |
| Fewer than 8 characters | `"too short"` |
| 8–15 characters | `"good"` |
| More than 15 characters | `"long"` |

`hasGoodLength(password)` returns `true` when the length is `"good"` or `"long"`.

### Character counts

| Function | What it counts |
| --- | --- |
| `countNumbers(password)` | Digit characters `0`–`9` |
| `countUppercase(password)` | Uppercase letters |
| `countSpecialCharacters(password)` | Characters that are not letters or digits |

Matching boolean helpers:

- `hasNumber(password)`
- `hasUppercase(password)`
- `hasSpecialCharacter(password)`

### Repeated characters

`hasRepeatedCharacters(password)` returns `true` if the same character appears **three times in a row** (for example `"hellooo"` or `"aaa"`).

### Security score

`calculateScore(password)` starts at `0` and adds up to 5 points:

| Rule | Points |
| --- | --- |
| Length is at least 8 characters | +1 |
| Contains at least one number | +1 |
| Contains at least one uppercase letter | +1 |
| Contains at least one special character | +1 |
| Length is more than 15 characters | +1 |
| Has 3+ repeated characters in a row | −1 (only if the score is already above 0) |

### Strength rating

`getPasswordStrength(password)` maps the score to a label:

| Score | Strength |
| --- | --- |
| 0–1 | Weak |
| 2–3 | Medium |
| 4 | Strong |
| 5 | Very Strong |

### Report helpers

- `hidePassword(password)` replaces every character with `*`.
- `analyzePassword(password)` prints a security report: hidden password, length, counts, score, and strength.

## Example

```js
import { analyzePassword } from "./password.js";

analyzePassword("JavaScript123!");
```

Output:

```
PASSWORD SECURITY REPORT

------------------------

  Password: **************

  Password length: 14

  Length rating: good

  Numbers: 3

  Uppercase letters: 2

  Special characters: 1

  Security score: 4 / 5

  Strength: Strong
```
