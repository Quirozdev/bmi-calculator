import BMIMeaningSection from "@/features/bmi/components/BMIMeaningSection";
import HeroSection from "@/features/bmi/components/HeroSection";

function App() {
  return (
    <div className="relative min-h-dvh w-full">
      <div className="bg-gradient-1 absolute top-0 -z-10 h-[60%] w-full rounded-b-[35px] xl:h-[70%] xl:w-[60%]"></div>
      <main className="flex flex-col gap-y-16 px-6 py-8 md:gap-y-1100 md:px-10 xl:py-1100">
        <HeroSection />
        <BMIMeaningSection />
      </main>
    </div>
  );
}

export default App;
