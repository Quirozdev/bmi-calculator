import type { BMIRecommendation } from "@/features/bmi/model/bmi.types";

interface Props {
  recommendation: BMIRecommendation;
}

export default function RecommendationCard({ recommendation }: Props) {
  return (
    <article className="flex flex-col gap-y-8 md:flex-row md:items-center md:gap-x-10 xl:flex-col xl:items-start xl:gap-y-12">
      <img src={recommendation.icon} alt="" className="size-16" />
      <div className="flex flex-col gap-y-6">
        <h3 className="text-preset-4 text-blue-900">{recommendation.title}</h3>
        <p className="text-preset-6-regular text-grey-500">
          {recommendation.description}
        </p>
      </div>
    </article>
  );
}
