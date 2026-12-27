import { cn } from "@/shared/utils/cn";

interface Props {
  label: string;
  hideLabel?: boolean;
  name: string;
  value: string;
  unit: string;
  decimals?: number;
  onChange: (value: string) => void;
}

export default function NumberInput({
  label,
  hideLabel = false,
  name,
  value,
  unit,
  decimals = 0,
  onChange,
}: Props) {
  return (
    <label className="flex flex-1 cursor-pointer flex-col gap-y-2">
      <span
        className={cn(
          "text-preset-7-regular text-grey-500 min-h-lh",
          hideLabel && "opacity-0",
        )}
      >
        {label}
      </span>
      <span className="border-grey-500 flex items-center gap-x-6 rounded-xl border p-6 has-focus:border-blue-500">
        <input
          type="number"
          placeholder="0"
          name={name}
          value={value}
          onChange={(e) => {
            if (e.target.value === "") {
              onChange("");
              return;
            }
            onChange(
              parseFloat(parseFloat(e.target.value).toFixed(decimals)) + "",
            );
          }}
          className="text-preset-4 placeholder:text-grey-500 w-full [appearance:textfield] text-blue-900 outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <span className="text-preset-4 text-blue-500">{unit}</span>
      </span>
    </label>
  );
}
