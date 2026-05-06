"use client";

import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";

export default function GravityEffect() {
  const [isActive, setIsActive] = useState(false);
  const engineRef = useRef<Matter.Engine | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [elements, setElements] = useState<{ id: string; el: HTMLElement; body: Matter.Body }[]>([]);

  const toggleGravity = () => {
    if (isActive) {
      window.location.reload(); // Simplest way to reset
      return;
    }

    const engine = Matter.Engine.create();
    engineRef.current = engine;
    
    const world = engine.world;
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Boundaries
    const ground = Matter.Bodies.rectangle(width / 2, height + 50, width, 100, { isStatic: true });
    const leftWall = Matter.Bodies.rectangle(-50, height / 2, 100, height, { isStatic: true });
    const rightWall = Matter.Bodies.rectangle(width + 50, height / 2, 100, height, { isStatic: true });
    Matter.World.add(world, [ground, leftWall, rightWall]);

    // Find all "physics-item" elements
    const itemEls = document.querySelectorAll(".physics-item");
    const newElements: { id: string; el: HTMLElement; body: Matter.Body }[] = [];

    itemEls.forEach((el, index) => {
      const htmlEl = el as HTMLElement;
      const rect = htmlEl.getBoundingClientRect();
      
      const body = Matter.Bodies.rectangle(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        rect.width,
        rect.height,
        {
          restitution: 0.5,
          friction: 0.1,
        }
      );

      // Store initial style to restore or just hide
      htmlEl.style.width = `${rect.width}px`;
      htmlEl.style.height = `${rect.height}px`;
      htmlEl.style.position = "fixed";
      htmlEl.style.zIndex = "9999";
      htmlEl.style.margin = "0";

      newElements.push({ id: `body-${index}`, el: htmlEl, body });
      Matter.World.add(world, body);
    });

    setElements(newElements);
    setIsActive(true);

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    const mouse = Matter.Mouse.create(document.body);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });
    Matter.World.add(world, mouseConstraint);

    const update = () => {
      newElements.forEach(({ el, body }) => {
        const { x, y } = body.position;
        const angle = body.angle;
        el.style.transform = `translate(${x - parseFloat(el.style.width)/2}px, ${y - parseFloat(el.style.height)/2}px) rotate(${angle}rad)`;
        el.style.top = "0";
        el.style.left = "0";
      });
      if (isActive) requestAnimationFrame(update);
    };

    update();
  };

  return (
    <button 
      onClick={toggleGravity}
      className="fixed bottom-10 right-10 z-[10000] bg-primary-container text-on-primary-container px-6 py-3 rounded-full font-space font-bold shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
    >
      <span className="material-symbols-outlined group-hover:rotate-180 transition-transform">
        {isActive ? "refresh" : "auto_awesome"}
      </span>
      {isActive ? "RESET UNIVERSE" : "ANTI-GRAVITY"}
    </button>
  );
}
