import Hero from "./components/Hero";
import CFDShowcase from "./components/CFDShowcase";
import SurrogateModel from "./components/SurrogateModel";
import OptimizedDesign from "./components/OptimizedDesign";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <CFDShowcase />
      <SurrogateModel />
      <OptimizedDesign />
      <Footer />
    </main>
  );
}

