import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function Payment() {
    return (
        <section className="mt-0">
            <p className="font-normal text-center text-xl lg:text-2xl">
                Over 32k+ Software businesses growing with AR Shakir
            </p>

            <div className="mt-6 max-w-5xl mx-auto">
                <Image
                    src="/Logos.svg"
                    alt="Partner company logos"
                    width={1024}
                    height={28}
                    className="w-full h-auto"
                />
            </div>

            <div className="mt-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
                {/* Illustration */}
                <div className="w-full max-w-[620px]">
                    <Image
                        src="/Illustration.svg"
                        alt="Payment flow illustration"
                        width={620}
                        height={452}
                        className="w-full h-auto"
                    />
                </div>

                {/* Content */}
                <div className="max-w-[600px]">
                    <SectionHeading
                        label="Our Feature"
                        title="Receives payments quickly from anywhere"
                        description="We kept very ever home mrs. Considered sympathised ten uncommonly occasional assistance sufficient not. Letter of on become he tended active enable to."
                    />
                    <Button variant="primary" size="lg" className="mt-6">
                        Get Started
                    </Button>
                </div>
            </div>
        </section>
    );
}