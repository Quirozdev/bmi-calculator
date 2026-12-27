import BMIForm from "@/features/bmi/components/BMIForm";
import Logo from "@/shared/components/Logo";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center gap-y-8 px-6 pt-8 md:gap-y-10 md:px-10 xl:mx-auto xl:max-w-6xl xl:items-start xl:gap-y-6 xl:pt-1100">
      <div className="bg-gradient-1 absolute top-0 -z-10 h-[60%] w-full rounded-b-[35px] md:h-[80%] xl:h-[110%] xl:w-[60%]"></div>
      <Logo />
      <div className="flex flex-col gap-y-8 md:gap-y-10 xl:flex-row xl:items-center xl:gap-x-8">
        <div className="flex flex-col gap-y-8 xl:max-w-141">
          <h1 className="text-preset-2 xl:text-preset-1 text-center text-blue-900 xl:text-left">
            Body Mass Index Calculator
          </h1>
          <p className="text-preset-6-regular text-grey-500 text-center xl:text-left">
            Better understand your weight in relation to your height using our
            body mass index (BM) calculator. While BMI is not the sole
            determinant of a healthy weight, it offers a valuable starting point
            to evaluate your overall health and well-being.
          </p>
        </div>
        <BMIForm />
      </div>
    </section>
  );
}
