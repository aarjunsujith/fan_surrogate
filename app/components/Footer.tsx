"use client";

import FadeIn from "./FadeIn";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <FadeIn>
          <div className="text-center text-gray-500">
            <p className="text-lg mb-4">
              Design Optimization of a Desk Fan Using CFD + Surrogate Machine Learning
            </p>
            <p className="text-sm">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}

