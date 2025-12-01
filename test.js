// SIMPLE CLOCK CODE
//variable = condition ? value_if_true : value_if_false (another way to repersent if statement)
function displayclock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    
hours = hours < 10 ? '0' + hours : hours;
minutes = minutes < 10 ? '0' + minutes : minutes;
seconds = seconds < 10 ? '0' + seconds : seconds;

document.getElementById("clock").textContent =`${hours}: ${minutes}: ${seconds}`;
}
 
displayclock()
setInterval(displayclock, 1000);


// SIMPLE CALCULATOR CODE
function simpleCalculator() {

let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));
let operation = prompt("Enter operation (+, -, *, /):");

let result;
if (isNaN(num1) || isNaN(num2)){
    alert("Invalid number input.");
} 

    switch (operation) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num2 !== 0 ? num1 / num2 : "Division by zero error";
            break;
        default:
            result = "Invalid operation";
    }

    alert("Result: " + result);
}