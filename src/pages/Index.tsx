import { useReveal } from "@/hooks/use-reveal";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />

      {/* floating call pill */}
      <a
        href="tel:+250787731534"
        className="fixed bottom-6 right-6 z-50 btn-ink !px-6 shadow-[var(--shadow-lift)]"
        aria-label="Call Opal Spa"
      >
        💚 <span className="hidden sm:inline">Book · 0787 731 534</span>
      </a>
    </div>
  );
};

export default Index;
