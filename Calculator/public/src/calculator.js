// src/calculator.js
// Provides calculator functions and a safe expression evaluator.
// Works in Node (module.exports) and in browser (attaches to window.Calculator).

(function (global) {
  'use strict';

  function add(a, b) { return a + b; }
  function subtract(a, b) { return a - b; }
  function multiply(a, b) { return a * b; }
  function divide(a, b) {
    if (b === 0) throw new Error('Division by zero');
    return a / b;
  }

  // Tokenize an arithmetic expression
  function tokenize(expr) {
    const tokens = [];
    const re = /\s*([0-9]*\.?[0-9]+|[()+\-*/])\s*/g;
    let m;
    let lastIndex = 0;
    while ((m = re.exec(expr)) !== null) {
      if (m.index !== lastIndex) {
        // detect invalid characters
        throw new Error('Invalid token in expression near: ' + expr.slice(lastIndex, m.index));
      }
      tokens.push(m[1]);
      lastIndex = re.lastIndex;
    }
    if (lastIndex !== expr.length) {
      throw new Error('Invalid token at end of expression');
    }
    return tokens;
  }

  // Normalize unary plus/minus by inserting a 0 when a unary minus appears
  // Examples: "-3" => "0-3", "( -2 )" => "(0-2)", "+5" => "5"
  function normalizeUnary(expr) {
    let out = '';
    let prev = null; // previous non-space char
    for (let i = 0; i < expr.length; i++) {
      const ch = expr[i];
      if (ch === '+' || ch === '-') {
        // determine if unary: only at start or after '('
        if (prev === null || prev === '(') {
          if (ch === '+') {
            // skip unary plus
            continue;
          } else if (ch === '-') {
            out += '0-';
            prev = '-';
            continue;
          }
        }
      }
      out += ch;
      if (ch !== ' ') prev = ch;
    }
    return out;
  }

  // Shunting-yard algorithm to convert to RPN then evaluate
  function evaluate(expression) {
    if (typeof expression !== 'string') throw new Error('Expression must be a string');
    // handle unary + / - by normalizing the expression first
    expression = normalizeUnary(expression);
    const tokens = tokenize(expression);
    const outQueue = [];
    const opStack = [];

    const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };
    const isOperator = (t) => ['+', '-', '*', '/'].includes(t);

    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (!isNaN(token)) {
        outQueue.push(parseFloat(token));
      } else if (isOperator(token)) {
        while (opStack.length > 0) {
          const top = opStack[opStack.length - 1];
          if (isOperator(top) && ((precedence[top] > precedence[token]) || (precedence[top] === precedence[token]))) {
            outQueue.push(opStack.pop());
            continue;
          }
          break;
        }
        opStack.push(token);
      } else if (token === '(') {
        opStack.push(token);
      } else if (token === ')') {
        let found = false;
        while (opStack.length > 0) {
          const t = opStack.pop();
          if (t === '(') { found = true; break; }
          outQueue.push(t);
        }
        if (!found) throw new Error('Mismatched parentheses');
      } else {
        throw new Error('Unknown token: ' + token);
      }
    }

    while (opStack.length > 0) {
      const t = opStack.pop();
      if (t === '(' || t === ')') throw new Error('Mismatched parentheses');
      outQueue.push(t);
    }

    // Evaluate RPN
    const stack = [];
    for (let i = 0; i < outQueue.length; i++) {
      const t = outQueue[i];
      if (typeof t === 'number') stack.push(t);
      else if (isOperator(t)) {
        if (stack.length < 2) throw new Error('Invalid expression');
        const b = stack.pop();
        const a = stack.pop();
        let res;
        switch (t) {
          case '+': res = add(a, b); break;
          case '-': res = subtract(a, b); break;
          case '*': res = multiply(a, b); break;
          case '/': res = divide(a, b); break;
          default: throw new Error('Unknown operator ' + t);
        }
        stack.push(res);
      } else {
        throw new Error('Invalid RPN token: ' + t);
      }
    }
    if (stack.length !== 1) throw new Error('Invalid expression (stack length != 1)');
    return stack[0];
  }

  const Calculator = {
    add,
    subtract,
    multiply,
    divide,
    tokenize,
    evaluate
  };

  // Export for Node (CommonJS)
  if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = Calculator;
  }

  // Attach to window for browser usage
  if (typeof window !== 'undefined') {
    window.Calculator = Calculator;
  }

  // Also return for completeness
  return Calculator;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
