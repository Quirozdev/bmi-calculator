import BMILimitationCard from "@/features/bmi/components/BMILimitationCard";
import { BMI_LIMITATIONS } from "@/features/bmi/constants/bmi.const";
import PatternCurvedLineRight from "@/assets/images/pattern-curved-line-right.svg";

export default function BMILimitationsSection() {
  return (
    <section className="relative flex flex-col gap-y-14 overflow-x-clip px-6 pb-8 md:px-10 xl:mx-auto xl:max-w-6xl xl:flex-row xl:pb-1100">
      <img
        src={PatternCurvedLineRight}
        alt=""
        className="absolute top-70 left-40 hidden xl:block"
      />
      <div className="flex flex-col gap-y-8 xl:xl:max-w-141 xl:min-w-141">
        <h2 className="text-preset-3 xl:text-preset-2 text-center text-blue-900 xl:text-left">
          Limitations of BMI
        </h2>
        <p className="text-preset-6-regular text-grey-500 text-center xl:text-left">
          Although BMI is often a practical indicator of healthy weight, it is
          not suited for every person. Specific groups should carefully consider
          their BMI outcomes, and in certain cases, the measurement may not be
          beneficial to use.
        </p>
      </div>
      <div className="relative grid grid-cols-1 gap-y-4 md:grid-cols-4 md:gap-x-4 md:gap-y-6 md:*:col-span-2 xl:left-[-50%] xl:min-w-fit xl:translate-x-36 xl:grid-cols-6 xl:gap-8 xl:[&>*:first-child]:col-start-4 xl:[&>*:first-child]:col-end-6 xl:[&>*:first-child]:row-start-1 xl:[&>*:first-child]:-translate-x-12 md:[&>*:last-child]:col-start-2 xl:[&>*:last-child]:col-start-3 xl:[&>*:last-child]:col-end-5 xl:[&>*:last-child]:row-start-3 xl:[&>*:nth-child(2)]:col-start-2 xl:[&>*:nth-child(2)]:col-end-4 xl:[&>*:nth-child(2)]:row-start-2 xl:[&>*:nth-child(3)]:col-start-4 xl:[&>*:nth-child(3)]:col-end-6 xl:[&>*:nth-child(3)]:row-start-2 xl:[&>*:nth-child(4)]:col-start-1 xl:[&>*:nth-child(4)]:col-end-3 xl:[&>*:nth-child(4)]:row-start-3">
        {BMI_LIMITATIONS.map((limitation) => {
          return (
            <BMILimitationCard key={limitation.title} limitation={limitation} />
          );
        })}
      </div>
    </section>
  );
}
