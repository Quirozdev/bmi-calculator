import type {
  BMILimitation,
  BMIRecommendation,
} from "@/features/bmi/model/bmi.types";
import EatingIcon from "@/assets/images/icon-eating.svg";
import DumbellIcon from "@/assets/images/icon-exercise.svg";
import SleepIcon from "@/assets/images/icon-sleep.svg";
import GenderIcon from "@/assets/images/icon-gender.svg";
import AgeIcon from "@/assets/images/icon-age.svg";
import MuscleIcon from "@/assets/images/icon-muscle.svg";
import PregnancyIcon from "@/assets/images/icon-pregnancy.svg";
import RaceIcon from "@/assets/images/icon-race.svg";

export const BMI_RECOMMENDATIONS: BMIRecommendation[] = [
  {
    icon: EatingIcon,
    title: "Healthy eating",
    description:
      "Healthy eating promotes weight control, disease prevention, better digestion, immunity, mental clarity, and mood.",
  },
  {
    icon: DumbellIcon,
    title: "Regular exercise",
    description:
      "Exercise improves fitness, aids weight control, elevates mood, and reduces disease risk, fostering wellness and longevity.",
  },
  {
    icon: SleepIcon,
    title: "Adequate sleep",
    description:
      "Sleep enhances mental clarity, emotional stability, and physical wellness, promoting overall restoration and rejuvenation.",
  },
];

export const BMI_LIMITATIONS: BMILimitation[] = [
  {
    icon: GenderIcon,
    title: "Gender",
    description:
      "The development and body fat composition of girls and boys vary with age. Consequently, a child's age and gender are considered when evaluating their BMI.",
  },
  {
    icon: AgeIcon,
    title: "Age",
    description:
      "In aging individuals, increased body fat and muscle loss may cause BMI to underestimate body fat content.",
  },
  {
    icon: MuscleIcon,
    title: "Muscle",
    description:
      "BMI may misclassify muscular individuals as overweight or obese, as it doesn't differentiate muscle from fat.",
  },
  {
    icon: PregnancyIcon,
    title: "Pregnancy",
    description:
      "Expectant mothers experience weight gain due to their growing baby. Maintaining a healthy pre-pregnancy BMI is advisable to minimise health risks for both mother and child.",
  },
  {
    icon: RaceIcon,
    title: "Race",
    description:
      "Certain health concerns may affect individuals of some Black and Asian origins at lower BMIs than others. To learn more, it is advised to discuss this with your GP or practice nurse.",
  },
];
