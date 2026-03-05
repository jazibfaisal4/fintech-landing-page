import Image from "next/image";
import FeatureCard from "@/components/ui/FeatureCard";

/** Data for the feature cards grid. */
interface Feature {
  title: string;
  description: string;
  iconColor: string;
}

const FEATURES: Feature[] = [
  {
    title: "No Extra Fee",
    description:
      "End-to-end payments and financial management in a single solution. Meet the right platform.",
    iconColor: "bg-purple-200",
  },
  {
    title: "No Extra Fee",
    description:
      "End-to-end payments and financial management in a single solution. Meet the right platform.",
    iconColor: "bg-teal-200",
  },
  {
    title: "No Extra Fee",
    description:
      "End-to-end payments and financial management in a single solution. Meet the right platform.",
    iconColor: "bg-blue-200",
  },
  {
    title: "No Extra Fee",
    description:
      "End-to-end payments and financial management in a single solution. Meet the right platform.",
    iconColor: "bg-red-200",
  },
];

export default function WhyChoose() {
  return (
    <section className="my-24">
      <div className="relative max-w-[1200px] mx-auto bg-surface rounded-2xl py-16 px-6 lg:px-12">
        <Image
          src="/Dots.svg"
          alt=""
          width={64}
          height={64}
          className="absolute -top-6 left-6 w-16"
          aria-hidden="true"
        />

        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-lg tracking-widest">
            WHY FINANCY
          </p>
          <h2 className="text-4xl lg:text-[50px] font-bold mt-3">
            Why Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FEATURES.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              iconColor={feature.iconColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}