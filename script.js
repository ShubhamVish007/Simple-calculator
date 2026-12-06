let display = document.getElementById("display");
let buttons = document.querySelectorAll(".buttons");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    if (button.textContent === "C") {
      display.value = "";
    } else if (button.textContent === "⌫") {
      display.value = display.value.slice(0, -1);
    } else if (button.textContent === "=") {
      if (display.value.includes("+")) {
        let numbers = display.value.split("+");

        let a = Number(numbers[0]);
        let b = Number(numbers[1]);

        display.value = a + b;
      } else if (display.value.includes("-")) {
        let numbers = display.value.split("-");

        let a = Number(numbers[0]);
        let b = Number(numbers[1]);

        display.value = a - b;
      } else if (display.value.includes("*")) {
        let numbers = display.value.split("*");
        let a = Number(numbers[0]);
        let b = Number(numbers[1]);
        display.value = a * b;
      } else if (display.value.includes("/")) {
        let numbers = display.value.split("/");
        let a = Number(numbers[0]);
        let b = Number(numbers[1]);

        if (b === 0) {
          display.value = "Error: Division by zero";
        } else {
          display.value = a / b;
        }
      }
    } else {
      display.value += button.textContent;
    }
  });
});
