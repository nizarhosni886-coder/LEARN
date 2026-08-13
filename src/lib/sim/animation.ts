import { useEffect, useState, useCallback } from 'react';

/** Animated simulation clock — advances while running, clamps at tMax. */
export function useSimAnimation(tMax: number, speed = 1) {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    let frame: number;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = ((now - last) / 1000) * speed;
      last = now;
      setTime((t) => {
        const next = Math.min(tMax, t + dt);
        if (next >= tMax) setRunning(false);
        return next;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, tMax, speed]);

  const reset = useCallback(() => {
    setRunning(false);
    setTime(0);
  }, []);

  const toggle = useCallback(() => {
    if (!running && time >= tMax) {
      setTime(0);
      setRunning(true);
      return;
    }
    setRunning((r) => !r);
  }, [running, time, tMax]);

  return { time, running, toggle, reset, setTime };
}
