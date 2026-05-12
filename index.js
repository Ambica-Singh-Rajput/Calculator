let expression = "";

function addValue(value) {

    expression += value;

    document.getElementById("display").value = expression;
}

function calculate() {

    try {

        expression = eval(expression).toString();

        document.getElementById("display").value = expression;

    } catch {

        document.getElementById("display").value = "Error";
    }
}

function clearDisplay() {

    expression = "";

    document.getElementById("display").value = "";
}