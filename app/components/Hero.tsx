"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import Magnetic from "./Magnetic";

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headlineRef.current) return;

    const chars = headlineRef.current.querySelectorAll(".char");
    gsap.fromTo(chars,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 1,
        ease: "power4.out",
        delay: 0.5
      }
    );
  }, []);

  const title = "Hi. I'm sohel.";

  return (
    <section className="relative flex flex-col items-center justify-center text-center py-20 md:py-32 min-h-[90vh]">
      {/* Background Storytelling Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] select-none overflow-hidden">
        <h2 className="text-[20vw] font-space font-black whitespace-nowrap uppercase tracking-tighter">
          ARCHITECTURE • PRECISION • SCALE
        </h2>
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative mb-8 physics-item z-10"
      >
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-primary-container p-2 shadow-[0_0_60px_rgba(255,107,74,0.3)]">
          <Image
            className="w-full h-full rounded-full object-cover"
            alt="Jensen Omega"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUrFYss9T0YD8m2BuQs7WwJSZ-_g2-mhA9FA5hjk8Rp83T-M9rlXouXfhOoRvESBJVjtffq-YP4oe7Bi283t47wuRPTePzZOE66JkZpNO1wIQGwKzOOZ0EtTiMBgLEmh_aESzZbD4-wWCw8OqW3oDP9eTWULQIXikP4TrN1PAE-YaoTOjWzws93N53rN0V0Tg97SG31BGKwdL_rq3XIqFlHqq3P05pqU7roUW2pcJSYS4311CI4W9zPBZVZoCIghhyr8dZNR8QJde4"
            width={256}
            height={256}
            priority
          />
        </div>
        <div className="absolute -bottom-2 -right-2 bg-primary-container w-8 h-8 rounded-full border-4 border-background flex items-center justify-center">
          <span className="material-symbols-outlined text-sm text-on-primary-container">verified</span>
        </div>
      </motion.div>

      <h1
        ref={headlineRef}
        className="font-space text-5xl md:text-8xl font-bold text-on-surface max-w-5xl leading-[0.9] physics-item overflow-hidden flex flex-wrap justify-center z-10"
      >
        {title.split("").map((char, i) => (
          <span key={i} className="char inline-block whitespace-pre">
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h1>

      <motion.p
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-10 text-xl md:text-xl text-secondary max-w-2xl font-inter leading-relaxed z-10"
      >
        "I'm a Junior MERN Stack Developer passionate about building modern, responsive, and user-friendly web applications using MongoDB, Express.js, React, and Node.js"
      </motion.p>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-12 flex gap-8 z-10"
      >
        <Magnetic>
          <a href="https://github.com/sohel-dev-bd" className="physics-item flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-8 py-4 rounded-full text-tertiary hover:text-primary-container hover:border-primary-container transition-all group">
            <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">code</span>
            <span className="font-space font-bold uppercase tracking-widest text-xs">Github</span>
          </a>
        </Magnetic>
        <Magnetic>
          <a href="www.linkedin.com/in/sohel-rana-dev-bd" className="physics-item flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-8 py-4 rounded-full text-tertiary hover:text-primary-container hover:border-primary-container transition-all group">
            <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">link</span>
            <span className="font-space font-bold uppercase tracking-widest text-xs">LinkedIn</span>
          </a>
        </Magnetic>
        <Magnetic>
          <a href="#" className="physics-item flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-8 py-4 rounded-full text-tertiary hover:text-primary-container hover:border-primary-container transition-all group">
            <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">mail</span>
            <span className="font-space font-bold uppercase tracking-widest text-xs">Email</span>
          </a>
        </Magnetic>
      </motion.div>
    </section>
  );
}
