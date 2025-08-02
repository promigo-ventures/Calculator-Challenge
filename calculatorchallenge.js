let num1 = 8
let num2 = 2

document.getElementById("num1").textContent = num1
document.getElementById("num2").textContent = num2

let totalSum = document.getElementById("Sum")

function add(){
 let result = num1 + num2
  let sum = "Sum:"
totalSum.textContent = sum + "" + result
}
function subtract(){
  let result = num1 - num2
  let sum = "Sum:"
totalSum.textContent = sum + "" + result
}

function divide(){
  let result = num1 / num2
  let sum = "Sum:"
totalSum.textContent = sum + "" + result
}
function multiply(){
  let result = num1 * num2
  let sum = "Sum:"
totalSum.textContent = sum + "" + result
}