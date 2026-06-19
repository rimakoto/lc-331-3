import React, { useEffect, useRef } from 'react';
import { WeatherType } from '../types/weather';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  life: number;
  maxLife: number;
  type: 'raindrop' | 'dust' | 'snowflake';
}

interface WeatherParticlesProps {
  weatherType: WeatherType;
  intensity: number;
  accentColor: string;
}

export const WeatherParticles: React.FC<WeatherParticlesProps> = ({
  weatherType,
  intensity,
  accentColor,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);
  const lightningFlashRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const createParticle = (): Particle => {
      const width = canvas.width;
      const height = canvas.height;

      if (weatherType === 'rainy' || weatherType === 'thunderstorm') {
        return {
          x: Math.random() * width,
          y: Math.random() * -height,
          vx: -1 + Math.random() * 2,
          vy: 12 + Math.random() * 8 + intensity * 0.1,
          size: 2,
          opacity: 0.3 + Math.random() * 0.4,
          life: 1,
          maxLife: 1,
          type: 'raindrop',
        };
      }

      if (weatherType === 'sunny' || weatherType === 'partly-cloudy' || weatherType === 'cloudy') {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.3 - 0.1,
          size: 1 + Math.random() * 2,
          opacity: 0.1 + Math.random() * 0.3,
          life: Math.random() * 100 + 100,
          maxLife: 200,
          type: 'dust',
        };
      }

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        size: 0,
        opacity: 0,
        life: 0,
        maxLife: 0,
        type: 'dust',
      };
    };

    const getParticleCount = () => {
      const baseCount = Math.floor((intensity / 100) * 200);
      if (weatherType === 'rainy' || weatherType === 'thunderstorm') {
        return Math.max(50, baseCount + 50);
      }
      if (weatherType === 'sunny') {
        return Math.max(15, Math.floor(baseCount * 0.4));
      }
      if (weatherType === 'partly-cloudy') {
        return Math.max(10, Math.floor(baseCount * 0.3));
      }
      if (weatherType === 'cloudy') {
        return Math.max(5, Math.floor(baseCount * 0.2));
      }
      return 0;
    };

    const initParticles = () => {
      const count = getParticleCount();
      particlesRef.current = [];
      for (let i = 0; i < count; i++) {
        const p = createParticle();
        if (weatherType === 'rainy' || weatherType === 'thunderstorm') {
          p.y = Math.random() * canvas.height;
        }
        particlesRef.current.push(p);
      }
    };

    initParticles();

    let lastLightningTime = 0;
    const checkLightning = (timestamp: number) => {
      if (weatherType !== 'thunderstorm') return;
      
      const chance = intensity / 50000;
      if (timestamp - lastLightningTime > 2000 && Math.random() < chance) {
        lightningFlashRef.current = 1;
        lastLightningTime = timestamp;
      }
    };

    const animate = (timestamp: number) => {
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      checkLightning(timestamp);

      if (lightningFlashRef.current > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${lightningFlashRef.current * 0.3})`;
        ctx.fillRect(0, 0, width, height);
        lightningFlashRef.current -= 0.05;
      }

      const targetCount = getParticleCount();
      while (particlesRef.current.length < targetCount) {
        particlesRef.current.push(createParticle());
      }
      while (particlesRef.current.length > targetCount) {
        particlesRef.current.pop();
      }

      particlesRef.current.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life--;

        if (p.type === 'raindrop') {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(174, 214, 241, ${p.opacity})`;
          ctx.lineWidth = p.size;
          ctx.lineCap = 'round';
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 0.5, p.y + 15);
          ctx.stroke();

          if (p.y > height) {
            particlesRef.current[index] = createParticle();
          }
        }

        if (p.type === 'dust') {
          ctx.beginPath();
          ctx.fillStyle = accentColor + Math.floor(p.opacity * 255).toString(16).padStart(2, '0');
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          if (p.life <= 0 || p.x < -10 || p.x > width + 10 || p.y < -10 || p.y > height + 10) {
            particlesRef.current[index] = createParticle();
          }
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationRef.current);
    };
  }, [weatherType, intensity, accentColor]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-5"
      style={{ zIndex: 5 }}
    />
  );
};

export default WeatherParticles;
