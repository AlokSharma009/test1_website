import React, { useEffect, useRef } from 'react';

export default function RomanticCanvas({ theme = 'velvet' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Color palettes based on theme
    const themeColors = {
      velvet: ['#ff4b72', '#ff8fa3', '#e6c594', '#ffffff', '#c92a4e'],
      midnight: ['#60a5fa', '#93c5fd', '#cbd5e1', '#ffffff', '#818cf8'],
      sunset: ['#f4a261', '#e76f51', '#e9c46a', '#ffffff', '#fceade']
    };

    const colors = themeColors[theme] || themeColors.velvet;

    // Particle pool
    const particleCount = Math.min(width < 768 ? 25 : 45, 50);
    const particles = [];

    class HeartParticle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 80;
        this.size = Math.random() * 12 + 6;
        this.speedY = Math.random() * 0.7 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.5 + 0.2;
        this.angle = Math.random() * Math.PI * 2;
        this.angleSpeed = (Math.random() - 0.5) * 0.02;
        this.type = Math.random() > 0.4 ? 'heart' : 'sparkle';
      }

      draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;

        if (this.type === 'heart') {
          // Draw mini heart shape
          const s = this.size / 15;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-10 * s, -10 * s, -20 * s, 5 * s, 0, 20 * s);
          ctx.bezierCurveTo(20 * s, 5 * s, 10 * s, -10 * s, 0, 0);
          ctx.fill();
        } else {
          // Draw 4-point sparkle star
          const r = this.size / 2;
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      update() {
        this.y -= this.speedY;
        this.x += Math.sin(this.angle) * 0.4 + this.speedX;
        this.angle += this.angleSpeed;

        if (this.y < -30) {
          this.reset();
        }
      }
    }

    for (let i = 0; i < particleCount; i++) {
      const p = new HeartParticle();
      p.y = Math.random() * height; // initial spread
      particles.push(p);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.75
      }}
    />
  );
}
