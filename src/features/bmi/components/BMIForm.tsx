import BMIResultsCard from "@/features/bmi/components/BMIResultsCard";
import {
  getImperialHeight,
  getImperialWeight,
} from "@/features/units/lib/units";
import { UNIT_TYPES, type Unit } from "@/features/units/model/unit.types";
import NumberInput from "@/shared/components/NumberInput";
import RadioInput from "@/shared/components/RadioInput";
import { useState, type SyntheticEvent } from "react";

export default function BMIForm() {
  const [selectedUnitType, setSelectedUnitType] = useState<Unit>("metric");
  const [height, setHeight] = useState<string>("");
  const [inches, setInches] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [pounds, setPounds] = useState<string>("");

  function onSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full flex-col gap-y-6 rounded-2xl bg-white p-6 shadow-[16px_32px_56px_0px_rgba(143,174,207,0.25)] md:gap-y-8 md:p-8"
    >
      <h2 className="text-preset-4 text-blue-900">Enter your details below</h2>
      <div className="flex items-center gap-x-6">
        {UNIT_TYPES.map((unitType) => {
          return (
            <RadioInput
              key={unitType.value}
              label={unitType.label}
              name="unit"
              value={unitType.value}
              isSelected={unitType.value === selectedUnitType}
              onSelect={(value) => setSelectedUnitType(value)}
            />
          );
        })}
      </div>
      {selectedUnitType === "metric" ? (
        <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:gap-x-6">
          <NumberInput
            label="Height"
            value={height}
            name="height"
            unit="cm"
            decimals={2}
            onChange={(value) => setHeight(value)}
          />
          <NumberInput
            label="Weight"
            value={weight}
            name="weight"
            unit="kg"
            decimals={2}
            onChange={(value) => setWeight(value)}
          />
        </div>
      ) : (
        <div className="flex flex-col justify-center gap-y-4 md:gap-y-8 xl:gap-y-6">
          <div className="flex gap-x-4 md:gap-x-6">
            <NumberInput
              label="Height"
              value={height}
              name="height"
              unit="ft"
              decimals={2}
              onChange={(value) => setHeight(value)}
            />
            <NumberInput
              label="Inches"
              hideLabel
              value={inches}
              name="inches"
              unit="in"
              onChange={(value) => setInches(value)}
            />
          </div>
          <div className="flex gap-x-4 md:gap-x-6">
            <NumberInput
              label="Weight"
              value={weight}
              name="weight"
              unit="st"
              decimals={2}
              onChange={(value) => setWeight(value)}
            />
            <NumberInput
              label="Pounds"
              hideLabel
              value={pounds}
              name="pounds"
              unit="lbs"
              onChange={(value) => setPounds(value)}
            />
          </div>
        </div>
      )}
      <BMIResultsCard
        unit={selectedUnitType}
        weight={
          selectedUnitType === "metric"
            ? parseFloat(weight)
            : getImperialWeight(parseFloat(weight), parseFloat(pounds))
        }
        height={
          selectedUnitType === "metric"
            ? parseFloat(height)
            : getImperialHeight(parseFloat(height), parseFloat(inches))
        }
      />
    </form>
  );
}
