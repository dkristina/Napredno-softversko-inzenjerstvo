const assert = require('assert');
const path = require('path');
const calc = require(path.join(__dirname, '..', 'src', 'calculator.js'));

function almostEqual(a, b, eps = 1e-12) {
  return Math.abs(a - b) < eps;
}

try {
  // Basic ops
  assert.strictEqual(calc.add(1,2), 3);
  assert.strictEqual(calc.subtract(5,3), 2);
  assert.strictEqual(calc.multiply(4,2.5), 10);
  assert.strictEqual(calc.divide(9,3), 3);

  // Evaluate expressions
  assert.strictEqual(calc.evaluate('1+2'), 3);
  assert.strictEqual(calc.evaluate('2+3*4'), 14);
  assert.strictEqual(calc.evaluate('(2+3)*4'), 20);
  assert.strictEqual(calc.evaluate('3+4/2'), 5);
  assert.strictEqual(calc.evaluate('3.5+2.25'), 5.75);

  // Negative numbers and parentheses
  assert.strictEqual(calc.evaluate('-3+5'), 2);
  assert.strictEqual(calc.evaluate('-(3+2)*2'), -10);

  // Division by zero
  let threw = false;
  try { calc.evaluate('1/0'); } catch (e) { threw = true; }
  assert.strictEqual(threw, true);

  // Invalid expressions should throw
  let bad = false;
  try { calc.evaluate('2++2'); } catch (e) { bad = true; }
  assert.strictEqual(bad, true);

  // A few more
  assert.strictEqual(calc.evaluate('10-2-3'), 5);
  assert.strictEqual(calc.evaluate('10/(2+3)'), 2);

  console.log('All tests passed');
  process.exit(0);
} catch (err) {
  console.error('Test failed: ', err.message);
  console.error(err.stack);
  process.exit(1);
}
