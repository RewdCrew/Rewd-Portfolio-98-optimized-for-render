import { useState, useEffect, useCallback } from "react";

interface BinaryParticle {
  id: number;
  char: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  opacity: number;
  scale: number;
  rotation: number;
}

interface BinaryCelebrationProps {
  trigger: boolean;
  onComplete?: () => void;
  duration?: number;
  particleCount?: number;
}

export default function BinaryCelebration({ 
  trigger, 
  onComplete,
  duration = 2000,
  particleCount = 30
}: BinaryCelebrationProps) {
  const [particles, setParticles] = useState<BinaryParticle[]>([]);
  const [isActive, setIsActive] = useState(false);

  const generateParticles = useCallback(() => {
    const chars = ['0', '1', '#', '/', '\\', '|', '_', '-'];
    const newParticles: BinaryParticle[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
      const speed = 2 + Math.random() * 4;
      
      newParticles.push({
        id: i,
        char: chars[Math.floor(Math.random() * chars.length)],
        x: 50,
        y: 50,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        opacity: 1,
        scale: 0.5 + Math.random() * 1,
        rotation: Math.random() * 360,
      });
    }
    
    return newParticles;
  }, [particleCount]);

  useEffect(() => {
    if (trigger && !isActive) {
      setIsActive(true);
      setParticles(generateParticles());

      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;

        if (progress >= 1) {
          setIsActive(false);
          setParticles([]);
          onComplete?.();
          return;
        }

        setParticles(prev => prev.map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.15,
          opacity: 1 - progress,
          rotation: p.rotation + p.vx * 2,
        })));

        requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
    }
  }, [trigger, isActive, duration, generateParticles, onComplete]);

  if (!isActive || particles.length === 0) return null;

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map(particle => (
        <span
          key={particle.id}
          className="absolute font-mono font-bold text-rewd-red"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            opacity: particle.opacity,
            transform: `translate(-50%, -50%) scale(${particle.scale}) rotate(${particle.rotation}deg)`,
            fontSize: `${1 + particle.scale}rem`,
            textShadow: '0 0 10px rgba(255,0,0,0.8), 0 0 20px rgba(255,0,0,0.4)',
          }}
        >
          {particle.char}
        </span>
      ))}
    </div>
  );
}
