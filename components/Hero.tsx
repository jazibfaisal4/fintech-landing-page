import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between gap-12 mt-12 lg:mt-20">
      {/* Copy */}
      <div className="max-w-[660px]">
        <h1 className="font-bold text-4xl lg:text-6xl leading-tight lg:leading-[80px]">
          Managing business payments has never been easier
        </h1>

        <p className="text-muted text-base max-w-[410px] mt-4">
          End-to-end payments and financial management in a single solution.
          Meet the right platform to help realize.
        </p>

        <div className="mt-10 flex items-center gap-6">
          <Button variant="primary" size="lg" className="rounded-full">
            Get Started
          </Button>

          <button
            type="button"
            className="flex items-center gap-3 cursor-pointer group"
            aria-label="Play demo video"
          >
            <span className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white group-hover:scale-105 transition-transform">
              <svg
                className="w-4 h-4 ml-0.5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="text-primary font-medium">See How It Works</span>
          </button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="w-full max-w-[647px]">
        <Image
          src="/HeroImg.svg"
          alt="Dashboard illustration showing payment management interface"
          width={647}
          height={549}
          priority
          className="w-full h-auto"
        />
      </div>
    </section>
  );
}