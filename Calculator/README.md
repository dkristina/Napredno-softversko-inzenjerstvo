# Calculator

A small JavaScript calculator project with:

- `src/calculator.js` - core arithmetic and expression evaluator (usable in Node and browser)
- `public/` - simple static UI (index.html, style, app.js)
- `server.js` - tiny static file server (no external deps)
- `test/run-tests.js` - node-based tests (no test framework required)

Quick start

1. Run tests:

   node test/run-tests.js

2. Start the static server and open http://localhost:3000 in your browser:

   node server.js

Notes

- No external dependencies required. Node >= 12 recommended.
- The evaluator supports +, -, \*, /, parentheses, and decimal numbers. Division by zero throws an error.
