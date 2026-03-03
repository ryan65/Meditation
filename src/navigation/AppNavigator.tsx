import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../constants/colors';
import { TimerListScreen } from '../screens/TimerListScreen';
import { TimerFormScreen } from '../screens/TimerFormScreen';
import { TimerRunScreen } from '../screens/TimerRunScreen';

export type RootStackParamList = {
  TimerList: undefined;
  TimerForm: { timerId?: string };
  TimerRun: { timerId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.background },
        headerTintColor: COLORS.text,
        headerTitleStyle: { fontWeight: '600' },
        contentStyle: { backgroundColor: COLORS.background },
      }}
    >
      <Stack.Screen
        name="TimerList"
        component={TimerListScreen}
        options={{ title: 'Meditation Timers' }}
      />
      <Stack.Screen
        name="TimerForm"
        component={TimerFormScreen}
        options={{ title: 'Timer' }}
      />
      <Stack.Screen
        name="TimerRun"
        component={TimerRunScreen}
        options={{ title: 'Session', headerBackVisible: false }}
      />
    </Stack.Navigator>
  );
}
