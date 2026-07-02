import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import CurrentStatus from "@/components/CurrentStatus";
import Founder from "@/components/Founder";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white">

      <Navbar />

      <Hero />

      <Problem />

      <Solution />

      <CurrentStatus />

      <Founder />

      <Contact />

      <Footer />

    </main>
  );
}