import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';

const GenderScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();

  const options: ('MALE' | 'FEMALE')[] = ['MALE', 'FEMALE'];

  return (
    <OnboardingLayout
      step={2}
      totalSteps={11}
      title="BIOLOGICAL SEX"
      subtext="This is essential for accurate metabolic calculations."
      onNext={() => navigation.navigate('Age')}
      onBack={() => navigation.goBack()}
      isNextDisabled={!profile.gender}
    >
      <View style={styles.container}>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.card,
              profile.gender === option && styles.activeCard,
            ]}
            onPress={() => setProfile({ gender: option })}
          >
            <Text
              style={[
                styles.cardText,
                profile.gender === option && styles.activeCardText,
              ]}
            >
              {option}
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
    borderRadius: ROUNDNESS.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  activeCard: {
    borderColor: COLORS.gold,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  cardText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  activeCardText: {
    color: COLORS.gold,
  },
});

export default GenderScreen;
