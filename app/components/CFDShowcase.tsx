"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";
import Section from "./Section";

export default function CFDShowcase() {
  return (
    <Section>
      <div className="max-w-7xl mx-auto px-4">
        <FadeIn>
          <h2 className="text-6xl md:text-7xl font-semibold tracking-tight text-center mb-20">
            Simulated. Not Assumed.
          </h2>
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <FadeIn delay={0.2}>
            <div className="space-y-4">
              <Image
                src="/cfd-pressure.png"
                alt="CFD Pressure Distribution"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg"
              />
              <p className="text-gray-500 text-center text-lg">
                Pressure Distribution Analysis
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="space-y-4">
              <Image
                src="/cfd-velocity.png"
                alt="CFD Velocity Field"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg"
              />
              <p className="text-gray-500 text-center text-lg">
                Velocity Field Visualization
              </p>
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={0.6}>
          <p className="text-center text-gray-500 mt-16 text-xl max-w-3xl mx-auto">
            Advanced computational fluid dynamics simulations reveal airflow patterns,
            pressure gradients, and performance characteristics with unprecedented precision.
          </p>
        </FadeIn>
      </div>
    </Section>
  );
}

