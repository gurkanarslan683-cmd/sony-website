'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, useMotionValue } from 'framer-motion';

const ScrollytellingCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const FRAME_COUNT = 224;

  // Load images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      // Pad frame number: 001, 002, ..., 224
      const frameNum = i.toString().padStart(3, '0');
      img.src = `/frames/ezgif-frame-${frameNum}.png`;
      
      const index = i - 1;
      img.onload = () => {
        loadedImages[index] = img;
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          // Only render once all images are loaded to ensure smoothness
          renderFrame(scrollYProgress.get());
        }
      };
    }
  }, []);

  const renderFrame = (progress: number) => {
    if (!canvasRef.current || images.length < FRAME_COUNT) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Determine frame index (0 to 223)
    const frameIndex = Math.floor(progress * (FRAME_COUNT - 1));
    const img = images[frameIndex];
    if (!img) return;

    // Clear and set background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw image centered and scaled to cover
    ctx.globalAlpha = 1;
    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;
    
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  // Update canvas on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      renderFrame(latest);
    });

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderFrame(scrollYProgress.get());
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [images, scrollYProgress]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#050505]">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 radial-glow pointer-events-none" />
      </div>
    </div>
  );
};

export default ScrollytellingCanvas;
