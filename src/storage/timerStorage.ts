import AsyncStorage from '@react-native-async-storage/async-storage';
import { Timer } from '../types';

const STORAGE_KEY = '@meditation_timers';

export async function loadTimers(): Promise<Timer[]> {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
}

export async function saveTimers(timers: Timer[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(timers));
}
