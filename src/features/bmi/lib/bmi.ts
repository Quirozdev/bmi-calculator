export function calculateBMI(weight: number, height: number) {
  return (weight * 10000) / Math.pow(height, 2);
}

/*
- Underweight: BMI less than 18.5
- Healthy weight: BMI 18.5 to 24.9
- Overweight: BMI 25 to 29.9
- Obese: BMI 30 or greater
*/

export function getBMILabel(bmi: number) {
  if (bmi >= 30) {
    return "obese";
  } else if (bmi >= 25) {
    return "overweight";
  } else if (bmi >= 18.5) {
    return "healthy weight";
  } else {
    return "underweight";
  }
}

export function getHealthyWeightRange(heightCm: number) {
  const heightInMeters = heightCm / 100;

  return {
    min: 18.5 * Math.pow(heightInMeters, 2),
    max: 24.9 * Math.pow(heightInMeters, 2),
  };
}
