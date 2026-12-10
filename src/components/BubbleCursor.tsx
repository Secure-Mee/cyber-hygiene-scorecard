import React, { useEffect, useRef } from 'react';

interface Bubble {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
}

export const BubbleCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const bubbles: Bubble[] = [];
    const colors = [
      'rgba(254, 211, 167, 0.80)',
      'rgba(217, 143, 87, 0.60)',
      'rgba(255, 238, 214, 0.90)',
      'rgba(161, 213, 252, 0.60)',
      'rgba(255, 255, 255, 0.90)',
    ];

    let lastX = 0;
    let lastY = 0;
    let distCounter = 0;

    const addBubble = (x: number, y: number, isBurst = false) => {
      const count = isBurst ? 8 : 1;
      for (let i = 0; i < count; i++) {
        const size = isBurst ? Math.random() * 8 + 4 : Math.random() * 10 + 6;
        const angle = Math.random() * Math.PI * 2;
        const speed = isBurst ? Math.random() * 3 + 1 : Math.random() * 1.2 + 0.3;
        const maxLife = isBurst ? Math.random() * 30 + 20 : Math.random() * 45 + 30;

        bubbles.push({
          x,
          y,
          size,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (isBurst ? 0.5 : 1.2),
          alpha: 1,
          life: 0,
          maxLife,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      distCounter += dist;
      if (distCounter > 12) {
        addBubble(e.clientX, e.clientY);
        distCounter = 0;
      }

      lastX = e.clientX;
      lastY = e.clientY;
    };

    const handleClick = (e: MouseEvent) => {
      addBubble(e.clientX, e.clientY, true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.life += 1;
        b.alpha = 1 - b.life / b.maxLife;

        if (b.life >= b.maxLife) {
          bubbles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, b.alpha);

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();

        ctx.lineWidth = 1.2;
        ctx.strokeStyle = 'rgba(102, 128, 65, 0.4)';
        ctx.stroke();

        // kilau di kiri atas
        ctx.beginPath();
        ctx.arc(
          b.x - b.size * 0.35,
          b.y - b.size * 0.35,
          b.size * 0.28,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
      style={{ pointerEvents: 'none' }}
    />
  );
};
