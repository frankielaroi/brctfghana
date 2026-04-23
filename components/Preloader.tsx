'use client';

import { useEffect, useState, useRef } from 'react';

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [displayText, setDisplayText] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetText = 'HACK-CODE PRESENTS: BRCTF';

  useEffect(() => {
    // Draw matrix on canvas
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function initMatrix() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    initMatrix();
    window.addEventListener('resize', initMatrix);

    let cols = Math.floor(canvas.width / 20);
    let drops = Array(cols).fill(1);

    function drawMatrix() {
      if (!ctx || !canvas) return;
      ctx.fillStyle = 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ff41';
      ctx.font = '14px Share Tech Mono, monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = Math.random() > 0.5 ? '1' : '0';
        ctx.fillText(text, i * 20, drops[i] * 20);
        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(drawMatrix, 60);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', initMatrix);
    };
  }, []);

  useEffect(() => {
    // Prevent scroll and interaction while loading
    document.body.style.overflow = 'hidden';
    document.body.style.pointerEvents = 'none';

    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.pointerEvents = 'auto';
    };
  }, []);

  useEffect(() => {
    // Simulate typing effect
    let index = 0;
    const interval = setInterval(() => {
      if (index < targetText.length) {
        setDisplayText(targetText.slice(0, index + 1));
        index++;
      }
    }, 50);

    // Remove preloader after 3.5 seconds (longer for longer text)
    const timeout = setTimeout(() => {
      document.body.style.overflow = 'unset';
      document.body.style.pointerEvents = 'auto';
      setIsLoading(false);
    }, 3500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className="preloader">
      <canvas ref={canvasRef} id="preloader-canvas" className="preloader-canvas"></canvas>
      <div className="preloader-content">
        <div className="hack-text">
          <span className="hack-typing">{displayText}</span>
          <span className="hack-cursor">_</span>
        </div>
        <div className="hack-lines">
          <div className="line" style={{ animationDelay: '0s' }}></div>
          <div className="line" style={{ animationDelay: '0.2s' }}></div>
          <div className="line" style={{ animationDelay: '0.4s' }}></div>
        </div>
        <p className="preloader-text">Initializing System...</p>
      </div>
    </div>
  );
}
