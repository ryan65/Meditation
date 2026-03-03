import React, { useCallback } from 'react';
import { View, FlatList, Text, Pressable, Alert, ActivityIndicator, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useTimers } from '../hooks/useTimers';
import { TimerCard } from '../components/TimerCard';
import { COLORS } from '../constants/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'TimerList'>;

export function TimerListScreen({ navigation }: Props) {
  const { timers, loading, reload, deleteTimer } = useTimers();

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  const handleDelete = (id: string, name: string) => {
    Alert.alert('Delete Timer', `Delete "${name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteTimer(id),
      },
    ]);
  };

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => navigation.navigate('TimerForm', {})}>
          <Text style={styles.addButton}>+</Text>
        </Pressable>
      ),
    });
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={timers}
        keyExtractor={(item) => item.id}
        contentContainerStyle={timers.length === 0 ? styles.center : styles.list}
        renderItem={({ item }) => (
          <TimerCard
            timer={item}
            onPress={() => navigation.navigate('TimerRun', { timerId: item.id })}
            onEdit={() => navigation.navigate('TimerForm', { timerId: item.id })}
            onDelete={() => handleDelete(item.id, item.name)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No timers yet. Tap + to create one.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: 16,
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  addButton: {
    fontSize: 28,
    color: COLORS.primary,
    fontWeight: '300',
    paddingHorizontal: 8,
  },
});
