import React, { useEffect, useLayoutEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useTimers } from '../hooks/useTimers';
import { useCountdown } from '../hooks/useCountdown';
import { useGongPlayer } from '../hooks/useGongPlayer';
import { CountdownDisplay } from '../components/CountdownDisplay';
import { COLORS } from '../constants/colors';
import { Timer } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'TimerRun'>;

export function TimerRunScreen({ navigation, route }: Props) {
  const { timerId } = route.params;
  const { timers } = useTimers();
  const [timer, setTimer] = useState<Timer | undefined>();
  const { playGong } = useGongPlayer();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: '',
      headerLeft: () => (
        <Pressable
          onPress={() => navigation.navigate('TimerList')}
          hitSlop={8}
          style={styles.backButton}
        >
          <Text style={styles.backArrow}>‹</Text>
          <Text style={styles.backText}>Timers</Text>
        </Pressable>
      ),
    });
  }, [navigation]);

  useEffect(() => {
    const found = timers.find(t => t.id === timerId);
    if (found) setTimer(found);
  }, [timers, timerId]);

  const duration = timer?.durationSeconds ?? 300;
  const { secondsLeft, isRunning, isFinished, start, cancel } = useCountdown(duration);

  const handleStart = async () => {
    await activateKeepAwakeAsync();
    if (timer) {
      playGong(timer.startGongId);
    }
    start();
  };

  const handleCancel = () => {
    deactivateKeepAwake();
    cancel();
    navigation.goBack();
  };

  const handleDone = () => {
    deactivateKeepAwake();
    navigation.goBack();
  };

  useEffect(() => {
    if (isFinished && timer) {
      playGong(timer.endGongId);
      deactivateKeepAwake();
    }
  }, [isFinished]);

  useEffect(() => {
    return () => {
      deactivateKeepAwake();
    };
  }, []);

  if (!timer) {
    return (
      <View style={styles.center}>
        <Text style={styles.messageText}>Timer not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.timerName}>{timer.name}</Text>

      <View style={styles.center}>
        <CountdownDisplay seconds={secondsLeft} />
      </View>

      {isFinished ? (
        <View style={styles.finishedSection}>
          <Text style={styles.completeText}>Session Complete</Text>
          <Pressable style={styles.doneButton} onPress={handleDone}>
            <Text style={styles.doneButtonText}>Done</Text>
          </Pressable>
        </View>
      ) : isRunning ? (
        <Pressable style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </Pressable>
      ) : (
        <Pressable style={styles.startButton} onPress={handleStart}>
          <Text style={styles.startButtonText}>Start</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 60,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerName: {
    fontSize: 20,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontWeight: '300',
  },
  messageText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  finishedSection: {
    alignItems: 'center',
    gap: 20,
  },
  completeText: {
    fontSize: 24,
    color: COLORS.success,
    fontWeight: '600',
  },
  startButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 40,
    paddingVertical: 18,
    alignItems: 'center',
  },
  startButtonText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  cancelButton: {
    backgroundColor: COLORS.danger,
    borderRadius: 40,
    paddingVertical: 18,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  doneButton: {
    backgroundColor: COLORS.success,
    borderRadius: 40,
    paddingVertical: 18,
    paddingHorizontal: 60,
    alignItems: 'center',
  },
  doneButtonText: {
    fontSize: 20,
    color: '#1a1a2e',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  backArrow: {
    fontSize: 28,
    color: COLORS.primary,
    lineHeight: 28,
  },
  backText: {
    fontSize: 16,
    color: COLORS.primary,
  },
});
