import React, { useEffect, useRef } from 'react';
import coverSpaceKid from '../assets/images/cover_space_kid.jpg';

interface Star {
  x: number;
  y: number;
  size: number;
  baseOpacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  isStatic: boolean;
  vx: number;
  vy: number;
  hasGlow: boolean;
}

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let stars: Star[] = [];
    const starCount = 250; // Between 200 and 300 as requested

    const initBackdrop = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // Setup Canvas resolution for high DPI screens
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 2 + 1, // 1px to 3px
          baseOpacity: Math.random() * 0.4 + 0.6, // 0.6 to 1.0
          twinkleSpeed: Math.random() * 0.008 + 0.002, // slow, gentle twinkle
          twinklePhase: Math.random() * Math.PI * 2,
          isStatic: Math.random() > 0.6, // ~60% static, 40% twinkle
          vx: (Math.random() - 0.5) * 0.006, // almost imperceptible movement
          vy: (Math.random() - 0.5) * 0.006,
          hasGlow: Math.random() > 0.8, // ~20% with subtle glow
        });
      }
    };

    initBackdrop();

    const handleResize = () => {
      initBackdrop();
    };

    window.addEventListener('resize', handleResize);

    let time = 0;
    const animate = () => {
      time += 1;
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, width, height);

      // Draw Stars
      ctx.fillStyle = '#FFE066';
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Update positions (drifting movement)
        s.x += s.vx;
        s.y += s.vy;

        // Wrap boundaries
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        // Twinkle logic with fluid parpadeo
        const twinkle = Math.sin(time * s.twinkleSpeed + s.twinklePhase);
        let opacity = s.baseOpacity + twinkle * 0.1;
        // Keep strictly inside user boundaries (0.6 to 1.0)
        opacity = Math.max(0.6, Math.min(1.0, opacity));

        ctx.globalAlpha = opacity;

        if (s.hasGlow) {
          ctx.save();
          ctx.shadowBlur = 3;
          ctx.shadowColor = '#FFE066';
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Reset global opacity
      ctx.globalAlpha = 1.0;

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="StarField fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[#061B3A]">
      {/* Space gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030d1d] via-[#061b3a] to-[#041026]" />
      
      {/* Nebulae glows */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#0E4EA8] opacity-15 blur-[120px] mix-blend-screen animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#FF7A00] opacity-10 blur-[150px] mix-blend-screen animate-pulse-slow" />
      <div className="absolute top-2/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[#0E4EA8] opacity-10 blur-[130px]" />

      {/* Background Cover Watermark */}
      <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-full max-w-4xl opacity-[0.14] mix-blend-lighten flex justify-center pointer-events-none">
        <img 
          src={coverSpaceKid} 
          alt="Space Kid Watermark Background" 
          className="w-4/5 md:w-3/5 h-auto object-contain animate-pulse-slow"
          style={{ animationDuration: '8s' }}
        />
      </div>

      {/* Elegant Canvas Starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(174, 198, 255, 0.2) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(174, 198, 255, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  );
}
