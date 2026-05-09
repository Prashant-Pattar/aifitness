import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';

const FrequencyScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();

  const options = [1, 2, 3, 4, 5, 6, 7];

  return (
    <OnboardingLayout
      step={8}
      totalSteps={11}
      title="TRAINING FREQUENCY"
      subtext="How many days per week can you dedicate to the facility?"
      onNext={() => navigation.navigate('Preference')}
      onBack={() => navigation.goBack()}
      isNextDisabled={!profile.workout_frequency}
    >
      <View style={styles.container}>
        <View style={styles.grid}>
          {options.map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.circle,
                profile.workout_frequency === option && styles.activeCircle,
              ]}
              onPress={() => setProfile({ workout_frequency: option })}
            >
              <Text
                style={[
                  styles.circleText,
                  profile.workout_frequency === option && styles.activeCircleText,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.unit}>DAYS PER WEEK</Text>
      </View>
    </OnboardingLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: SPACING.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  activeCircle: {
    borderColor: COLORS.gold,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
  },
  circleText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  activeCircleText: {
    color: COLORS.gold,
  },
  unit: {
    color: COLORS.gray,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});

export default FrequencyScreen;
