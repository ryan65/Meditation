import { useState, useEffect, useCallback } from 'react';
import { Timer } from '../types';
import { loadTimers, saveTimers } from '../storage/timerStorage';

export function useTimers() {
  const [timers, setTimers] = useState<Timer[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    const data = await loadTimers();
    setTimers(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const addTimer = useCallback(async (timer: Omit<Timer, 'id'>) => {
    const id = Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
    const newTimer: Timer = { ...timer, id };
    const updated = [...timers, newTimer];
    setTimers(updated);
    await saveTimers(updated);
    return newTimer;
  }, [timers]);

  const updateTimer = useCallback(async (id: string, partial: Partial<Omit<Timer, 'id'>>) => {
    const updated = timers.map(t => t.id === id ? { ...t, ...partial } : t);
    setTimers(updated);
    await saveTimers(updated);
  }, [timers]);

  const deleteTimer = useCallback(async (id: string) => {
    const updated = timers.filter(t => t.id !== id);
    setTimers(updated);
    await saveTimers(updated);
  }, [timers]);

  const getTimerById = useCallback((id: string) => {
    return timers.find(t => t.id === id);
  }, [timers]);

  return { timers, loading, reload, addTimer, updateTimer, deleteTimer, getTimerById };
}
