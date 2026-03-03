import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

interface Props {
  seconds: number;
}

export function CountdownDisplay({ seconds }: Props) {
  const mm = Math.floor(seconds / 60);
  const ss = seconds % 60;
  const display = `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;

  return <Text style={styles.text}>{display}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 72,
    fontVariant: ['tabular-nums'],
    color: COLORS.text,
    textAlign: 'center',
    letterSpacing: 4,
  },
});
