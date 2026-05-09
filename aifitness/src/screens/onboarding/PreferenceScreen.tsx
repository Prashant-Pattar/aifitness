import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';

const PreferenceScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();

  const options: { id: 'GYM' | 'HOME' | 'DUMBBELL'; label: string; desc: string }[] = [
    { id: 'GYM', label: 'COMMERCIAL GYM', desc: 'Full access to equipment.' },
    { id: 'HOME', label: 'HOME GYM', desc: 'Bodyweight and minimal gear.' },
    { id: 'DUMBBELL', label: 'DUMBBELL ONLY', desc: 'Versatile, limited equipment.' },
  ];

  return (
    <OnboardingLayout
      step={9}
      totalSteps={11}
      title="TRAINING ENVIRONMENT"
      subtext="Where do you achieve peak focus?"
      onNext={() => navigation.navigate('Diet')}
      onBack={() => navigation.goBack()}
      isNextDisabled={!profile.workout_preference}
    >
      <View style={styles.container}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.card,
              profile.workout_preference === option.id && styles.activeCard,
            ]}
            onPress={() => setProfile({ workout_preference: option.id })}
          >
            <Text
              style={[
                styles.cardLabel,
                profile.workout_preference === option.id && styles.activeCardText,
              ]}
            >
              {option.label}
            </Text>
            <Text style={styles.cardDesc}>{option.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </OnboardingLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: SPACING.md,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: SPACING.lg,
    borderRadius: ROUNDNESS.sm,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  activeCard: {
    borderColor: COLORS.gold,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  activeCardText: {
    color: COLORS.gold,
  },
  cardDesc: {
    color: COLORS.gray,
    fontSize: 12,
    marginTop: 4,
  },
});

export default PreferenceScreen;
