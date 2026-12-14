// Browser UI wiring. Relies on window.Calculator being available from /src/calculator.js
(function () {
  const displayEl = document.getElementById('display');
  const buttons = document.querySelectorAll('.buttons button');
  let expr = '';

  function updateDisplay() {
    displayEl.textContent = expr === '' ? '0' : expr;
  }

  function append(str) {
    expr += str;
    updateDisplay();
  }

  function clear() {
    expr = '';
    updateDisplay();
  }

  function evaluateExpr() {
    try {
      const res = window.Calculator.evaluate(expr || '0');
      expr = String(res);
      updateDisplay();
    } catch (err) {
      expr = '';
      displayEl.textContent = 'Error';
      console.error(err);
      setTimeout(updateDisplay, 1200);
    }
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      const text = btn.textContent;
      if (!action) {
        append(text);
      } else if (action === 'clear') {
        clear();
      } else if (action === 'equals') {
        evaluateExpr();
      } else if (action === 'op') {
        append(text);
      } else if (action === 'dot') {
        append('.');
      } else if (action === 'paren') {
        append(text);
      } else if (action === 'neg') {
        // try to toggle sign of the last number
        // naive approach: if expr empty, add '-'
        if (expr === '' || /[+\-*/(]$/.test(expr)) {
          append('-');
        } else {
          // try to find last number
          const m = expr.match(/(.*?)([-]?[0-9]*\.?[0-9]+)$/);
          if (m) {
            const prefix = m[1];
            const num = m[2];
            if (num.startsWith('-')) {
              expr = prefix + num.slice(1);
            } else {
              expr = prefix + '-' + num;
            }
            updateDisplay();
          } else {
            append('-');
          }
        }
      }
    });
  });

  // keyboard support
  window.addEventListener('keydown', (e) => {
    if ((e.key >= '0' && e.key <= '9') || ['+','-','*','/','(',')','.'].includes(e.key)) {
      append(e.key);
    } else if (e.key === 'Enter') {
      evaluateExpr();
    } else if (e.key === 'Backspace') {
      expr = expr.slice(0, -1);
      updateDisplay();
    } else if (e.key === 'Escape') {
      clear();
    }
  });

  updateDisplay();
})();
