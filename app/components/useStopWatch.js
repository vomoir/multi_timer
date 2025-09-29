import { useState, useEffect, useRef } from 'react';

export default function useStopwatch(isRunning) {
  const [elapsed, setElapsed] = useState(0);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;

    startTimeRef.current = Date.now() - elapsed;
    const interval = setInterval(() => {
      setElapsed(Date.now() - startTimeRef.current);
    }, 100);

    return () => clearInterval(interval);
  }, [isRunning]);

  return (elapsed / 1000).toFixed(1); // seconds with 1 decimal
}