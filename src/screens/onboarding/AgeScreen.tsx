import React from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING } from '../../theme/theme';

const AgeScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();

  return (
    <OnboardingLayout
      step={3}
      totalSteps={11}
      title="AGE"
      subtext="Metabolism changes with time. Help us find your current baseline."
      onNext={() => navigation.navigate('Goal')}
      onBack={() => navigation.goBack()}
      isNextDisabled={!profile.age || profile.age < 12 || profile.age > 100}
    >
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          placeholder="ENTER AGE"
          placeholderTextColor="rgba(255,255,255,0.2)"
          keyboardType="number-pad"
          autoFocus
          maxLength={3}
          value={profile.age?.toString() || ''}
          onChangeText={(age) => setProfile({ age: parseInt(age) || undefined })}
        />
        <Text style={styles.label}>YEARS OLD</Text>
      </View>
    </OnboardingLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: SPACING.md,
  },
  input: {
    color: COLORS.white,
    fontSize: 48,
    fontWeight: 'bold',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gold,
    minWidth: 100,
    textAlign: 'center',
  },
  label: {
    color: COLORS.gray,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default AgeScreen;
