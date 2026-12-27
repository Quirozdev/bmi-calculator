import { cn } from "@/shared/utils/cn";

interface Props<T extends string> {
  label: string;
  name: string;
  value: T;
  isSelected: boolean;
  onSelect: (value: T) => void;
}

export default function RadioInput<T extends string>({
  label,
  name,
  value,
  isSelected,
  onSelect,
}: Props<T>) {
  return (
    <label className="group flex flex-1 cursor-pointer items-center gap-x-4">
      <input
        type="radio"
        name={name}
        value={value}
        checked={isSelected}
        onChange={() => onSelect(value)}
        className="peer sr-only"
      />
      <span
        className={cn(
          "border-grey-500 flex size-7.75 items-center justify-center rounded-full border bg-white group-hover:border-blue-500",
          "peer-checked:border-transparent peer-checked:bg-blue-100",
          "peer-focus-visible:border-blue-500",
        )}
      >
        {isSelected && (
          <span className="size-3.75 rounded-full bg-blue-500"></span>
        )}
      </span>
      <span className="text-preset-6-semi-bold text-blue-900">{label}</span>
    </label>
  );
}
