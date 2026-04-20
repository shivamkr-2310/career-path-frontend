'use client';
import { useEffect, useRef } from 'react';

/**
 * 3D Flowing Digital Wall (Vertical Terrain)
 * Fills the full hero background with a vertical flowing data grid.
 */
export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H, raf;
    let time = 0;

    // Fetch theme colors dynamically
    const getCSSColor = (varName) => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
      if (raw.startsWith('#')) {
        const h = raw.replace('#', '');
        return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
      }
      return { r: 99, g: 102, b: 241 }; // fallback to primary indigo
    };

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = canvas.offsetHeight;
    };

    // Grid settings
    const scale = 55;         // Size of each grid square
    const speed = 0.015;      // Speed of vertical flow

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      time += speed;

      const { r, g, b } = getCSSColor('--primary');
      const { r: ar, g: ag, b: ab } = getCSSColor('--accent');
      
      // Calculate how many columns and rows we need to cover the screen
      // Add extra padding so the wavy edges don't show
      const cols = Math.ceil(W / scale) + 8; 
      const rows = Math.ceil(H / scale) + 8; 
      
      const fov = 450;
      
      const project = (x, y, z) => {
        // Perspective projection for a wall facing the camera
        const scaleProjected = fov / (fov + z);
        
        // Center the grid on the screen
        const xProjected = (x * scale - (cols * scale) / 2) * scaleProjected + W / 2;
        const yProjected = (y * scale - (rows * scale) / 2) * scaleProjected + H / 2;
        
        return { px: xProjected, py: yProjected };
      };

      // Generate Z depths (bulging towards and away from camera)
      const terrain = [];
      for (let y = 0; y < rows; y++) {
        terrain[y] = [];
        for (let x = 0; x < cols; x++) {
          const realY = y - time * 7; // Moving upwards so the waves flow down
          const realX = x + Math.sin(time * 0.5) * 2; // Slight horizontal breathing
          
          // Combine multiple sine waves for organic vertical flowing ripples
          const depth = Math.sin(realX * 0.2 + realY * 0.15) * 60 
                      + Math.cos(realX * 0.1 - realY * 0.1) * 45
                      + Math.sin(realX * 0.05 + realY * 0.2) * 35;
          terrain[y][x] = depth;
        }
      }

      // Draw the wireframe grid
      for (let y = 0; y < rows - 1; y++) {
        for (let x = 0; x < cols - 1; x++) {
          const z1 = terrain[y][x];
          const z2 = terrain[y+1][x];
          const z3 = terrain[y][x+1];
          
          const p1 = project(x, y, z1);
          const p2 = project(x, y + 1, z2);
          const p3 = project(x + 1, y, z3);

          // Color mix: blend primary and accent colors based on depth
          // z1 ranges roughly from -140 (closest) to +140 (furthest)
          // Normalize to 0-1
          const depthRatio = Math.max(0, Math.min(1, (z1 + 140) / 280)); 
          
          const mixR = r * (1 - depthRatio) + ar * depthRatio;
          const mixG = g * (1 - depthRatio) + ag * depthRatio;
          const mixB = b * (1 - depthRatio) + ab * depthRatio;

          // Points bulging closer to the camera (-z) get higher opacity and thicker lines
          const alpha = 0.1 + (1 - depthRatio) * 0.6; 
          ctx.strokeStyle = `rgba(${mixR}, ${mixG}, ${mixB}, ${alpha})`;
          ctx.lineWidth = 0.5 + (1 - depthRatio) * 2.5; 
          
          ctx.beginPath();
          // Draw vertical line
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          // Draw horizontal line
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p3.px, p3.py);
          ctx.stroke();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.85,
        // Soft radial fade so it blends beautifully into the edges of the screen
        maskImage: 'radial-gradient(ellipse 90% 90% at 50% 50%, black 40%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 90% 90% at 50% 50%, black 40%, transparent 100%)',
      }}
    />
  );
}
