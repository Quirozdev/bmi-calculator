import BMILimitationsSection from "@/features/bmi/components/BMILimitationsSection";
import BMIMeaningSection from "@/features/bmi/components/BMIMeaningSection";
import HeroSection from "@/features/bmi/components/HeroSection";
import RecommendationsSection from "@/features/bmi/components/RecommendationsSection";

function App() {
  return (
    <div className="relative min-h-dvh w-full">
      <main className="flex flex-col gap-y-16 md:gap-y-1100">
        <HeroSection />
        <BMIMeaningSection />
        <RecommendationsSection />
        <BMILimitationsSection />
      </main>
    </div>
  );
}

export default App;
