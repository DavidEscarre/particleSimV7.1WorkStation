import { useEffect, useRef } from 'react';
import { Particle, ReactionLog, SimulationState } from '../types/simulation';

interface SimulationCanvasProps {
  particles: Particle[];
  setParticles: (particles: Particle[]) => void;
  simulationState: SimulationState;
  speed: number;
  showVelocity: boolean;
  showEnergy: boolean;
  showBonds: boolean;
  selectedParticle: string | null;
  onSelectParticle: (id: string | null) => void;
  setReactionLog: (log: ReactionLog[]) => void;
  time: number;
  setTime: (time: number) => void;
}

export function SimulationCanvas({
  particles,
  setParticles,
  simulationState,
  speed,
  showVelocity,
  showEnergy,
  showBonds,
  selectedParticle,
  onSelectParticle,
  setReactionLog,
  time,
  setTime
}: SimulationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  const getAtomColor = (atomicNumber: number): string => {
    const colors: { [key: number]: string } = {
      1: '#FFFFFF',  // H - white
      6: '#808080',  // C - gray
      7: '#3050F8',  // N - blue
      8: '#FF0D0D',  // O - red
      9: '#90E050',  // F - green
      11: '#AB5CF2', // Na - purple
      17: '#1FF01F', // Cl - green
    };
    return colors[atomicNumber] || '#FFA500';
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastTime = performance.now();
    const dt = 0.1; // femtoseconds per frame

    const simulate = (currentTime: number) => {
      const elapsed = currentTime - lastTime;
      
      if (simulationState === 'running' || simulationState === 'stepping') {
        // Update physics
        const newParticles = particles.map(p => {
          // Simple velocity verlet integration
          const newVel = {
            x: p.velocity.x + p.acceleration.x * dt * speed,
            y: p.velocity.y + p.acceleration.y * dt * speed
          };
          
          const newPos = {
            x: p.position.x + newVel.x * dt * speed,
            y: p.position.y + newVel.y * dt * speed
          };

          // Bounce off walls
          const rect = canvas.getBoundingClientRect();
          if (newPos.x < p.radius || newPos.x > rect.width - p.radius) {
            newVel.x *= -0.9;
            newPos.x = Math.max(p.radius, Math.min(rect.width - p.radius, newPos.x));
          }
          if (newPos.y < p.radius || newPos.y > rect.height - p.radius) {
            newVel.y *= -0.9;
            newPos.y = Math.max(p.radius, Math.min(rect.height - p.radius, newPos.y));
          }

          return {
            ...p,
            position: newPos,
            velocity: newVel
          };
        });

        setParticles(newParticles);
        setTime(time + dt * speed);

        if (simulationState === 'stepping') {
          // Only step once
          return;
        }
      }

      // Render
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Draw grid
      ctx.strokeStyle = '#1a1a1a';
      ctx.lineWidth = 1;
      const gridSize = 50;
      for (let x = 0; x < rect.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, rect.height);
        ctx.stroke();
      }
      for (let y = 0; y < rect.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(rect.width, y);
        ctx.stroke();
      }

      // Draw bonds first
      if (showBonds) {
        particles.forEach(p1 => {
          p1.bonds.forEach(bond => {
            const p2 = particles.find(p => p.id === bond.particleId);
            if (!p2) return;

            ctx.beginPath();
            ctx.moveTo(p1.position.x, p1.position.y);
            ctx.lineTo(p2.position.x, p2.position.y);
            
            if (bond.type === 'covalent') {
              ctx.strokeStyle = '#FFFFFF';
              ctx.lineWidth = bond.order * 2;
            } else {
              ctx.strokeStyle = '#FFD700';
              ctx.lineWidth = 2;
              ctx.setLineDash([5, 5]);
            }
            
            ctx.stroke();
            ctx.setLineDash([]);
          });
        });
      }

      // Draw particles
      particles.forEach(p => {
        const isSelected = p.id === selectedParticle;
        
        // Draw energy halo if enabled
        if (showEnergy) {
          const kineticEnergy = 0.5 * p.mass * (p.velocity.x ** 2 + p.velocity.y ** 2);
          const energyScale = Math.min(kineticEnergy / 100, 1);
          
          const gradient = ctx.createRadialGradient(
            p.position.x, p.position.y, p.radius,
            p.position.x, p.position.y, p.radius + 20
          );
          gradient.addColorStop(0, `rgba(255, 100, 0, ${energyScale * 0.3})`);
          gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
          
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.position.x, p.position.y, p.radius + 20, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw particle
        ctx.fillStyle = getAtomColor(p.atomicNumber);
        ctx.beginPath();
        ctx.arc(p.position.x, p.position.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Draw selection ring
        if (isSelected) {
          ctx.strokeStyle = '#00BFFF';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(p.position.x, p.position.y, p.radius + 5, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Draw charge indicator
        if (p.charge !== 0) {
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '12px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const chargeText = p.charge > 0 ? `+${p.charge}` : `${p.charge}`;
          ctx.fillText(chargeText, p.position.x, p.position.y - p.radius - 12);
        }

        // Draw atomic number
        ctx.fillStyle = '#000000';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.atomicNumber.toString(), p.position.x, p.position.y);

        // Draw velocity vector
        if (showVelocity) {
          const velMag = Math.sqrt(p.velocity.x ** 2 + p.velocity.y ** 2);
          if (velMag > 0.1) {
            const scale = 5;
            ctx.strokeStyle = '#00FF00';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(p.position.x, p.position.y);
            ctx.lineTo(
              p.position.x + p.velocity.x * scale,
              p.position.y + p.velocity.y * scale
            );
            ctx.stroke();

            // Arrow head
            const angle = Math.atan2(p.velocity.y, p.velocity.x);
            const headLen = 8;
            ctx.beginPath();
            ctx.moveTo(
              p.position.x + p.velocity.x * scale,
              p.position.y + p.velocity.y * scale
            );
            ctx.lineTo(
              p.position.x + p.velocity.x * scale - headLen * Math.cos(angle - Math.PI / 6),
              p.position.y + p.velocity.y * scale - headLen * Math.sin(angle - Math.PI / 6)
            );
            ctx.lineTo(
              p.position.x + p.velocity.x * scale - headLen * Math.cos(angle + Math.PI / 6),
              p.position.y + p.velocity.y * scale - headLen * Math.sin(angle + Math.PI / 6)
            );
            ctx.lineTo(
              p.position.x + p.velocity.x * scale,
              p.position.y + p.velocity.y * scale
            );
            ctx.fill();
          }
        }

        // Draw orientation vector
        ctx.strokeStyle = '#FF00FF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.position.x, p.position.y);
        ctx.lineTo(
          p.position.x + p.orientation.x * p.radius * 1.5,
          p.position.y + p.orientation.y * p.radius * 1.5
        );
        ctx.stroke();
      });

      lastTime = currentTime;
      animationRef.current = requestAnimationFrame(simulate);
    };

    animationRef.current = requestAnimationFrame(simulate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particles, simulationState, speed, showVelocity, showEnergy, showBonds, selectedParticle, time]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Find clicked particle
    const clicked = particles.find(p => {
      const dx = p.position.x - x;
      const dy = p.position.y - y;
      return Math.sqrt(dx * dx + dy * dy) < p.radius;
    });

    onSelectParticle(clicked ? clicked.id : null);
  };

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full cursor-crosshair"
      onClick={handleCanvasClick}
    />
  );
}
