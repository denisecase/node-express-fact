# Changelog

<!-- markdownlint-disable MD024 -->

All notable changes to this project will be documented in this file.

The format is based on **[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)**
and this project adheres to **[Semantic Versioning](https://semver.org/spec/v2.0.0.html)**.

---

## [Unreleased]

---

## [2.0.0] - 2026-12-27

### Added

- Automated API tests using the native Node.js test runner.
- Cross-platform CI for Windows, macOS, and Linux.
- Automated dependency audits, link checks, and SBOM generation.
- Contributor documentation.
- Shared repository infrastructure from PUP Pack.
- Free public API deployment on Render.
- Documented cloud deployment procedure.

### Changed

- Modernize the application for Node.js 24 and 26.
- Update to Express 5 and Helmet 9.
- Use native Node.js environment variables and watch mode.
- Return JSON responses with appropriate HTTP status codes.
- Simplify the home page using native HTML and CSS.
- Preserve historical facts and contributor attribution.
- Update copyright attribution to Denise Case and Collaborators.

### Fixed

- Validate fact IDs before searching the dataset.
- Return appropriate responses for missing and incomplete facts.
- Prevent multiple responses to invalid requests.

### Removed

- Nodemon and config dependencies.
- Bootstrap, Material Design Bootstrap, Font Awesome, jQuery, and Popper.
- Obsolete deployment references.

### Security

- Remove the obsolete dependency tree associated with CVE-2026-93750.

---

## [1.0.0]

### Added

- Collaborative web development facts API.
- Random fact retrieval.
- Fact retrieval using path and query parameters.
- Web page demonstrating API endpoints.
- Contributed facts and contributor attribution.
- MIT license.

---

## Notes on versioning and releases

- We use **SemVer**:
  - **MAJOR** - breaking changes
  - **MINOR** - backward-compatible additions
  - **PATCH** - fixes, documentation, tooling
- Release tags follow the pattern `vX.Y.Z`.
- Keep the version in `package.json` synchronized with release tags.

## Release Procedure (Required)

Follow these steps when preparing a release.
Replace X.Y.Z with the release version.

### Task 0. Deploy to Render (One-Time Setup)

Create a free Web Service at [Render](https://render.com/)
and connect the GitHub repository.

Configure the service:

| Setting       | Value       |
| ------------- | ----------- |
| Language      | Node        |
| Branch        | main        |
| Build Command | `npm ci`    |
| Start Command | `npm start` |
| Instance Type | Free        |

Configure environment variables:

| Key          | Value        |
| ------------ | ------------ |
| HOST         | `0.0.0.0`    |
| NODE_ENV     | `production` |
| NODE_VERSION | `26.x`       |

Render supplies the PORT environment variable.

Do not add a payment method if using only free hosting.

Free services may sleep when inactive.
Allow time for the service to restart when accessing the application.

See [Deploy a Node Express App on Render](https://render.com/docs/deploy-node-express-app).

### Task 1. Update Release Metadata

1.1. `CHANGELOG.md`: add version section and move unreleased entries.
1.2. `package.json` and `package-lock.json`: update the version.

```shell
npm version X.Y.Z --no-git-tag-version
```

### Task 2. Set Up and Validate

```shell
npx markdownlint-cli2 --fix

uvx gha-tools@latest autoupdate --pin=all -s specific --write .github/workflows
uvx zizmor@latest .github/

npm ci
npm test
npm audit --audit-level=high
```

Start the application and verify its behavior.

```shell
npm run dev
```

Open <http://127.0.0.1:3002/>.
Press Ctrl+C when finished.

### Task 3. Commit, Push, and Tag

```shell
git add -A
git commit -m "Prepare X.Y.Z"
git push -u origin main
```

The GitHub Actions runs must succeed before tagging.

```shell
git tag vX.Y.Z -m "X.Y.Z"
git push origin vX.Y.Z
```

### Task 4. Verify Release

Verify that the tag and any associated GitHub Release are available.

## Only As Needed (Delete a Tag)

Use only to correct an erroneous tag, not to retry a failed workflow.
Do not reuse published release versions.

```shell
git tag -d vX.Y.Z
git push origin :refs/tags/vX.Y.Z
```

## Links

[Unreleased]: https://github.com/denisecase/node-express-fact/compare/v2.0.0...main
[2.0.0]: https://github.com/denisecase/node-express-fact/compare/v2.0.0...v2.0.0

<!-- markdownlint-enable MD024 -->
