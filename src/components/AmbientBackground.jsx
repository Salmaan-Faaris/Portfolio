import { useEffect, useRef } from 'react';
import startAurora from '../lib/auroraRenderer';

export default function AmbientBackground() {
  const canvasRef = useRef(null);
  useEffect(() => startAurora(canvasRef.current), []);
  return <div className="ambient-scene" data-motion="playing" aria-hidden="true">
    <div className="ambient-fallback" />
    <canvas ref={canvasRef} className="ambient-canvas" data-motion="playing" />
  </div>;
}
