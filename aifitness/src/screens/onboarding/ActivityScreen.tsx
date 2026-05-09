import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';

const ActivityScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();

  const options: { id: 'SEDENTARY' | 'LIGHT' | 'MODERATE' | 'VERY_ACTIVE'; label: string; desc: string }[] = [
    { id: 'SEDENTARY', label: 'SEDENTARY', desc: 'Minimal movement, desk job.' },
    { id: 'LIGHT', label: 'LIGHTLY ACTIVE', desc: 'Daily strolls, light movement.' },
    { id: 'MODERATE', label: 'MODERATELY ACTIVE', desc: 'On your feet often, physically active.' },
    { id: 'VERY_ACTIVE', label: 'VERY ACTIVE', desc: 'Manual labor or high-intensity daily movement.' },
  ];

  return (
    <OnboardingLayout
      step={7}
      totalSteps={11}
      title="DAILY ACTIVITY"
      subtext="How active are you outside of training?"
      onNext={() => navigation.navigate('Frequency')}
      onBack={() => navigation.goBack()}
      isNextDisabled={!profile.activity_level}
    >
      <View style={styles.container}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.card,
              profile.activity_level === option.id && styles.activeCard,
            ]}
            onPress={() => setProfile({ activity_level: option.id })}
          >
            <Text
              style={[
                styles.cardLabel,
                profile.activity_level === option.id && styles.activeCardText,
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
    fontSize: 16,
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

export default ActivityScreen;
