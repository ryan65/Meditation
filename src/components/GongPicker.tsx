import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';
import { GONG_LIBRARY } from '../constants/gongs';
import { useGongPlayer } from '../hooks/useGongPlayer';

interface Props {
  label: string;
  selectedGongId: string;
  onSelect: (gongId: string) => void;
}

export function GongPicker({ label, selectedGongId, onSelect }: Props) {
  const { playGong } = useGongPlayer();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {GONG_LIBRARY.map((gong) => {
        const selected = gong.id === selectedGongId;
        return (
          <Pressable
            key={gong.id}
            style={[styles.row, selected && styles.rowSelected]}
            onPress={() => onSelect(gong.id)}
          >
            <View style={styles.rowContent}>
              <Text style={[styles.gongLabel, selected && styles.gongLabelSelected]}>
                {gong.label}
              </Text>
              {selected && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Pressable
              style={styles.previewButton}
              onPress={(e) => {
                e.stopPropagation?.();
                playGong(gong.id);
              }}
            >
              <Text style={styles.previewIcon}>▶</Text>
            </Pressable>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  rowSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#1e1e3a',
  },
  rowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  gongLabel: {
    fontSize: 16,
    color: COLORS.text,
  },
  gongLabelSelected: {
    color: COLORS.primaryLight,
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 16,
    color: COLORS.primary,
  },
  previewButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewIcon: {
    fontSize: 14,
    color: COLORS.text,
  },
});
