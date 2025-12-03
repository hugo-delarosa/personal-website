import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import CurrentWork from "./components/CurrentWork";
import Experience from "./components/Experience";
import TechStack from "./components/TechStack";
import Education from "./components/Education";
import Hobbies from "./components/Hobbies";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100">
      <Navigation />

      <main className="max-w-6xl mx-auto px-6 pt-20 md:pt-16 pb-16">
        <Hero />
        <Philosophy />
        <CurrentWork />
        <Experience />
        <TechStack />
        <Education />
        <Hobbies />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
