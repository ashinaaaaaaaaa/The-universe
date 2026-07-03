import React, { useEffect, useRef } from 'react';

interface BackgroundStarsProps {
  activeTab: string;
}

interface Star {
  x: number;
  y: number;
  z: number;
  ox: number; // old x for trail drawing
  oy: number; // old y for trail drawing
  color: string;
}

export default function BackgroundStars({ activeTab }: BackgroundStarsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeTabRef = useRef<string>(activeTab);
  const speedRef = useRef<number>(1); // Current travel speed
  const maxSpeedRef = useRef<number>(25); // Speed during section shifts

  // Keep track of activeTab in ref to check for transitions
  useEffect(() => {
    if (activeTabRef.current !== activeTab) {
      activeTabRef.current = activeTab;
      // Trigger a speed burst!
      speedRef.current = maxSpeedRef.current;
    }
  }, [activeTab]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    // Initialize 3D space stars
    const maxStars = 150;
    const stars: Star[] = [];
    const colors = ['#ffffff', '#bae6fd', '#e0f2fe', '#f3e8ff', '#fce7f3'];

    const createStar = (index: number): Star => {
      return {
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z: Math.random() * 1000 + 10,
        ox: 0,
        oy: 0,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    };

    for (let i = 0; i < maxStars; i++) {
      stars.push(createStar(i));
    }

    const render = () => {
      // Clear with very slight transparency to leave minor frame trails
      ctx.fillStyle = 'rgba(2, 6, 23, 0.28)';
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Gradually decay warp speed back to baseline flow speed
      if (speedRef.current > 0.8) {
        speedRef.current -= 0.65; // speed decay rate
        if (speedRef.current < 0.8) speedRef.current = 0.8;
      }

      const speed = speedRef.current;

      stars.forEach((star, index) => {
        // Record old projected coordinates for trail drawing
        const kPrev = 180 / star.z;
        const pxOld = star.x * kPrev + centerX;
        const pyOld = star.y * kPrev + centerY;

        // Move star closer in Z space
        star.z -= speed * 1.8;

        // Reset if star moves past screen viewport
        if (star.z <= 0) {
          Object.assign(star, createStar(index));
          star.z = 1000; // Reset at far distance
          return;
        }

        // Project new coordinates
        const k = 180 / star.z;
        const pxNew = star.x * k + centerX;
        const pyNew = star.y * k + centerY;

        // Check if projected coordinates are inside bounds
        if (pxNew < 0 || pxNew > width || pyNew < 0 || pyNew > height) {
          return;
        }

        // Draw star trail line (longer when speed is higher!)
        const alpha = Math.min(1, 1 - star.z / 1000);
        ctx.strokeStyle = star.color;
        ctx.lineWidth = Math.max(0.6, (1 - star.z / 1000) * 1.6);
        ctx.globalAlpha = alpha;

        ctx.beginPath();
        // At baseline speed, draw tiny circles. At warp speeds, draw beautiful trails!
        if (speed > 1.5) {
          ctx.moveTo(pxOld, pyOld);
          ctx.lineTo(pxNew, pyNew);
        } else {
          ctx.arc(pxNew, pyNew, Math.max(0.4, (1 - star.z / 1000) * 1.2), 0, Math.PI * 2);
        }
        ctx.stroke();
      });

      // Reset globalAlpha
      ctx.globalAlpha = 1.0;

      // Draw beautiful ambient subtle purple/cyan gas clouds at the center
      const gradient = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, Math.max(width, height) / 1.8);
      gradient.addColorStop(0, 'rgba(8, 47, 73, 0.08)'); // dark sky cyan
      gradient.addColorStop(0.5, 'rgba(88, 28, 135, 0.03)'); // dark purple
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0" 
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
