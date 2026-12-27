import clsx, { type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "preset-1",
        "preset-2",
        "preset-3",
        "preset-4",
        "preset-5",
        "preset-6-semi-bold",
        "preset-6-regular",
        "preset-7-bold",
        "preset-7-regular",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
