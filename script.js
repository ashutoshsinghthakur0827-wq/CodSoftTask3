const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (button.classList.contains("num")) {
            append(value);
        } else if (button.classList.contains("op")) {
            append(convertOperator(value));
        } else if (button.classList.contains("equal")) {
            calculate();
        } else if (button.classList.contains("clear")) {
            clearDisplay();
        }
    });
});

function append(value) {
    if (display.innerText === "0") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

function clearDisplay() {
    display.innerText = "0";
}

function calculate() {
    try {
        display.innerText = eval(display.innerText);
    } catch {
        display.innerText = "Error";
    }
}

/* Convert symbols to JS operators */
function convertOperator(op) {
    if (op === "×") return "*";
    if (op === "÷") return "/";
    if (op === "−") return "-";
    return op;
}