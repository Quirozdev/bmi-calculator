import {
  getImperialHeight,
  getImperialWeightFromPounds,
} from "@/features/units/lib/units";
import type { Unit } from "@/features/units/model/unit.types";

export function calculateBMI(unit: Unit, weight: number, height: number) {
  if (unit === "metric") {
    return (weight * 10000) / Math.pow(height, 2);
  }

  return weight / Math.pow(height, 2);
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

export function getHealthyWeightRangeImperial(feets: number, inches: number) {
  const heightInInches = getImperialHeight(feets, inches);

  return {
    min: (18.5 * Math.pow(heightInInches, 2)) / 703,
    max: (24.9 * Math.pow(heightInInches, 2)) / 703,
  };
}

export function getHealthyWeightRangeLabel(
  unit: Unit,
  min: number,
  max: number,
) {
  if (unit === "metric") {
    return `${min.toFixed(1)}kgs - ${max.toFixed(1)}kgs.`;
  }

  const { stones: minStones, pounds: minPounds } =
    getImperialWeightFromPounds(min);

  const { stones: maxStones, pounds: maxPounds } =
    getImperialWeightFromPounds(max);

  return `${minStones}st ${minPounds.toFixed(1)}lbs - ${maxStones}st ${maxPounds.toFixed(1)}lbs.`;
}
