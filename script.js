function calculateBMI() {
  let height = parseFloat(document.getElementById("height").value);
  let weight = parseFloat(document.getElementById("weight").value);
  let bmiValue = document.getElementById("bmiValue");
  let bmiCategory = document.getElementById("bmiCategory");

  if (height > 0 && weight > 0) {
    let bmi = weight / (height * height);
    bmiValue.textContent = bmi.toFixed(2);

    if (bmi < 18.5) {
      bmiCategory.textContent = "Underweight";
    } else if (bmi >= 18.5 && bmi < 25) {
      bmiCategory.textContent = "Normal weight";
    } else if (bmi >= 25 && bmi < 30) {
      bmiCategory.textContent = "Overweight";
    } else {
      bmiCategory.textContent = "Obese";
    }
  } else {
    bmiValue.textContent = "None";
    bmiCategory.textContent = "Please enter valid height and weight.";
  }
}
