// --------Math Functions-----------

function add(a, b) { 
    return a + b; 
}

function subtract(a, b) {
     return a - b; 
}

function multiply(a, b) {
     return a * b; 
}

function divide(a, b) {
    if (b === 0) return "Error 404! Can't divide by 0";
    return a / b;
}

// ---------Operate Function---------

function operate(op, a, b) {
    if (op === "+") return add(a, b);
    if (op === "-") return subtract(a, b);
    if (op === "*") return multiply(a, b);
    if (op === "/") return divide(a, b);
}

// --------Inputs---------

let firstNumber = "";
let secondNumber = "";
let operator = "";
let shouldReset = false;

const display = document.querySelector("#display");

// ---------Append NUmber-----------

function appendNumber(val) {
    if (shouldReset) {
        firstNumber = "";
        shouldReset = false;
    }

    if (operator === "") {
        firstNumber += val;
        display.textContent = firstNumber;
    } 
    else {
        secondNumber += val;
        display.textContent = secondNumber;
    }
}

// ----------Add Decimal-------------

function appendDot() {
    if (operator === "") {
        if (firstNumber.includes(".")) return;
        firstNumber = firstNumber === "" ? "0." : firstNumber + ".";
        display.textContent = firstNumber;
    }
    else {
        if (secondNumber.includes(".")) return;
        secondNumber = secondNumber === "" ? "0." : secondNumber + ".";
        display.textContent = secondNumber;
    }
}

//---------Backspace------------

function backspace() {
    if (operator === "") {
        firstNumber = firstNumber.slice(0, -1);
        display.textContent = firstNumber || "0";
    } 
    else {
        secondNumber = secondNumber.slice(0, -1);
        display.textContent = secondNumber || "0";
    }
}

// ------------Handle Operator-------------

function handleOperator(op) {
    if (operator !== "" && secondNumber === "") {
        operator = op;
        return;
    }

    if (firstNumber !== "" && secondNumber !== "") {
        let result = operate(operator, Number(firstNumber), Number(secondNumber));
        if (typeof result === "number") {
            result = Math.round(result * 1000) / 1000;
        }
        display.textContent = result;
        firstNumber = result.toString();
        secondNumber = "";
    }

    operator = op;
}

// ------------Equal------------

function calculate() {
    if (!firstNumber || !secondNumber || !operator) return;

    let result = operate(operator, Number(firstNumber), Number(secondNumber));

    if (typeof result === "number") {
        result = Math.round(result * 1000) / 1000;
    }

    display.textContent = result;

    firstNumber = result.toString();
    secondNumber = "";
    operator = "";
    shouldReset = true;
}

// -----------Clear--------------

document.querySelector("#clr-btn").onclick = () => {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    display.textContent = "0";
};

// --------------Toggle----------

document.querySelector("#plusminus-btn").onclick = () => {
    if (operator === "") {
        firstNumber = (-Number(firstNumber)).toString();
        display.textContent = firstNumber;
    } else {
        secondNumber = (-Number(secondNumber)).toString();
        display.textContent = secondNumber;
    }
};

// ----------Percent-------------

document.querySelector("#percent-btn").onclick = () => {
    if (operator === "") {
        firstNumber = (Number(firstNumber) / 100).toString();
        display.textContent = firstNumber;
    } else {
        secondNumber = (Number(secondNumber) / 100).toString();
        display.textContent = secondNumber;
    }
};

// ------------Numbers------------

document.querySelectorAll(".num").forEach(btn =>
    btn.onclick = () => appendNumber(btn.textContent)
);

// -----------Dot-------------

document.querySelector("#dot-btn").onclick = appendDot;

// -----------Remove---------

document.querySelector("#rmv-btn").onclick = backspace;

// --------------Operators------------

document.querySelector("#add-btn").onclick = () => handleOperator("+");
document.querySelector("#sub-btn").onclick = () => handleOperator("-");
document.querySelector("#mul-btn").onclick = () => handleOperator("*");
document.querySelector("#div-btn").onclick = () => handleOperator("/");

// ---------Equal-----------

document.querySelector("#eql-btn").onclick = calculate;