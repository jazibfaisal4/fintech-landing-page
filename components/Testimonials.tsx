import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Testimonials() {
    return (
        <section className="max-w-[1200px] mx-auto mt-20">
            <p className="text-primary text-sm tracking-widest uppercase">
                Testimonials
            </p>
            <h2 className="text-foreground text-3xl lg:text-4xl font-bold max-w-xs mt-3">
                Check what our clients saying
            </h2>

            <div className="flex flex-col lg:flex-row items-start gap-12 mt-12">
                {/* Testimonial Image */}
                <div className="w-full max-w-[400px] shrink-0">
                    <Image
                        src="/Testimonial.svg"
                        alt="Client testimonial photo"
                        width={400}
                        height={500}
                        className="w-full h-auto"
                    />
                </div>

                {/* Quote */}
                <div>
                    <Image
                        src="/colons.svg"
                        alt=""
                        width={40}
                        height={30}
                        aria-hidden="true"
                    />

                    <blockquote className="mt-4">
                        <h3 className="text-foreground text-xl font-bold max-w-xs">
                            Save Time Managing Social Media For Your Business
                        </h3>

                        <p className="text-muted text-base max-w-[500px] mt-4">
                            Is be upon sang fond must shew. Really boy law county she unable
                            her sister. Feet you off it like six. Among sex are leave law built
                            now. In built table in an rapid blush. Merits behind on afraid or
                            warmly.
                        </p>
                        <p className="text-muted text-base max-w-[500px] mt-3">
                            Believing neglected so so allowance existence departure in. In
                            design active temper be uneasy.
                        </p>

                        <footer className="mt-6">
                            <cite className="not-italic">
                                <span className="text-base font-bold block">Angela Taylor</span>
                                <span className="text-muted text-sm">CEO SAMSUNG</span>
                            </cite>
                        </footer>
                    </blockquote>
                </div>
            </div>

            {/* Bottom CTA Banner */}
            <div className="mt-16 border rounded-2xl border-[#DEE1E6] flex flex-col lg:flex-row items-center justify-between gap-6 p-8 lg:px-12">
                <p className="text-muted text-lg lg:text-xl max-w-[795px]">
                    And residence for met the estimable disposing. Mean if he they been no
                    hold mr. Is at much do made took held help.
                </p>
                <Button variant="accent" size="lg" className="rounded-full shrink-0">
                    Get Started
                </Button>
            </div>
        </section>
    );
}