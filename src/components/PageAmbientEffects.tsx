import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isAccent: boolean;
}

export function PageAmbientEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const glowX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.4 });
  const glowY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.4 });

  const ringX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.25 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.25 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const motionPref = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateCapability = () => {
      setReducedMotion(motionPref.matches);
      setCursorEnabled(finePointer.matches && !motionPref.matches);
    };

    updateCapability();
    finePointer.addEventListener('change', updateCapability);
    motionPref.addEventListener('change', updateCapability);

    return () => {
      finePointer.removeEventListener('change', updateCapability);
      motionPref.removeEventListener('change', updateCapability);
    };
  }, []);

  useEffect(() => {
    if (!cursorEnabled) return;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      pointerRef.current = { x: event.clientX, y: event.clientY, active: true };
      setCursorVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="tab"], input, select, textarea');
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleMouseLeave = () => {
      pointerRef.current.active = false;
      setCursorVisible(false);
      setIsHoveringInteractive(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorEnabled, mouseX, mouseY]);

  // Interactive Full-Page Network Constellation Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const createNodes = (): NetworkNode[] => {
      const count = width < 768 ? 18 : 34;
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        radius: idx % 4 === 0 ? 2.6 : 1.8,
        isAccent: idx % 3 === 0,
      }));
    };

    let nodes = createNodes();

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes();
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const linkDistance = width < 768 ? 130 : 175;
      const pointerLinkDistance = 190;
      const pointer = pointerRef.current;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        if (!reducedMotion) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        // Node-to-node links
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * 0.14;
            ctx.strokeStyle =
              node.isAccent || other.isAccent
                ? `rgba(8, 145, 178, ${alpha})`
                : `rgba(11, 31, 58, ${alpha * 0.8})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        // Subtle pointer-to-node network links on desktop
        if (pointer.active && !reducedMotion) {
          const pdx = node.x - pointer.x;
          const pdy = node.y - pointer.y;
          const pDist = Math.hypot(pdx, pdy);

          if (pDist < pointerLinkDistance) {
            const pAlpha = (1 - pDist / pointerLinkDistance) * 0.26;
            ctx.strokeStyle = `rgba(8, 145, 178, ${pAlpha})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        // Draw node point
        ctx.fillStyle = node.isAccent
          ? 'rgba(8, 145, 178, 0.34)'
          : 'rgba(11, 31, 58, 0.22)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [reducedMotion]);

  return (
    <>
      {/* Entire Page Animated Network & Atmospheric Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
      >
        {/* Subtle Architectural Coordinate Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #0B1F3A 1px, transparent 1px), linear-gradient(to bottom, #0B1F3A 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        {/* Interactive Network Constellation Mesh Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Slowly Drifting Soft Cyan Glow */}
        <motion.div
          className="absolute -top-32 -right-32 h-[560px] w-[560px] rounded-full opacity-70 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(8, 145, 178, 0.16) 0%, rgba(56, 189, 248, 0.06) 50%, transparent 72%)',
          }}
          animate={{
            x: [0, -55, 25, 0],
            y: [0, 40, -25, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Slowly Drifting Deep Navy Glow */}
        <motion.div
          className="absolute -bottom-40 -left-32 h-[580px] w-[580px] rounded-full opacity-65 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(11, 31, 58, 0.11) 0%, rgba(8, 145, 178, 0.05) 55%, transparent 75%)',
          }}
          animate={{
            x: [0, 55, -20, 0],
            y: [0, -40, 28, 0],
            scale: [1, 0.94, 1.07, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Center Subtle Cyan Ambient Pulse */}
        <motion.div
          className="absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)',
          }}
          animate={{
            scale: [0.92, 1.12, 0.92],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Full-Viewport Animated Network Packet Paths */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.26]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <motion.path
            d="M-40 160 L320 160 L440 280 L980 280 L1120 140 L1480 140"
            stroke="#0891B2"
            strokeWidth="1.2"
            strokeOpacity="0.38"
            strokeDasharray="8 12"
            animate={{ strokeDashoffset: [0, -80] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M-40 460 L220 460 L360 360 L1080 360 L1210 460 L1480 460"
            stroke="#0284C7"
            strokeWidth="1.1"
            strokeOpacity="0.24"
            strokeDasharray="5 12"
            animate={{ strokeDashoffset: [0, 85] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M-40 680 L280 680 L410 550 L890 550 L1040 700 L1480 700"
            stroke="#0B1F3A"
            strokeWidth="1.2"
            strokeOpacity="0.24"
            strokeDasharray="6 14"
            animate={{ strokeDashoffset: [0, 80] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          />
          <motion.circle
            r="3"
            fill="#0891B2"
            animate={{
              cx: [80, 320, 440, 980, 1120, 1380],
              cy: [160, 160, 280, 280, 140, 140],
              opacity: [0, 0.8, 0.8, 0.8, 0.8, 0],
            }}
            transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
          />
          <motion.circle
            r="2.8"
            fill="#0284C7"
            animate={{
              cx: [1380, 1040, 890, 410, 280, 60],
              cy: [700, 700, 550, 550, 680, 680],
              opacity: [0, 0.75, 0.75, 0.75, 0.75, 0],
            }}
            transition={{ duration: 13, repeat: Infinity, ease: 'linear', delay: 2 }}
          />
          <motion.circle
            r="2.6"
            fill="#22D3EE"
            animate={{
              cx: [40, 220, 360, 1080, 1210, 1420],
              cy: [460, 460, 360, 360, 460, 460],
              opacity: [0, 0.7, 0.7, 0.7, 0.7, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear', delay: 4 }}
          />
        </svg>
      </div>

      {/* Interactive Pointer-Follow Cursor Aura & Precision Reticle (Desktop Fine Pointer Only) */}
      {cursorEnabled && (
        <>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-30 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              x: glowX,
              y: glowY,
              opacity: cursorVisible ? 1 : 0,
              background:
                'radial-gradient(circle, rgba(8, 145, 178, 0.09) 0%, rgba(11, 31, 58, 0.025) 45%, transparent 72%)',
            }}
          />

          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-150"
            style={{
              x: ringX,
              y: ringY,
              width: 28,
              height: 28,
              opacity: cursorVisible ? 1 : 0,
              borderColor: isHoveringInteractive
                ? 'rgba(8, 145, 178, 0.75)'
                : 'rgba(11, 31, 58, 0.28)',
              backgroundColor: isHoveringInteractive
                ? 'rgba(8, 145, 178, 0.08)'
                : 'transparent',
            }}
            animate={{
              scale: isHoveringInteractive ? 1.45 : 1,
            }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          />

          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-50 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0891B2]"
            style={{
              x: mouseX,
              y: mouseY,
              opacity: cursorVisible ? 0.85 : 0,
            }}
          />
        </>
      )}
    </>
  );
}
