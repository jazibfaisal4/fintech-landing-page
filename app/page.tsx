import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Payment from "@/components/Payment";
import Register from "@/components/Register";
import SecContent from "@/components/Seccontent";
import Receiving from "@/components/Receiving";
import FooterCTA from "@/components/FooterCTA";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import WhyChoose from "@/components/WhyChoose";

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6">
        <Navbar />
        <Hero />
        <Payment />
        <Register />
        <SecContent />
        <Testimonials />
        <Receiving />
        <WhyChoose />
      </div>
      <FooterCTA />
      <Footer />
    </main>
  );
}