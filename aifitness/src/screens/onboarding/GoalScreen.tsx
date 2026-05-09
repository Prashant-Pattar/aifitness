import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';

const GoalScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();

  const options: { id: 'FAT_LOSS' | 'LEAN_BULK' | 'MAINTENANCE'; label: string; desc: string }[] = [
    { id: 'FAT_LOSS', label: 'FAT LOSS', desc: 'Burn fat while maintaining muscle.' },
    { id: 'LEAN_BULK', label: 'LEAN BULK', desc: 'Build quality muscle with minimal fat gain.' },
    { id: 'MAINTENANCE', label: 'MAINTENANCE', desc: 'Optimize your current physique.' },
  ];

  return (
    <OnboardingLayout
      step={4}
      totalSteps={11}
      title="SELECT YOUR OBJECTIVE"
      onNext={() => navigation.navigate('Timeline')}
      onBack={() => navigation.goBack()}
      isNextDisabled={!profile.goal}
    >
      <View style={styles.container}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.card,
              profile.goal === option.id && styles.activeCard,
            ]}
            onPress={() => setProfile({ goal: option.id })}
          >
            <Text
              style={[
                styles.cardLabel,
                profile.goal === option.id && styles.activeCardText,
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

export default GoalScreen;
