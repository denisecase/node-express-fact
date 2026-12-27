# Contributing

Contributions are welcome.

## Licensing

Contributions are licensed under the [MIT License](LICENSE).

## Contributing Facts

Facts are stored in `data.js`.

- Use a unique integer ID.
- Provide a concise, verifiable fact.
- Include contributor attribution.
- Preserve existing facts, IDs, and attribution.

## Developer Command Reference

Open a terminal in the repository root.

### Task 1. Install Dependencies

```shell
npm ci
```

### Task 2. Run the Application

```shell
npm run dev
```

Open <http://127.0.0.1:3002/>.

### Task 3. Validate

```shell
npm test
npm audit
npx markdownlint-cli2
```

### Task 4. Update Repository Infrastructure (As Needed)

```shell
uvx pup-up@latest

uvx gha-tools@latest autoupdate --pin=all -s specific --write .github/workflows

uvx zizmor@latest .github/
```

Review proposed template changes before applying them.

### Task 5. Git Add-Commit-Push

Update [CHANGELOG.md](CHANGELOG.md) for notable changes.

```shell
git add -A
git commit -m "Describe changes"
git push
```
