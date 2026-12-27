import RecommendationCard from "@/features/bmi/components/RecommendationCard";
import { BMI_RECOMMENDATIONS } from "@/features/bmi/constants/bmi.const";

export default function RecommendationsSection() {
  return (
    <section className="relative flex flex-col gap-y-10 px-6 py-14 md:px-10 xl:mx-auto xl:max-w-6xl xl:flex-row xl:gap-x-8">
      <div className="bg-gradient-1 absolute top-0 left-0 -z-10 h-full w-full opacity-25 xl:rounded-[35px]"></div>
      <h2 className="sr-only">Recommendations</h2>
      {BMI_RECOMMENDATIONS.map((recommendation) => {
        return (
          <RecommendationCard
            key={recommendation.title}
            recommendation={recommendation}
          />
        );
      })}
    </section>
  );
}
