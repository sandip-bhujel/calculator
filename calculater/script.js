const disply = document.getElementById("display");

function clearDisplay() {
  const disply = document.getElementById("display");
  display.value = "";
  console.log(display);
}
// function delete lo logic method
// function lastKoDelete() {
//   const disply = document.getElementById("display");
//   let displayValue = display.value;
//   displayValue = displayValue.slice(0, -1);
//   display.value = displayValue;
// }

//(8dekhi 13line ko)short cut method
function lastKoDelete() {
  const display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}

function displaykey(num) {
  const display = document.getElementById("display");
  display.value = display.value + num;
  //display.value += num(24 line ko shtcut method ho)
}

function calculate() {
  const display = document.getElementById("display");
  display.Value = eval(display.value);
  try {
    display.value = eval(display.Value);
  } catch (error) {
    display.value = "Error";
  }
}
