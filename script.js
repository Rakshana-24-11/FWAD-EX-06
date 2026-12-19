const historyDisplay = document.getElementById('history');
const resultDisplay = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');

let expression = '';

function updateDisplay(val) {
    resultDisplay.textContent = val || '0';
}

function appendValue(val) {
    if (resultDisplay.textContent === 'Cannot divide by 0' || resultDisplay.textContent === 'Error') {
        expression = '';
    }
    const operators = ['+', '-', '*', '/', '%'];
    const lastChar = expression.slice(-1);

    // Prevent consecutive operators
    if (operators.includes(val) && operators.includes(lastChar)) {
        expression = expression.slice(0, -1) + val;
    } else {
        expression += val;
    }
    updateDisplay(expression);
}

function clearAll() {
    expression = '';
    historyDisplay.textContent = '';
    updateDisplay('0');
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay(expression);
}

function squareValue() {
    try {
        if (!expression) return;
        const num = eval(expression);
        if (isNaN(num)) throw new Error();
        historyDisplay.textContent = `(${expression})²`;
        expression = String(num * num);
        updateDisplay(expression);
    } catch {
        updateDisplay('Error');
        expression = '';
    }
}

function calculateResult() {
    try {
        if (!expression) return;
        if (/\/0(?!\.)/.test(expression)) {
            historyDisplay.textContent = expression;
            updateDisplay('Cannot divide by 0');
            expression = '';
            return;
        }
        historyDisplay.textContent = expression + ' =';
        const evaluated = Function('"use strict";return (' + expression + ')')();
        if (!isFinite(evaluated)) {
            updateDisplay('Cannot divide by 0');
            expression = '';
            return;
        }
        expression = String(Number(evaluated.toFixed(8)));
        updateDisplay(expression);
    } catch {
        updateDisplay('Error');
        expression = '';
    }
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value) appendValue(value);
        else if (action === 'clear') clearAll();
        else if (action === 'delete') deleteLast();
        else if (action === 'square') squareValue();
        else if (action === 'calculate') calculateResult();
    });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '%', '.'].includes(e.key)) {
        appendValue(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculateResult();
    } else if (e.key === 'Backspace') {
        deleteLast();
    } else if (e.key === 'Escape') {
        clearAll();
    }
});
