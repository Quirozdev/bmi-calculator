import type { BMILimitation } from "@/features/bmi/model/bmi.types";

interface Props {
  limitation: BMILimitation;
}

export default function BMILimitationCard({ limitation }: Props) {
  return (
    <article className="flex flex-col gap-y-4 rounded-2xl bg-white p-6 shadow-[16px_32px_56px_0px_rgba(143,174,207,0.25)] md:p-8">
      <div className="flex items-center gap-x-4">
        <img src={limitation.icon} alt="" className="size-8" />
        <h3 className="text-preset-5 text-blue-900">{limitation.title}</h3>
      </div>
      <p className="text-preset-6-regular text-grey-500">
        {limitation.description}
      </p>
    </article>
  );
}
