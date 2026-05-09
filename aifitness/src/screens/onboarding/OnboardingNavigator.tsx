import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Screens
import IdentityScreen from './IdentityScreen';
import GenderScreen from './GenderScreen';
import AgeScreen from './AgeScreen';
import GoalScreen from './GoalScreen';
import TimelineScreen from './TimelineScreen';
import StatsScreen from './StatsScreen';
import ActivityScreen from './ActivityScreen';
import FrequencyScreen from './FrequencyScreen';
import PreferenceScreen from './PreferenceScreen';
import DietScreen from './DietScreen';
import AnalysisScreen from './AnalysisScreen';

const Stack = createStackNavigator();

export const OnboardingNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Identity" component={IdentityScreen} />
      <Stack.Screen name="Gender" component={GenderScreen} />
      <Stack.Screen name="Age" component={AgeScreen} />
      <Stack.Screen name="Goal" component={GoalScreen} />
      <Stack.Screen name="Timeline" component={TimelineScreen} />
      <Stack.Screen name="Stats" component={StatsScreen} />
      <Stack.Screen name="Activity" component={ActivityScreen} />
      <Stack.Screen name="Frequency" component={FrequencyScreen} />
      <Stack.Screen name="Preference" component={PreferenceScreen} />
      <Stack.Screen name="Diet" component={DietScreen} />
      <Stack.Screen name="Analysis" component={AnalysisScreen} />
    </Stack.Navigator>
  );
};
