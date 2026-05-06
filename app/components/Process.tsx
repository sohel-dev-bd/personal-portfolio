"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Discovery",
    desc: "Understanding the core problem and architectural requirements.",
    icon: "search"
  },
  {
    title: "Architecture",
    desc: "Designing scalable systems with clean code principles.",
    icon: "architecture"
  },
  {
    title: "Development",
    desc: "Building high-performance applications with precision.",
    icon: "code"
  },
  {
    title: "Optimization",
    desc: "Refining performance to achieve sub-second latency.",
    icon: "speed"
  },
  {
    title: "Deployment",
    desc: "Scalable cloud orchestration and monitoring.",
    icon: "rocket_launch"
  }
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = gsap.fromTo(
      sectionRef.current,
      { translateX: 0 },
      {
        translateX: "-300vw",
        ease: "none",
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "2000 top",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1
        }
      }
    );

    return () => {
      pin.kill();
    };
  }, []);

  return (
    <section className="overflow-hidden bg-neutral-950">
      <div ref={triggerRef}>
        <div ref={sectionRef} className="h-screen w-[400vw] flex items-center relative">
          <div className="h-screen w-screen flex-shrink-0 flex flex-col justify-center px-20">
            <h2 className="text-7xl md:text-9xl font-bold font-space tracking-tighter text-on-surface opacity-10">THE PROCESS</h2>
            <div className="mt-10 max-w-2xl">
              <p className="text-secondary text-2xl font-inter leading-relaxed">
                A systematic approach to technical excellence. Scroll to explore my methodology.
              </p>
            </div>
          </div>

          {steps.map((step, index) => (
            <div key={index} className="h-screen w-screen flex-shrink-0 flex items-center justify-center px-10">
              <div className="bg-neutral-900/50 border border-neutral-800 p-12 rounded-3xl max-w-xl w-full backdrop-blur-xl group hover:border-primary-container/30 transition-colors">
                <span className="material-symbols-outlined text-primary-container text-6xl mb-8 group-hover:scale-110 transition-transform">{step.icon}</span>
                <h3 className="text-4xl font-bold font-space text-on-surface mb-6 uppercase tracking-tight">{step.title}</h3>
                <p className="text-secondary text-xl font-inter leading-relaxed">
                  {step.desc}
                </p>
                <div className="mt-12 text-neutral-600 font-mono text-sm">
                  PHASE_0{index + 1}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
