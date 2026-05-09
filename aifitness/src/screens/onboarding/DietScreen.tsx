import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';

const DietScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();

  const options: { id: 'VEG' | 'NON_VEG' | 'BOTH'; label: string }[] = [
    { id: 'VEG', label: 'VEGETARIAN' },
    { id: 'NON_VEG', label: 'NON-VEGETARIAN' },
    { id: 'BOTH', label: 'NO RESTRICTIONS' },
  ];

  return (
    <OnboardingLayout
      step={10}
      totalSteps={11}
      title="DIETARY FUEL"
      subtext="Tell us how you prefer to nourish your physique."
      onNext={() => navigation.navigate('Analysis')}
      onBack={() => navigation.goBack()}
      isNextDisabled={!profile.dietary_preference}
    >
      <View style={styles.container}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.card,
              profile.dietary_preference === option.id && styles.activeCard,
            ]}
            onPress={() => setProfile({ dietary_preference: option.id })}
          >
            <Text
              style={[
                styles.cardLabel,
                profile.dietary_preference === option.id && styles.activeCardText,
              ]}
            >
              {option.label}
            </Text>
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
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    borderRadius: ROUNDNESS.sm,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
  },
  activeCard: {
    borderColor: COLORS.gold,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  activeCardText: {
    color: COLORS.gold,
  },
});

export default DietScreen;
