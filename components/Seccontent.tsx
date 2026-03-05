import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function SecContent() {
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

                {/* Illustration */}
                <div className="w-full max-w-[564px]">
                    <Image
                        src="/Cards.svg"
                        alt="Linked payment cards illustration"
                        width={564}
                        height={540}
                        className="w-full h-auto"
                    />
                </div>
            </div>
        </section>
    );
}