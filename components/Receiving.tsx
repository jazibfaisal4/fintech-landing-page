import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function Receiving() {
  return (
    <section className="max-w-[1200px] mx-auto">
      <div className="mt-20 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Content */}
        <div className="max-w-[600px] lg:pl-7 pt-4 lg:pt-10">
          <SectionHeading
            label="Our Feature"
            title="All payments are linked to your Financy account"
            description="We kept very ever home mrs. Considered sympathised ten uncommonly occasional assistance sufficient not. Letter of on become he tended active enable to."
          />
          <Button variant="primary" size="lg" className="mt-6">
            Get Started
          </Button>
        </div>

        {/* Layered Illustration */}
        <div className="relative w-full max-w-[564px]">
          <Image
            src="/Group 4359.svg"
            alt="Payment receiving background graphic"
            width={564}
            height={540}
            className="w-full h-auto"
          />
          <Image
            src="/Group 4361.svg"
            alt="Payment receiving detail overlay"
            width={400}
            height={400}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pt-24 w-3/4 h-auto"
          />
        </div>
      </div>
    </section>
  );
}