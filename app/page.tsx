"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MobileNav from "./components/MobileNav";
import NavigationDrawer from "./components/NavigationDrawer";

import GravityEffect from "./components/GravityEffect";

import Process from "./components/Process";
import CursorFollower from "./components/CursorFollower";
import ScrollProgress from "./components/ScrollProgress";
import Storytelling from "./components/Storytelling";

export default function Home() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="bg-background text-on-background min-h-screen">
      <ScrollProgress />
      <CursorFollower />
      <Navbar onMenuClick={() => setIsDrawerOpen(true)} />
      <NavigationDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      
      <main className="max-w-screen-xl mx-auto px-6">
        <Hero />
        <TechStack />
        <About />
      </main>

      <Storytelling />
      <Process />

      <main className="max-w-screen-xl mx-auto px-6">
        <Projects />
        <Contact />
      </main>

      <GravityEffect />
      <Footer />
      <MobileNav />
    </div>
  );
}
