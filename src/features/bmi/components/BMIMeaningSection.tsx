import ManEatingImage from "@/assets/images/image-man-eating.webp";
import PatternCurvedLineLeft from "@/assets/images/pattern-curved-line-left.svg";

export default function BMIMeaningSection() {
  return (
    <section className="relative -left-6 flex w-screen flex-col gap-y-12 md:-left-10 md:flex-row md:items-center md:gap-x-900 xl:left-0 xl:mx-auto xl:w-full xl:max-w-6xl xl:items-end">
      <img
        src={PatternCurvedLineLeft}
        alt=""
        className="absolute -top-9 right-20 hidden xl:block"
      />
      <img
        src={ManEatingImage}
        alt="Man eating sushi"
        className="relative md:-ml-24 md:max-w-108.75 xl:ml-0 xl:max-w-141"
      />
      <div className="flex flex-col gap-y-8 px-6 md:pr-10 md:pl-0 xl:max-w-116.25 xl:px-0 xl:pb-11">
        <h2 className="text-preset-3 xl:text-preset-2 text-blue-900">
          What your BMI result means
        </h2>
        <p className="text-preset-6-regular text-grey-500">
          A BMI range of 18.5 to 24.9 is considered a 'healthy weight.'
          Maintaining a healthy weight may lower your chances of experiencing
          health issues later on, such as obesity and type 2 diabetes. Aim for a
          nutritious diet with reduced fat and sugar content, incorporating
          ample fruits and vegetables. Additionally, strive for regular physical
          activity, ideally about 30 minutes daily for five days a week.
        </p>
      </div>
    </section>
  );
}
