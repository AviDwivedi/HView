import React, { useEffect, useRef } from 'react';
import { SplineScene } from './SplineScene';
import customSplineScene from '../assets/scene-clean.splinecode?url';

import './Hero.css';

export const Hero: React.FC = () => {
  const splineContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    
    // We listen to scroll inputs (wheel/touch) at the highest level during capture phase.
    // When a user scrolls, we temporarily disable pointer events on the spline container.
    // This allows native page scrolling to resume since the spline canvas no longer hijacks the scroll.
    // Once scrolling pauses, pointer events are restored to allow 3D interactions.
    const handleScroll = () => {
      if (splineContainerRef.current) {
        splineContainerRef.current.style.pointerEvents = 'none';
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          if (splineContainerRef.current) {
            splineContainerRef.current.style.pointerEvents = 'auto';
          }
        }, 150);
      }
    };

    window.addEventListener('wheel', handleScroll, { capture: true, passive: true });
    window.addEventListener('touchmove', handleScroll, { capture: true, passive: true });

    return () => {
      window.removeEventListener('wheel', handleScroll, { capture: true });
      window.removeEventListener('touchmove', handleScroll, { capture: true });
      clearTimeout(timeout);
    };
  }, []);

  return (
    <section className="hero-section flex-center">

      
      {/* Background Soft Glows */}
      <div className="glow-sphere glow-1"></div>
      <div className="glow-sphere glow-2"></div>
      
      {/* 3D Spline Canvas Container */}
      <div ref={splineContainerRef} className="spline-container">
        <SplineScene scene={customSplineScene} />
      </div>
    </section>
  );
};
