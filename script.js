function addnum(btn) {
  let input = document.querySelectorAll(".textinput")[0];
  let value = btn.textContent;

  if (input.value === "0") {
    input.value = value;
  } else {
    input.value += value;
  }
}

function Asc() {
  let input = document.querySelectorAll(".textinput")[0];
  let output = document.querySelectorAll(".textinput")[1];
  let numbers = input.value.split(",").map(Number);
  numbers.sort((a, b) => a - b);
  output.value = numbers.join(",");
}

function Desc() {
  let input = document.querySelectorAll(".textinput")[0];
  let output = document.querySelectorAll(".textinput")[1];
  let numbers = input.value.split(",").map(Number);
  numbers.sort((a, b) => b - a);
  output.value = numbers.join(",");
}
function Ac() {
  let inputs = document.querySelectorAll(".textinput");
  inputs[0].value = "0";
  inputs[1].value = "";
}
