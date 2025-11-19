import { useState, useEffect, useCallback, useRef } from 'react';
import { useCBTStore } from '@/store/cbtStore';

export const useCBTTimer = (onTimeUp) => {
  const { sisaWaktu, updateSisaWaktu } = useCBTStore();
  const [isRunning, setIsRunning] = useState(true);
  const intervalRef = useRef(null);
  const lastUpdateRef = useRef(Date.now());

  useEffect(() => {
    if (!isRunning || sisaWaktu <= 0) return;

    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - lastUpdateRef.current) / 1000);

      if (elapsed >= 1) {
        lastUpdateRef.current = now;
        updateSisaWaktu((prev) => {
          const newTime = prev - elapsed;
          if (newTime <= 0) {
            setIsRunning(false);
            onTimeUp?.();
            return 0;
          }
          return newTime;
        });
      }
    }, 100); // Check setiap 100ms untuk akurasi lebih baik

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, sisaWaktu, updateSisaWaktu, onTimeUp]);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resume = useCallback(() => {
    lastUpdateRef.current = Date.now();
    setIsRunning(true);
  }, []);

  const formatTime = useCallback((seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(
      2,
      '0'
    )}:${String(secs).padStart(2, '0')}`;
  }, []);

  return {
    sisaWaktu,
    formatTime,
    pause,
    resume,
    isRunning,
  };
};