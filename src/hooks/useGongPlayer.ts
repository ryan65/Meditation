import { useRef, useCallback } from 'react';
import { GONG_LIBRARY } from '../constants/gongs';

let Audio: any = null;
try {
  Audio = require('expo-av').Audio;
} catch {}

export function useGongPlayer() {
  const soundRef = useRef<any>(null);

  const unloadCurrent = useCallback(async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.unloadAsync();
      } catch {}
      soundRef.current = null;
    }
  }, []);

  const playGong = useCallback(async (gongId: string) => {
    if (!Audio) {
      console.warn('expo-av not available — audio requires a development build');
      return;
    }

    const gong = GONG_LIBRARY.find(g => g.id === gongId);
    if (!gong) return;

    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: true,
      });

      await unloadCurrent();

      const { sound } = await Audio.Sound.createAsync(gong.file);
      soundRef.current = sound;
      await sound.playAsync();

      sound.setOnPlaybackStatusUpdate((status: any) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
          if (soundRef.current === sound) {
            soundRef.current = null;
          }
        }
      });
    } catch (e) {
      console.warn('Gong playback failed:', e);
    }
  }, [unloadCurrent]);

  return { playGong };
}
