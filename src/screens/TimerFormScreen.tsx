import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Alert, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useTimers } from '../hooks/useTimers';
import { DurationPicker } from '../components/DurationPicker';
import { GongPicker } from '../components/GongPicker';
import { COLORS } from '../constants/colors';
import { DEFAULT_GONG_ID } from '../constants/gongs';

type Props = NativeStackScreenProps<RootStackParamList, 'TimerForm'>;

export function TimerFormScreen({ navigation, route }: Props) {
  const timerId = route.params?.timerId;
  const isEditing = !!timerId;
  const { timers, addTimer, updateTimer } = useTimers();

  const [name, setName] = useState('');
  const [durationSeconds, setDurationSeconds] = useState(300);
  const [startGongId, setStartGongId] = useState(DEFAULT_GONG_ID);
  const [endGongId, setEndGongId] = useState(DEFAULT_GONG_ID);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (isEditing && timers.length > 0 && !loaded) {
      const existing = timers.find(t => t.id === timerId);
      if (existing) {
        setName(existing.name);
        setDurationSeconds(existing.durationSeconds);
        setStartGongId(existing.startGongId);
        setEndGongId(existing.endGongId);
        setLoaded(true);
      }
    }
  }, [isEditing, timerId, timers, loaded]);

  const handleSave = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      Alert.alert('Name Required', 'Please enter a name for this timer.');
      return;
    }
    if (durationSeconds < 10) {
      Alert.alert('Duration Too Short', 'Duration must be at least 10 seconds.');
      return;
    }

    if (isEditing && timerId) {
      await updateTimer(timerId, {
        name: trimmedName,
        durationSeconds,
        startGongId,
        endGongId,
      });
    } else {
      await addTimer({
        name: trimmedName,
        durationSeconds,
        startGongId,
        endGongId,
      });
    }
    navigation.goBack();
  };

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? 'Edit Timer' : 'New Timer',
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
      headerRight: () => (
        <Pressable onPress={handleSave}>
          <Text style={styles.saveButton}>Save</Text>
        </Pressable>
      ),
    });
  }, [navigation, isEditing, name, durationSeconds, startGongId, endGongId]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Morning Sit"
          placeholderTextColor={COLORS.border}
          autoFocus={!isEditing}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Duration</Text>
        <DurationPicker value={durationSeconds} onChange={setDurationSeconds} />
      </View>

      <View style={styles.section}>
        <GongPicker label="Start Gong" selectedGongId={startGongId} onSelect={setStartGongId} />
      </View>

      <View style={styles.section}>
        <GongPicker label="End Gong" selectedGongId={endGongId} onSelect={setEndGongId} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 28,
  },
  section: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 14,
    fontSize: 18,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  saveButton: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: '600',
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
