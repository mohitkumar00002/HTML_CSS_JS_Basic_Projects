const calculate = document.querySelector('.btn');
const bmi = document.querySelector('#bmi');
const weight_condition = document.querySelector('.weight-condition');

calculate.addEventListener("click", calculateBMI);

function calculateBMI() {
  let height = Number(document.querySelector('#height').value);
  let weight = Number(document.querySelector('#weight').value);

  height = height / 100;

  const result = weight / (height * height);

  bmi.value = result.toFixed(2);

  if (result < 18.5) {
    weight_condition.innerText = "Underweight";
  } 
  else if (result >= 18.5 && result <= 24.9) {
    weight_condition.innerText = "Normal weight";
  } 
  else if (result >= 25 && result <= 29.9) {
    weight_condition.innerText = "Overweight";
  } 
  else {
    weight_condition.innerText = "Obese";
  }
}
