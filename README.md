# BD Phone Format

A dependency-free JavaScript package for normalizing, validating, and masking Bangladeshi mobile number formats. It accepts English and Bangla digits, spaces, and hyphens. TypeScript declarations are included.

## Usage

```js
import { normalizePhone, isValidPhone, maskPhone } from '@f-reza/bd-phone-format'

normalizePhone('০১৭১২-৩৪৫৬৭৮')    // '+8801712345678'
isValidPhone('+880 1712 345678')   // true
maskPhone('01712-345678')          // '017****5678'
```

CommonJS is also supported via `require('@f-reza/bd-phone-format')`.

| Function | Result |
| --- | --- |
| `normalizePhone(input)` | International string starting with `+880`, or `null` for invalid input |
| `isValidPhone(input)` | `true` for a matching format and `false` otherwise |
| `maskPhone(input)` | Masked local string such as `017****5678`, or `null` for invalid input |

The format check accepts an 11-digit local number starting with `01`, or its international equivalent starting with `+8801` or `8801`. Pass numbers as strings to preserve leading zeroes. Format checking cannot confirm that a number is assigned, active, or reachable.

## Test locally

Run `npm test` with Node.js 24. The project has no dependencies to install.

## Publish to GitHub Packages

1. Create `F-Reza/bd-phone-format` on GitHub. Commit or upload the contents of this folder to the repository root, including `.github/workflows/publish.yml`.
2. On GitHub, open **Actions → Publish to GitHub Packages → Run workflow** on the default branch.
3. When the workflow succeeds, open the package from the linked repository. For visitors to see it on the public profile, review its settings and change its visibility to **Public**.
4. Before publishing another version, update the version in `package.json`.

If you use a different GitHub owner, change the package scope in `package.json` and the workflow, and update the repository URL.

## Install after publishing

Add this line to your consuming project's `.npmrc`.

```ini
@f-reza:registry=https://npm.pkg.github.com
```

Authenticate with a GitHub personal access token (classic) with `read:packages` and access to the package. When npm asks for the password, enter the token.

```sh
npm login --scope=@f-reza --auth-type=legacy --registry=https://npm.pkg.github.com
npm install @f-reza/bd-phone-format
```

[GitHub Packages npm registry documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)
