"use client";

import FadeIn from "./FadeIn";

export default function Stats() {
  return (
    <div className="grid md:grid-cols-3 gap-12 md:gap-16 mt-16">
      <FadeIn delay={0.1}>
        <div className="text-center">
          <div className="text-6xl md:text-7xl font-semibold mb-4">+35%</div>
          <div className="text-xl text-gray-500">Airflow Increase</div>
        </div>
      </FadeIn>
      <FadeIn delay={0.2}>
        <div className="text-center">
          <div className="text-6xl md:text-7xl font-semibold mb-4">-28%</div>
          <div className="text-xl text-gray-500">Power Consumption</div>
        </div>
      </FadeIn>
      <FadeIn delay={0.3}>
        <div className="text-center">
          <div className="text-6xl md:text-7xl font-semibold mb-4">-42%</div>
          <div className="text-xl text-gray-500">Noise Reduction</div>
        </div>
      </FadeIn>
    </div>
  );
}

