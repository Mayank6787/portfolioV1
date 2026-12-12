import { useEffect, useRef } from 'react';

/**
 * Replicates jeanrottner.com's <canvas id="noise" class="noise"> CRT/static grain.
 * Pre-renders 10 pixel-noise frames and loops them at ~24fps for low CPU usage.
 */
export default function NoiseCanvas({ opacity = 0.08 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let noiseFrames = [];
    let frameIndex = 0;
    let animationId = null;
    let lastTick = 0;
    let resizeTimer = null;

    const createNoiseFrame = (w, h) => {
      const idata = ctx.createImageData(w, h);
      const buffer32 = new Uint32Array(idata.data.buffer);
      const len = buffer32.length;

      for (let i = 0; i < len; i++) {
        const rand = Math.random();
        if (rand < 0.25) {
          buffer32[i] = 0xff000000; // black pixel (ABGR)
        } else if (rand > 0.75) {
          buffer32[i] = 0xffffffff; // white pixel (ABGR)
        }
      }
      return idata;
    };

    const setup = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;

      noiseFrames = [];
      const frameCount = prefersReducedMotion ? 1 : 10;
      for (let i = 0; i < frameCount; i++) {
        noiseFrames.push(createNoiseFrame(w, h));
      }

      if (noiseFrames[0]) {
        ctx.putImageData(noiseFrames[0], 0, 0);
      }
    };

    const loop = (timestamp) => {
      animationId = window.requestAnimationFrame(loop);

      // ~24fps CRT static refresh (every ~42ms)
      if (timestamp - lastTick < 42) return;
      lastTick = timestamp;

      frameIndex = (frameIndex + 1) % noiseFrames.length;
      if (noiseFrames[frameIndex]) {
        ctx.putImageData(noiseFrames[frameIndex], 0, 0);
      }
    };

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(setup, 150);
    };

    setup();
    if (!prefersReducedMotion) {
      animationId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      id="noise"
      ref={canvasRef}
      aria-hidden="true"
      className="noise"
      style={{ opacity }}
    />
  );
}