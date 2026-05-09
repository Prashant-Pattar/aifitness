import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING } from '../../theme/theme';

const IdentityScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();

  return (
    <OnboardingLayout
      step={1}
      totalSteps={11}
      title="THE IDENTITY"
      subtext="What should we call you? Your journey to elite performance starts with a name."
      onNext={() => navigation.navigate('Gender')}
      isNextDisabled={!profile.name}
    >
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          placeholder="ENTER YOUR NAME"
          placeholderTextColor="rgba(255,255,255,0.2)"
          autoFocus
          value={profile.name}
          onChangeText={(name) => setProfile({ name })}
          autoCapitalize="words"
        />
      </View>
    </OnboardingLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: SPACING.lg,
  },
  input: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gold,
    paddingVertical: SPACING.base,
    letterSpacing: 1,
  },
});

export default IdentityScreen;
