# node-express-fact

[![Live API](https://img.shields.io/badge/Live_API-Render-46E3B7?logo=render&logoColor=black)](https://node-express-fact.onrender.com/)
[![Node.js](https://img.shields.io/badge/Node.js-24%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Helmet](https://img.shields.io/badge/Helmet-9-blue)](https://helmet.js.org/)
[![MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)

[![CI](https://github.com/denisecase/node-express-fact/actions/workflows/ci-node.yml/badge.svg?branch=main)](https://github.com/denisecase/node-express-fact/actions/workflows/ci-node.yml)
[![Check Links](https://github.com/denisecase/node-express-fact/actions/workflows/links.yml/badge.svg?branch=main)](https://github.com/denisecase/node-express-fact/actions/workflows/links.yml)
[![SBOM](https://github.com/denisecase/node-express-fact/actions/workflows/sbom.yml/badge.svg?branch=main)](https://github.com/denisecase/node-express-fact/actions/workflows/sbom.yml)
[![Dependabot](https://img.shields.io/badge/Dependabot-enabled-brightgreen.svg)](https://github.com/denisecase/node-express-fact/security)

> Get a simple fact related to web development.

A collaborative project by web application developers
at Northwest Missouri State University.

## Links

- [Live API](https://node-express-fact.onrender.com/)
- [Source](https://github.com/denisecase/node-express-fact)

The free hosted service may take a minute to wake up after inactivity.

## About

A small educational REST API demonstrating:

- HTTP requests and responses
- Express routing and middleware
- Path and query parameters
- JSON data and HTTP status codes
- Web security headers
- Automated testing and cross-platform continuous integration

The application uses only two direct dependencies: Express and Helmet.
The home page uses native HTML and CSS.

## Prerequisites

- [Node.js](https://nodejs.org/) 24 or newer (26 LTS recommended)
- npm (included with Node.js)
- A web browser
- A text editor such as [VS Code](https://code.visualstudio.com/)

## Start the Application

Open a terminal in the repository root.

```shell
npm ci
npm run dev
```

Open <http://127.0.0.1:3002/> in a browser.

Press Ctrl+C to stop the application.

## API Endpoints

| Endpoint     | Description                        |
| ------------ | ---------------------------------- |
| `/`          | Home page                          |
| `/fact`      | Get a random fact                  |
| `/fact/1`    | Get a fact using a path parameter  |
| `/fact?id=1` | Get a fact using a query parameter |

## Example JSON Response

```json
{
  "id": 1,
  "fact": "HTML is for content.",
  "by": "https://github.com/denisecase"
}
```

## Project Structure

| File or folder       | Purpose                                         |
| -------------------- | ----------------------------------------------- |
| `app.js`             | Express application and API routes              |
| `data.js`            | Contributed web development facts               |
| `public/`            | Static HTML and CSS                             |
| `tests/`             | Automated application tests                     |
| `package.json`       | Application metadata, dependencies, and scripts |
| `package-lock.json`  | Locked dependency versions                      |
| `.github/workflows/` | GitHub Actions workflows                        |

## Contributors

This project preserves the original collaborative dataset.

See [data.js](data.js), [package.json](package.json),
and the Git history for contributor attribution.

## Resources

- [Node.js](https://nodejs.org/)
- [Express API Reference](https://expressjs.com/en/5x/api.html)
- [Helmet](https://helmet.js.org/)
- [Node.js Test Runner](https://nodejs.org/api/test.html)
- [GitHub Actions](https://docs.github.com/en/actions)

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md).

## Changelog

[CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE)
