import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

interface Props {
  value: number; // total seconds
  onChange: (seconds: number) => void;
}

export function DurationPicker({ value, onChange }: Props) {
  const minutes = Math.floor(value / 60);
  const seconds = value % 60;

  const setMinutes = (m: number) => {
    const clamped = Math.max(0, Math.min(99, m));
    onChange(clamped * 60 + seconds);
  };

  const setSeconds = (s: number) => {
    const clamped = Math.max(0, Math.min(55, s));
    onChange(minutes * 60 + clamped);
  };

  return (
    <View style={styles.container}>
      <View style={styles.column}>
        <Pressable style={styles.button} onPress={() => setMinutes(minutes + 1)}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
        <Text style={styles.value}>{String(minutes).padStart(2, '0')}</Text>
        <Text style={styles.label}>min</Text>
        <Pressable style={styles.button} onPress={() => setMinutes(minutes - 1)}>
          <Text style={styles.buttonText}>-</Text>
        </Pressable>
      </View>

      <Text style={styles.separator}>:</Text>

      <View style={styles.column}>
        <Pressable style={styles.button} onPress={() => setSeconds(seconds + 5)}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
        <Text style={styles.value}>{String(seconds).padStart(2, '0')}</Text>
        <Text style={styles.label}>sec</Text>
        <Pressable style={styles.button} onPress={() => setSeconds(seconds - 5)}>
          <Text style={styles.buttonText}>-</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  column: {
    alignItems: 'center',
    gap: 4,
  },
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 24,
    color: COLORS.text,
    fontWeight: '600',
  },
  value: {
    fontSize: 36,
    fontVariant: ['tabular-nums'],
    color: COLORS.text,
    fontWeight: '300',
  },
  label: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
  },
  separator: {
    fontSize: 36,
    color: COLORS.textSecondary,
    marginBottom: 20,
  },
});
