"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Matter from "matter-js";

interface PhysicsWrapperProps {
  children: React.ReactNode;
  enabled?: boolean;
}

export default function PhysicsWrapper({ children, enabled = false }: PhysicsWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const renderRef = useRef<Matter.Render | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const compositeRef = useRef<Matter.Composite | null>(null);
  const [bodiesMap, setBodiesMap] = useState<Map<HTMLElement, Matter.Body>>(new Map());

  const initPhysics = useCallback(() => {
    if (!containerRef.current) return;

    const engine = Matter.Engine.create();
    const world = engine.world;
    engineRef.current = engine;

    // Create boundaries
    const width = containerRef.current.offsetWidth;
    const height = containerRef.current.offsetHeight;

    const ground = Matter.Bodies.rectangle(width / 2, height + 50, width, 100, { isStatic: true });
    const leftWall = Matter.Bodies.rectangle(-50, height / 2, 100, height, { isStatic: true });
    const rightWall = Matter.Bodies.rectangle(width + 50, height / 2, 100, height, { isStatic: true });
    const ceiling = Matter.Bodies.rectangle(width / 2, -50, width, 100, { isStatic: true });

    Matter.World.add(world, [ground, leftWall, rightWall, ceiling]);

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);
    runnerRef.current = runner;

    // Handle mouse interaction
    const mouse = Matter.Mouse.create(containerRef.current);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });

    Matter.World.add(world, mouseConstraint);

    // Sync loop
    const sync = () => {
      if (!enabled) return;
      
      const newMap = new Map(bodiesMap);
      newMap.forEach((body, el) => {
        const { x, y } = body.position;
        const angle = body.angle;
        el.style.transform = `translate(${x - body.render.bounds.min.x - (body.bounds.max.x - body.bounds.min.x)/2}px, ${y - body.render.bounds.min.y - (body.bounds.max.y - body.bounds.min.y)/2}px) rotate(${angle}rad)`;
        el.style.position = "fixed";
        el.style.top = "0";
        el.style.left = "0";
      });

      requestAnimationFrame(sync);
    };

    if (enabled) sync();

    return () => {
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
      if (renderRef.current) Matter.Render.stop(renderRef.current);
    };
  }, [enabled, bodiesMap]);

  useEffect(() => {
    if (enabled) {
      initPhysics();
    }
  }, [enabled, initPhysics]);

  const explode = () => {
    if (!engineRef.current) return;
    
    const bodies = Matter.Composite.allBodies(engineRef.current.world);
    bodies.forEach(body => {
      if (!body.isStatic) {
        Matter.Body.applyForce(body, body.position, {
          x: (Math.random() - 0.5) * 0.1,
          y: (Math.random() - 0.5) * 0.1
        });
      }
    });
  };

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden" onClick={explode}>
      {children}
    </div>
  );
}
