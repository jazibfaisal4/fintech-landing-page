import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function Register() {
    return (
        <section className="max-w-[1200px] bg-surface rounded-2xl mx-auto overflow-hidden">
            <Image
                src="/Birds.svg"
                alt=""
                width={160}
                height={40}
                className="ml-auto"
                aria-hidden="true"
            />

            <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 px-8 pb-12">
                {/* Left content */}
                <SectionHeading
                    label="Our Feature"
                    title="Receives payments quickly from anywhere"
                    description="We kept very ever home mrs. Considered sympathised ten uncommonly occasional assistance sufficient not. Letter of on become he tended active enable to."
                />

                {/* Registration form */}
                <div className="w-full max-w-xs">
                    <p className="text-primary font-bold text-2xl mb-6">
                        Get Started for Free
                    </p>

                    <form aria-label="Registration form" className="space-y-4">
                        <div>
                            <label htmlFor="register-email" className="sr-only">
                                Email Address
                            </label>
                            <input
                                id="register-email"
                                className="h-14 w-full bg-white text-muted text-lg rounded pl-6"
                                type="email"
                                placeholder="Email Address"
                                autoComplete="email"
                            />
                        </div>

                        <div>
                            <label htmlFor="register-password" className="sr-only">
                                Password
                            </label>
                            <input
                                id="register-password"
                                className="h-14 w-full bg-white text-muted text-lg rounded pl-6"
                                type="password"
                                placeholder="Password"
                                autoComplete="new-password"
                            />
                        </div>

                        <Button variant="accent" className="h-14 w-full rounded" type="submit">
                            Get Started
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
}