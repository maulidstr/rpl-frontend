import { useState, useEffect, useCallback } from 'react';
import { useCBTStore } from '@/store/cbtStore';

export const useFullscreen = (onViolation) => {
  const { setFullscreen } = useCBTStore();
  const [isFullscreen, setIsFullscreenState] = useState(false);

  // Enter fullscreen
  const enterFullscreen = useCallback(async () => {
    try {
      const elem = document.documentElement;
      if (elem.requestFullscreen) {
        await elem.requestFullscreen();
      } else if (elem.webkitRequestFullscreen) {
        await elem.webkitRequestFullscreen();
      } else if (elem.msRequestFullscreen) {
        await elem.msRequestFullscreen();
      }
    } catch (error) {
      console.error('Gagal masuk fullscreen:', error);
    }
  }, []);

  // Exit fullscreen
  const exitFullscreen = useCallback(async () => {
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        await document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        await document.msExitFullscreen();
      }
    } catch (error) {
      console.error('Gagal keluar fullscreen:', error);
    }
  }, []);

  // Check fullscreen status
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFullscreen = !!(
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.msFullscreenElement
      );

      setIsFullscreenState(isCurrentlyFullscreen);
      setFullscreen(isCurrentlyFullscreen);

      // Jika keluar dari fullscreen saat CBT aktif
      if (!isCurrentlyFullscreen && onViolation) {
        onViolation();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('msfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('msfullscreenchange', handleFullscreenChange);
    };
  }, [onViolation, setFullscreen]);

  // Prevent context menu & copy
  useEffect(() => {
    const preventContextMenu = (e) => e.preventDefault();
    const preventCopy = (e) => {
      e.preventDefault();
      return false;
    };
    const preventKeys = (e) => {
      // Prevent Ctrl+C, Ctrl+V, Ctrl+X, F12, dll
      if (
        (e.ctrlKey && ['c', 'v', 'x', 'u', 's'].includes(e.key.toLowerCase())) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener('contextmenu', preventContextMenu);
    document.addEventListener('copy', preventCopy);
    document.addEventListener('cut', preventCopy);
    document.addEventListener('keydown', preventKeys);

    return () => {
      document.removeEventListener('contextmenu', preventContextMenu);
      document.removeEventListener('copy', preventCopy);
      document.removeEventListener('cut', preventCopy);
      document.removeEventListener('keydown', preventKeys);
    };
  }, []);

  // Detect tab switch / blur
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && onViolation) {
        onViolation();
      }
    };

    const handleBlur = () => {
      if (onViolation) {
        onViolation();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
    };
  }, [onViolation]);

  return {
    isFullscreen,
    enterFullscreen,
    exitFullscreen,
  };
};