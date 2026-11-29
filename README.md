# BD Phone Format

A zero-dependency JavaScript package for normalizing, validating, and masking Bangladeshi mobile numbers. It supports Bangla and English digits, spaces, and hyphens. TypeScript declarations are included.

## Installation

Add this line to your project's `.npmrc`:

```ini
@f-reza:registry=https://npm.pkg.github.com
```

Sign in to GitHub Packages with your GitHub username. When prompted for a password, enter a GitHub personal access token (classic) with the `read:packages` scope.

```sh
npm login --scope=@f-reza --auth-type=legacy --registry=https://npm.pkg.github.com
npm install @f-reza/bd-phone-format
```

## Usage

```js
import { normalizePhone, isValidPhone, maskPhone } from '@f-reza/bd-phone-format'

normalizePhone('০১৭১২-৩৪৫৬৭৮')   // '+8801712345678'
isValidPhone('+880 1712 345678')  // true
maskPhone('01712-345678')         // '017****5678'
```

CommonJS is also supported through `require('@f-reza/bd-phone-format')`.

## API

| Function | Return value |
| --- | --- |
| `normalizePhone(input)` | A number in international format such as `+8801712345678`, or `null` for invalid input |
| `isValidPhone(input)` | `true` if the input matches the supported format, otherwise `false` |
| `maskPhone(input)` | A masked local number such as `017****5678`, or `null` for invalid input |

The package accepts 11-digit local mobile numbers starting with `01` and their international equivalents starting with `+8801` or `8801`. Pass numbers as strings to preserve leading zeroes. Validation checks the format only. It does not verify whether a number is assigned, active, or reachable.

## Development

Run the tests with Node.js 24. There are no dependencies to install.

```sh
npm test
```

## Publishing a new version

1. Update the version in `package.json`.
2. Commit and push the change to `main`.
3. On GitHub, open **Actions → Publish to GitHub Packages → Run workflow** and select `main`.
4. Confirm that the workflow succeeds and the new version appears on the package page.

[GitHub Packages npm registry documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)
