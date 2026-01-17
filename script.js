function getValues() {
  let a = Number(document.getElementById("num1").value);
  let b = Number(document.getElementById("num2").value);
  return [a, b];
}

function add() {
  let [a, b] = getValues();
  document.getElementById("result").innerText = a + b;
}

function subtract() {
  let [a, b] = getValues();
  document.getElementById("result").innerText = a - b;
}

function multiply() {
  let [a, b] = getValues();
  document.getElementById("result").innerText = a * b;
}

function divide() {
  let [a, b] = getValues();
  if (b === 0) {
    document.getElementById("result").innerText = "Error";
  } else {
    document.getElementById("result").innerText = a / b;
  }
}