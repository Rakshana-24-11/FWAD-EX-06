# EX-06: Standard Calculator

## AIM
Build a browser calculator supporting six math operations with JavaScript.

## DESIGN STEPS
* **Step 1:** Fork and clone the repository.
* **Step 2:** Configure the local project workspace.
* **Step 3:** Style the keypad and display panel using CSS.
* **Step 4:** Implement addition, subtraction, multiplication, division, modulus, and square operations in JavaScript.
* **Step 5:** Validate HTML and CSS markup.
* **Step 6:** Run locally and push the project to GitHub.

## PROGRAM

### `index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Standard Calculator - Rakshana Priya P A</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wrapper">
        <header class="calc-header">
            <h2>Standard Calculator</h2>
            <span>Rakshana Priya P A | BE CSE</span>
        </header>

        <div class="calculator">
            <div class="display">
                <div id="history" class="history"></div>
                <div id="result" class="current">0</div>
            </div>

            <div class="buttons">
                <button class="btn control" data-action="clear">C</button>
                <button class="btn control" data-action="delete">DEL</button>
                <button class="btn operator" data-value="%">%</button>
                <button class="btn operator" data-value="/">÷</button>

                <button class="btn number" data-value="7">7</button>
                <button class="btn number" data-value="8">8</button>
                <button class="btn number" data-value="9">9</button>
                <button class="btn operator" data-value="*">×</button>

                <button class="btn number" data-value="4">4</button>
                <button class="btn number" data-value="5">5</button>
                <button class="btn number" data-value="6">6</button>
                <button class="btn operator" data-value="-">−</button>

                <button class="btn number" data-value="1">1</button>
                <button class="btn number" data-value="2">2</button>
                <button class="btn number" data-value="3">3</button>
                <button class="btn operator" data-value="+">+</button>

                <button class="btn operator" data-action="square">x²</button>
                <button class="btn number" data-value="0">0</button>
                <button class="btn number" data-value=".">.</button>
                <button class="btn equals" data-action="calculate">=</button>
            </div>
        </div>

        <footer>
            <p>Designed & Developed by <strong>Rakshana Priya P A</strong> | BE CSE</p>
        </footer>
    </div>

    <script src="script.js"></script>
</body>
</html>
```

### `style.css`
```css
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background: linear-gradient(135deg, #0f172a, #1e293b);
    color: #f8fafc;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.wrapper {
    width: 100%;
    max-width: 380px;
    text-align: center;
}

.calc-header {
    margin-bottom: 16px;
}

.calc-header h2 {
    font-size: 1.5rem;
    color: #38bdf8;
    margin-bottom: 4px;
}

.calc-header span {
    font-size: 0.85rem;
    color: #94a3b8;
}

.calculator {
    background-color: #1e293b;
    border: 1.5px solid #334155;
    border-radius: 18px;
    padding: 20px;
    box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45);
}

.display {
    background-color: #0f172a;
    border-radius: 12px;
    padding: 16px 18px;
    text-align: right;
    margin-bottom: 18px;
    border: 1px solid #334155;
    min-height: 86px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.history {
    font-size: 0.9rem;
    color: #94a3b8;
    min-height: 20px;
    word-wrap: break-word;
}

.current {
    font-size: 2.1rem;
    font-weight: 700;
    color: #ffffff;
    overflow-x: auto;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

.btn {
    padding: 16px 0;
    font-size: 1.2rem;
    font-weight: 600;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    transition: transform 0.1s, background-color 0.2s;
}

.btn:active {
    transform: scale(0.95);
}

.number {
    background-color: #334155;
    color: #f8fafc;
}

.number:hover {
    background-color: #475569;
}

.operator {
    background-color: #0284c7;
    color: #ffffff;
}

.operator:hover {
    background-color: #0369a1;
}

.control {
    background-color: #dc2626;
    color: #ffffff;
}

.control:hover {
    background-color: #b91c1c;
}

.equals {
    background-color: #10b981;
    color: #ffffff;
}

.equals:hover {
    background-color: #059669;
}

footer {
    margin-top: 18px;
    font-size: 0.85rem;
    color: #94a3b8;
}
```

### `script.js`
```javascript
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
```

## OUTPUT
<img width="1344" height="756" alt="image_c6aa224" src="https://github.com/user-attachments/assets/5de43b65-237b-4839-81cc-d4e2581afd2b" />


## RESULT
The browser calculator web app was built and tested successfully.
