"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const stories = [
  {
    title: "The Architecture",
    text: "Every pixel is backed by a robust foundation of clean architecture and scalable systems.",
    gradient: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "The Precision",
    text: "Sub-second latency and buttery smooth interactions are not features, they are requirements.",
    gradient: "from-orange-500/20 to-red-500/20"
  },
  {
    title: "The Future",
    text: "Building digital experiences that feel like magic, powered by technical excellence.",
    gradient: "from-green-500/20 to-teal-500/20"
  }
];

export default function Storytelling() {
  return (
    <section className="bg-neutral-950">
      {stories.map((story, i) => (
        <StorySection key={i} story={story} />
      ))}
    </section>
  );
}

function StorySection({ story }: { story: typeof stories[0] }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.8, 1, 1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [100, 0, 0, -100]);

  return (
    <div ref={ref} className="h-screen flex items-center justify-center sticky top-0 overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${story.gradient} opacity-20 blur-3xl`}></div>
      
      <motion.div 
        style={{ opacity, scale, y }}
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        <h2 className="text-6xl md:text-8xl font-bold font-space tracking-tighter text-on-surface mb-8 uppercase">
          {story.title}
        </h2>
        <p className="text-2xl md:text-3xl text-secondary font-inter leading-relaxed">
          {story.text}
        </p>
      </motion.div>
    </div>
  );
}
