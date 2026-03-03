import { useState, useRef, useCallback, useEffect } from 'react';

export function useCountdown(durationSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    startTimeRef.current = Date.now();
    setIsRunning(true);
    setIsFinished(false);
    intervalRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const remaining = Math.max(0, durationSeconds - elapsed);
      setSecondsLeft(remaining);
      if (remaining === 0) {
        clearTimer();
        setIsRunning(false);
        setIsFinished(true);
      }
    }, 200);
  }, [durationSeconds, clearTimer]);

  const cancel = useCallback(() => {
    clearTimer();
    setIsRunning(false);
    setIsFinished(false);
    setSecondsLeft(durationSeconds);
  }, [durationSeconds, clearTimer]);

  const reset = useCallback(() => {
    setSecondsLeft(durationSeconds);
    setIsFinished(false);
  }, [durationSeconds]);

  useEffect(() => {
    if (!isRunning && !isFinished) {
      setSecondsLeft(durationSeconds);
    }
  }, [durationSeconds]);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  return { secondsLeft, isRunning, isFinished, start, cancel, reset };
}
