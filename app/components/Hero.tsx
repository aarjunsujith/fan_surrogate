"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <div className="text-center z-10 px-4">
        <FadeIn delay={0.2}>
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-semibold tracking-tight mb-6">
            Desk Fan.
            <br />
            Re-Engineered.
          </h1>
        </FadeIn>
        <FadeIn delay={0.4}>
          <p className="text-xl md:text-2xl text-gray-500 mt-8 max-w-2xl mx-auto">
            Optimized using CFD simulations and AI-powered surrogate modelling.
          </p>
        </FadeIn>
      </div>
      <FadeIn delay={0.6}>
        <div className="mt-16 md:mt-24 animate-float">
          <Image
            src="/fan-hero.png"
            alt="Desk Fan Hero"
            width={800}
            height={800}
            className="w-full max-w-4xl h-auto"
            priority
          />
        </div>
      </FadeIn>
    </div>
  );
}

