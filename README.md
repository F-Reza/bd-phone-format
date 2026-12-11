# BD Phone Format 

A zero-dependency JavaScript package for normalizing, validating, formatting, and masking Bangladeshi mobile numbers. It supports Bangla and English digits and includes TypeScript declarations.

## Installation

Add this line to your project's `.npmrc`.

```ini
@f-reza:registry=https://npm.pkg.github.com 
```

Sign in with your GitHub username. When npm asks for a password, enter a GitHub personal access token (classic) with the `read:packages` scope.

```sh
npm login --scope=@f-reza --auth-type=legacy --registry=https://npm.pkg.github.com
npm install @f-reza/bd-phone-format
```

## Usage

```js
import {
  normalizePhone,
  isValidPhone,
  formatPhone,
  maskPhone,
} from '@f-reza/bd-phone-format'

normalizePhone('০১৭১২-৩৪৫৬৭৮')                        // '+8801712345678'
normalizePhone('00880 1712 345678')                    // '+8801712345678'
isValidPhone('(+880) 1712-345678')                     // true
formatPhone('+8801712345678')                         // '01712-345678'
formatPhone('01712345678', { digits: 'bangla' })       // '০১৭১২-৩৪৫৬৭৮'
maskPhone('01712-345678')                              // '017****5678'
```

CommonJS is also supported through `require('@f-reza/bd-phone-format')`.

## API

| Function | Return value |
| --- | --- |
| `normalizePhone(input)` | An international-format string starting with `+880`, or `null` for invalid input |
| `isValidPhone(input)` | `true` if the input matches the supported format, otherwise `false` |
| `formatPhone(input, options?)` | A local-format string such as `01712-345678`, or `null` for invalid input |
| `maskPhone(input)` | A masked local string such as `017****5678`, or `null` for invalid input |

`formatPhone()` uses English digits by default. Pass `{ digits: 'bangla' }` to display Bangla digits. Formatting and the additional international prefixes are available starting in v1.1.0.

The package accepts 11-digit local mobile numbers starting with `01` and international forms such as `+8801712345678`, `8801712345678`, `00880 1712 345678`, and `(+880) 1712-345678`. It ignores spaces and hyphens and accepts Bangla or English digits. Pass inputs as strings to preserve leading zeroes. Validation checks the number's format only.

## Development

Run the tests with Node.js 24. There are no dependencies to install.

```sh
npm test 
```

## Publishing a new version

1. Update the version in `package.json`.
2. Commit and push the changes to `main`.
3. Open **Actions → Publish to GitHub Packages → Run workflow** and select `main`.
4. Confirm that the workflow succeeds and that the new version appears on the package page.

[GitHub Packages npm registry documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)
