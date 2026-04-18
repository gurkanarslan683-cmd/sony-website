'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Section = ({ 
  children, 
  start, 
  end, 
  align = 'center' 
}: { 
  children: React.ReactNode; 
  start: number; 
  end: number; 
  align?: 'left' | 'right' | 'center' 
}) => {
  const { scrollYProgress } = useScroll();
  
  // Create opacity and y-transform based on the overall scroll
  // Note: These values should be adjusted based on the 500vh container height
  const mid = (start + end) / 2;
  const buffer = Math.min(0.05, (end - start) / 4);
  
  const opacity = useTransform(scrollYProgress, [start, start + buffer, end - buffer, end], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [start, start + buffer, end - buffer, end], [20, 0, 0, -20]);

  const alignmentClasses = {
    left: 'items-start text-left pl-12 md:pl-24',
    right: 'items-end text-right pr-12 md:pr-24',
    center: 'items-center text-center'
  };

  return (
    <motion.div
      style={{ opacity, y }}
      className={`fixed inset-0 flex flex-col justify-center pointer-events-none z-10 ${alignmentClasses[align]}`}
    >
      <div className="max-w-2xl px-6 pointer-events-auto">
        {children}
      </div>
    </motion.div>
  );
};

export const Overlays = () => {
  return (
    <>
      {/* Intro Hero */}
      <Section start={0} end={0.15}>
        <motion.h1 className="text-6xl md:text-8xl font-bold text-gradient mb-6">
          Sony WH-1000XM6
        </motion.h1>
        <motion.p className="text-xl md:text-2xl text-white/90 font-medium">
          Silence, perfected.
        </motion.p>
        <motion.p className="mt-4 text-lg text-white/60">
          Flagship wireless noise cancelling, re‑engineered for a world that never stops.
        </motion.p>
      </Section>

      {/* Engineering Reveal */}
      <Section start={0.2} end={0.45} align="left">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Precision-engineered <br/> for silence.
        </h2>
        <p className="text-lg md:text-xl max-w-lg">
          Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity. Every component is tuned for balance, power, and comfort—hour after hour.
        </p>
      </Section>

      {/* Noise Cancelling */}
      <Section start={0.5} end={0.7} align="right">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Adaptive noise <br/> cancelling, redefined.
        </h2>
        <div className="space-y-4 max-w-lg ml-auto">
          <p className="text-lg md:text-xl">
            • Multi-microphone array listens in every direction.
          </p>
          <p className="text-lg md:text-xl">
            • Real-time noise analysis adjusts to your environment.
          </p>
          <p className="text-lg md:text-xl text-white/90">
            Your music stays pure—planes, trains, and crowds fade away.
          </p>
        </div>
      </Section>

      {/* Sound & Upscaling */}
      <Section start={0.75} end={0.9}>
        <h2 className="text-4xl md:text-6xl font-bold text-gradient mb-6">
          Immersive, lifelike sound.
        </h2>
        <p className="text-lg md:text-xl max-w-xl mx-auto">
          High-performance drivers unlock detail, depth, and texture in every track. AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
        </p>
      </Section>

      {/* Final CTA */}
      <Section start={0.92} end={1}>
        <h2 className="text-5xl md:text-7xl font-bold mb-6">
          Hear everything. <br/> Feel nothing else.
        </h2>
        <p className="text-xl md:text-2xl mb-12 text-white/80">
          WH-1000XM6. Designed for focus, crafted for comfort.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 pointer-events-auto">
          <button className="px-10 py-4 rounded-full button-gradient font-bold text-lg">
            Experience WH-1000XM6
          </button>
          <button className="text-white/60 hover:text-white transition-colors underline underline-offset-8">
            See full specs
          </button>
        </div>
      </Section>
    </>
  );
};
