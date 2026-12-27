import {
  calculateBMI,
  getBMILabel,
  getHealthyWeightRange,
  getHealthyWeightRangeImperial,
  getHealthyWeightRangeLabel,
} from "@/features/bmi/lib/bmi";
import { getImperialHeightFromInches } from "@/features/units/lib/units";
import type { Unit } from "@/features/units/model/unit.types";

interface Props {
  unit: Unit;
  weight: number;
  height: number;
}

export default function BMIResultsCard({ unit, weight, height }: Props) {
  const containsEmptyValues = !weight || !height;

  const bmi = calculateBMI(unit, weight, height);

  const bmiLabel = getBMILabel(bmi);

  const { min, max } = getHealthyWeightRange(height);

  const { feet, inches } = getImperialHeightFromInches(height);

  const { min: minImperial, max: maxImperial } = getHealthyWeightRangeImperial(
    feet,
    inches,
  );

  return (
    // 75px is the half of this div on tablet, desktop devices, its hard coded like this because giving rounded-full causes the other corners to not have radius
    <div className="flex flex-col gap-y-6 rounded-2xl bg-blue-500 p-8 md:flex-row md:items-center md:justify-between md:gap-x-6 md:rounded-l-2xl md:rounded-r-[75px] xl:min-h-41.5">
      {containsEmptyValues ? (
        <div className="flex flex-col gap-y-4">
          <p className="text-preset-4 text-white">Welcome!</p>
          <p className="text-preset-7-regular text-white">
            Enter your height and weight and you’ll see your BMI result here
          </p>
        </div>
      ) : (
        <>
          <div
            aria-live="polite"
            className="flex flex-col gap-y-2 truncate md:flex-1"
          >
            <p className="text-preset-6-semi-bold text-white">Your BMI is...</p>
            <p className="text-preset-2 xl:text-preset-1 max-w-40.5 truncate text-white">
              {bmi.toFixed(1)}
            </p>
          </div>
          <p className="text-preset-7-regular text-white md:flex-1">
            Your BMI suggests you’re a {bmiLabel}. Your ideal weight is between{" "}
            {""}
            <span className="text-preset-7-bold">
              {getHealthyWeightRangeLabel(
                unit,
                unit === "metric" ? min : minImperial,
                unit === "metric" ? max : maxImperial,
              )}
            </span>
          </p>
        </>
      )}
    </div>
  );
}
