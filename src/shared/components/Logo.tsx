import LogoSvg from "@/assets/images/logo.svg";

export default function Logo() {
  return (
    <a href="/bmi-calculator/">
      <img
        src={LogoSvg}
        alt="BMI Calculator logo"
        className="size-10 xl:size-16"
      />
    </a>
  );
}
