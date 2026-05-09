import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';

const TimelineScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();

  const options: { id: 3 | 6 | 12; label: string; tag: string }[] = [
    { id: 3, label: '3 MONTHS', tag: 'STANDARD' },
    { id: 6, label: '6 MONTHS', tag: 'ELITE' },
    { id: 12, label: '12 MONTHS', tag: 'LEGACY' },
  ];

  return (
    <OnboardingLayout
      step={5}
      totalSteps={11}
      title="COMMITMENT DURATION"
      subtext="Consistency is the key to excellence. How long are you committing for?"
      onNext={() => navigation.navigate('Stats')}
      onBack={() => navigation.goBack()}
      isNextDisabled={!profile.duration_months}
    >
      <View style={styles.container}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.card,
              profile.duration_months === option.id && styles.activeCard,
            ]}
            onPress={() => setProfile({ duration_months: option.id })}
          >
            <View>
              <Text
                style={[
                  styles.cardLabel,
                  profile.duration_months === option.id && styles.activeCardText,
                ]}
              >
                {option.label}
              </Text>
              <Text style={styles.cardTag}>{option.tag}</Text>
            </View>
            {profile.duration_months === option.id && (
              <View style={styles.checkCircle} />
            )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activeCard: {
    borderColor: COLORS.gold,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  activeCardText: {
    color: COLORS.gold,
  },
  cardTag: {
    color: COLORS.gray,
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 4,
    letterSpacing: 2,
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.gold,
  },
});

export default TimelineScreen;
