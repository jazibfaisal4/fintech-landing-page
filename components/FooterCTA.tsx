import Button from "@/components/ui/Button";

export default function FooterCTA() {
    return (
        <section className="w-full bg-primary py-16 px-6">
            <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
                {/* Content */}
                <div className="max-w-[550px]">
                    <p className="font-semibold text-white text-sm tracking-widest uppercase">
                        Why Choose Us
                    </p>
                    <h2 className="font-bold text-white text-3xl lg:text-5xl py-7">
                        Track your crypto portfolio in the best way possible
                    </h2>
                    <p className="text-white/80 text-sm max-w-[410px]">
                        End-to-end payment and financial management in a single solution.
                        Meet the right platform to help realize.
                    </p>
                </div>

                {/* Sign-up form */}
                <div className="w-full max-w-xs">
                    <form aria-label="Footer sign-up form" className="space-y-4">
                        <div>
                            <label htmlFor="footer-email" className="sr-only">
                                Email Address
                            </label>
                            <input
                                id="footer-email"
                                className="h-14 w-full bg-primary-light text-white/60 text-lg rounded pl-6 placeholder:text-white/40"
                                type="email"
                                placeholder="Email Address"
                                autoComplete="email"
                            />
                        </div>

                        <div>
                            <label htmlFor="footer-password" className="sr-only">
                                Password
                            </label>
                            <input
                                id="footer-password"
                                className="h-14 w-full bg-primary-light text-white/60 text-lg rounded pl-6 placeholder:text-white/40"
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