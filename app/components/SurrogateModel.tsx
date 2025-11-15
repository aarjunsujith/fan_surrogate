"use client";

import FadeIn from "./FadeIn";
import Section from "./Section";

export default function SurrogateModel() {
  return (
    <Section className="bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <FadeIn>
          <h2 className="text-6xl md:text-7xl font-semibold tracking-tight text-center mb-16">
            Intelligence Built In.
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="space-y-8 text-center">
            <p className="text-2xl md:text-3xl text-gray-700 leading-relaxed">
              A machine learning surrogate model trained on thousands of CFD simulations
              enables rapid design exploration and optimization.
            </p>
            <p className="text-xl text-gray-500 mt-8 max-w-3xl mx-auto">
              Instead of running computationally expensive simulations for every design iteration,
              the surrogate model predicts performance metrics in milliseconds, accelerating
              the optimization process by orders of magnitude.
            </p>
          </div>
        </FadeIn>
        <FadeIn delay={0.4}>
          <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-semibold mb-2">1000x</div>
              <div className="text-gray-500">Faster Evaluation</div>
            </div>
            <div>
              <div className="text-5xl font-semibold mb-2">99.8%</div>
              <div className="text-gray-500">Prediction Accuracy</div>
            </div>
            <div>
              <div className="text-5xl font-semibold mb-2">10k+</div>
              <div className="text-gray-500">Training Simulations</div>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}

