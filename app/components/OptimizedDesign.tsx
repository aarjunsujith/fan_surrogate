"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";
import Section from "./Section";
import Stats from "./Stats";

export default function OptimizedDesign() {
  return (
    <Section>
      <div className="max-w-7xl mx-auto px-4">
        <FadeIn>
          <h2 className="text-6xl md:text-7xl font-semibold tracking-tight text-center mb-20">
            Designed for Performance.
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="flex justify-center mb-16">
            <Image
              src="/optimized-fan.png"
              alt="Optimized Desk Fan Design"
              width={800}
              height={600}
              className="w-full max-w-5xl h-auto rounded-lg"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.4}>
          <Stats />
        </FadeIn>
      </div>
    </Section>
  );
}

