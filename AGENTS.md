# Instructions for AI Agents

## Project Overview
This is a simple calculator application developed with JavaScript and Node.js. It supports basic arithmetic operations and evaluates mathematical expressions.

## Project Structure
- `src/calculator.js` – main calculator implementation.
- `public/src/calculator.js` – browser version of the calculator logic.
- `public/app.js` – connects the calculator logic to the browser UI.
- `public/index.html` – calculator interface.
- `public/style.css` – interface styling.
- `test/run-tests.js` – automated tests.
- `server.js` – static file server.
- `package.json` – project configuration and npm scripts.

## Architecture
- The calculator uses the Shunting-yard algorithm to convert mathematical expressions into Reverse Polish Notation (RPN).
- The RPN expression is evaluated using a stack.
- The calculator logic is shared between Node.js and the browser through two corresponding JavaScript files.

## Development Guidelines
1. Use JavaScript and follow the existing project structure.
2. Before making changes, inspect the relevant source files and existing tests.
3. Follow the existing project architecture and design patterns.
4. Keep the implementation simple and consistent with the existing code.
5. Avoid adding external dependencies or unnecessary files.
6. Do not create new files unless explicitly required.
7. Do not modify unrelated functionality.
8. Keep `src/calculator.js` and `public/src/calculator.js` identical.
9. Add or update automated tests for every new feature.
10. Preserve all existing functionality and input validation behavior.
11. Do not modify the UI, styling, or documentation unless explicitly required.
12. Follow the existing coding style and naming conventions.

## Testing
- Use the existing test suite through `npm test`.
- Do not remove or weaken existing tests to make the test suite pass.

## Available Commands
- `npm test` – runs the automated test suite.
- `npm start` – starts the static server at `http://localhost:3000`.

## Completion Report
After completing a task, report:
- Which files were modified.
- What changes were made.
- Which tests were executed.
- Whether all tests passed.
