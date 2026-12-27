// ============================================================
// app.js
// ============================================================
//
// Express application that serves web development facts as JSON
// and demonstrates HTTP requests, routing, and response status codes.
//
// REQ: Node.js 24 or newer.
// OBS: Fact records and contributor attribution are stored in data.js.
//
// How to Run:
//   npm ci
//   npm run dev
//
// Open http://127.0.0.1:3002/ in a browser.
//
// Run automated tests with npm test.
// ============================================================

// === Require dependencies. ===

const path = require("node:path"); // Node.js path module for handling file paths
const express = require("express"); // Express web framework
const helmet = require("helmet"); // HTTP security
const data = require("./data.js"); // import the data array from data.js

// === Preserve data, skip incomplete fact records ===
const facts = data.filter(
  (entry) => typeof entry.fact === "string" && entry.fact.trim() !== "",
);

// === Create an Express app. ===

const app = express();

// === Set security-related HTTP headers. ===

// Use Helmet defaults in production.
// Allow local HTTP development without requiring HTTPS.

app.use(
  helmet(
    process.env.NODE_ENV === "production"
      ? {}
      : {
          contentSecurityPolicy: {
            directives: {
              "upgrade-insecure-requests": null,
            },
          },
          strictTransportSecurity: false,
        },
  ),
);

// === Serve static assets, including the default index.html page. ===

// Use __dirname so the path is relative to this file,
// not the current working directory.

app.use(express.static(path.join(__dirname, "public")));

// === Define helper function to return a fact by ID. ===

// Return 400 for an invalid ID and 404 for a valid but unknown ID.
// Reject repeated query parameters and integers outside the safe range.

function sendFactById(id, res) {
  if (
    typeof id !== "string" ||
    !/^\d+$/.test(id) ||
    !Number.isSafeInteger(Number(id))
  ) {
    return res.status(400).json({
      error: "Invalid fact ID.",
    });
  }
  const entry = facts.find((fact) => fact.id === Number(id));
  if (!entry) {
    return res.status(404).json({
      error: "Fact not found.",
    });
  }
  return res.json(entry);
}

// === Use Express app.get() to configure endpoints. ===

// === Handle GET /fact/1 ===

// Example path parameter: /fact/1

app.get("/fact/:id", (req, res) => {
  return sendFactById(req.params.id, res);
});

// === Handle GET /fact and GET /fact?id=1 ===

app.get("/fact", (req, res) => {
  if (req.query.id !== undefined) {
    return sendFactById(req.query.id, res);
  }

  if (facts.length === 0) {
    return res.status(404).json({
      error: "No facts available.",
    });
  }

  const index = Math.floor(Math.random() * facts.length);
  return res.json(facts[index]);
});

// === Handle unrecognized routes LAST ===

// OBS: Register this middleware after all recognized routes.

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found.",
  });
});

// === Start the server when running this file directly. ===

// Do not start the server when this module is imported for testing.
// HOST and PORT environment variables override the local defaults.

if (require.main === module) {
  const hostname = process.env.HOST || "127.0.0.1";
  const port = Number(process.env.PORT || 3002);

  app.listen(port, hostname, () => {
    const baseUrl = `http://${hostname}:${port}`;
    console.log(`\nApp listening at ${baseUrl}/`);
    console.log("\nTry these URLs:\n");
    console.log(`  ${baseUrl}/fact`);
    console.log(`  ${baseUrl}/fact/1`);
    console.log(`  ${baseUrl}/fact?id=2`);
    console.log("\nPress Ctrl+C to stop.\n");
  });
}

// === Export the application for automated testing. ===

module.exports = app;
