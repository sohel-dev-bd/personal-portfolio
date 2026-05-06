"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section id="about" ref={containerRef} className="py-24 grid md:grid-cols-2 gap-16 items-start">
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-on-surface mb-8">About me</h2>
        <p className="text-lg text-secondary mb-12 font-inter leading-relaxed">
          I am a highly disciplined software engineer with over a decade of experience in the industry. My approach combines the rigor of clean architecture with the agility of modern development practices. I transform complex requirements into scalable digital assets.
        </p>
        
        <div className="grid grid-cols-1 gap-6">
          <div className="physics-item flex items-center gap-4 bg-neutral-900/50 p-6 rounded-xl border border-neutral-800 hover:border-primary-container/50 transition-colors group">
            <span className="material-symbols-outlined text-primary-container text-4xl group-hover:scale-110 transition-transform">web</span>
            <div>
              <h4 className="font-space text-xl font-bold text-on-surface">Website Development</h4>
              <p className="text-secondary text-sm font-inter">Building high-speed, accessible web platforms.</p>
            </div>
          </div>
          
          <div className="physics-item flex items-center gap-4 bg-neutral-900/50 p-6 rounded-xl border border-neutral-800 hover:border-primary-container/50 transition-colors group">
            <span className="material-symbols-outlined text-primary-container text-4xl group-hover:scale-110 transition-transform">dns</span>
            <div>
              <h4 className="font-space text-xl font-bold text-on-surface">Website Hosting</h4>
              <p className="text-secondary text-sm font-inter">Scalable cloud infrastructure and maintenance.</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="physics-item sm:col-span-2 relative h-[400px] rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl mb-4 group">
          <motion.div style={{ y }} className="absolute inset-0">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqlgLgi8kK2hSe8HDQQm25eQk_8hdoFrJO9FNlHOkNN11i2qJgyBOVMMv0eAx40I5DhHe3SUEP2LfxvUHzZ3s2L6orl_x3ibknF_Ck5AGHs3XpDJC-fclgQHr3pWzqDPXWK90DKI8a3r0mZC9L2h61BqJedaITChfDxMsIE62j-qiK80u4a1R4oVbPXiX2BjCMQRA6MOJxUl8yYYyZpOXaAnbra8LYxCyRyhPTICvbazVyX2jMdDtSY1higIdbCdonPD8C5smfO4Hu" 
              alt="About Jensen" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
          <div className="absolute bottom-6 left-6">
            <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Lead Engineer</span>
          </div>
        </div>

        <div className="physics-item bg-neutral-950 p-8 rounded-2xl border border-neutral-800 text-center flex flex-col justify-center items-center shadow-lg hover:shadow-primary-container/5 transition-all">
          <span className="text-primary-container text-5xl font-bold mb-2">120+</span>
          <span className="text-secondary text-xs uppercase tracking-widest font-bold font-inter">Completed Projects</span>
        </div>
        
        <div className="physics-item bg-neutral-950 p-8 rounded-2xl border border-neutral-800 text-center flex flex-col justify-center items-center shadow-lg hover:shadow-primary-container/5 transition-all">
          <span className="text-primary-container text-5xl font-bold mb-2">95%</span>
          <span className="text-secondary text-xs uppercase tracking-widest font-bold font-inter">Client satisfaction</span>
        </div>
        
        <div className="physics-item bg-neutral-950 p-8 rounded-2xl border border-neutral-800 text-center flex flex-col justify-center items-center shadow-lg hover:shadow-primary-container/5 transition-all sm:col-span-2">
          <span className="text-primary-container text-5xl font-bold mb-2">10+</span>
          <span className="text-secondary text-xs uppercase tracking-widest font-bold font-inter">Years of experience</span>
        </div>
      </div>

      <div className="bg-neutral-950 p-8 rounded-2xl border border-neutral-800 shadow-lg mt-12 w-full max-w-4xl mx-auto">
        <h4 className="text-on-surface font-space font-bold text-xl mb-8 uppercase tracking-widest text-center">Technical Proficiency</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-tertiary font-bold text-sm">Frontend Architecture</span>
              <span className="text-primary-container font-bold text-sm">98%</span>
            </div>
            <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden">
              <div className="bg-primary-container h-full w-[98%] rounded-full shadow-[0_0_10px_rgba(255,107,74,0.5)]"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-tertiary font-bold text-sm">Backend Systems</span>
              <span className="text-primary-container font-bold text-sm">92%</span>
            </div>
            <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden">
              <div className="bg-primary-container h-full w-[92%] rounded-full shadow-[0_0_10px_rgba(255,107,74,0.5)]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
