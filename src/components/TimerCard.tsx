import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';
import { GONG_LIBRARY } from '../constants/gongs';
import { Timer } from '../types';

interface Props {
  timer: Timer;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

function getGongLabel(id: string): string {
  return GONG_LIBRARY.find(g => g.id === id)?.label ?? id;
}

function formatDuration(seconds: number): string {
  const mm = Math.floor(seconds / 60);
  const ss = seconds % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

export function TimerCard({ timer, onPress, onEdit, onDelete }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.info}>
        <Text style={styles.name}>{timer.name}</Text>
        <Text style={styles.duration}>{formatDuration(timer.durationSeconds)}</Text>
        <Text style={styles.gongs}>
          {getGongLabel(timer.startGongId)} → {getGongLabel(timer.endGongId)}
        </Text>
      </View>
      <View style={styles.actions}>
        <Pressable style={styles.actionButton} onPress={onEdit}>
          <Text style={styles.actionIcon}>✎</Text>
        </Pressable>
        <Pressable style={styles.actionButton} onPress={onDelete}>
          <Text style={[styles.actionIcon, styles.deleteIcon]}>✕</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  duration: {
    fontSize: 14,
    fontVariant: ['tabular-nums'],
    color: COLORS.textSecondary,
  },
  gongs: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 16,
    color: COLORS.text,
  },
  deleteIcon: {
    color: COLORS.danger,
  },
});
