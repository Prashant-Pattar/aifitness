import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';

const StatsScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();
  const [isMetric, setIsMetric] = useState(true);

  return (
    <OnboardingLayout
      step={6}
      totalSteps={11}
      title="PHYSIQUE STATS"
      subtext="Precise data ensures a precise plan."
      onNext={() => navigation.navigate('Activity')}
      onBack={() => navigation.goBack()}
      isNextDisabled={!profile.height_cm || !profile.weight_kg}
    >
      <View style={styles.container}>
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleBtn, isMetric && styles.activeToggle]}
            onPress={() => setIsMetric(true)}
          >
            <Text style={[styles.toggleText, isMetric && styles.activeToggleText]}>METRIC</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, !isMetric && styles.activeToggle]}
            onPress={() => setIsMetric(false)}
          >
            <Text style={[styles.toggleText, !isMetric && styles.activeToggleText]}>IMPERIAL</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputGroup}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>HEIGHT</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                value={profile.height_cm?.toString() || ''}
                onChangeText={(val) => setProfile({ height_cm: parseFloat(val) || undefined })}
              />
              <Text style={styles.unit}>{isMetric ? 'CM' : 'FT'}</Text>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>WEIGHT</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                value={profile.weight_kg?.toString() || ''}
                onChangeText={(val) => setProfile({ weight_kg: parseFloat(val) || undefined })}
              />
              <Text style={styles.unit}>{isMetric ? 'KG' : 'LBS'}</Text>
            </View>
          </View>
        </View>
      </View>
    </OnboardingLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: SPACING.xl,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: ROUNDNESS.sm,
    padding: 4,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: ROUNDNESS.sm - 2,
  },
  activeToggle: {
    backgroundColor: COLORS.gold,
  },
  toggleText: {
    color: COLORS.gray,
    fontSize: 10,
    fontWeight: 'bold',
  },
  activeToggleText: {
    color: COLORS.onyx,
  },
  inputGroup: {
    gap: SPACING.lg,
  },
  inputContainer: {
    gap: SPACING.xs,
  },
  label: {
    color: COLORS.gray,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  input: {
    flex: 1,
    color: COLORS.white,
    fontSize: 32,
    fontWeight: 'bold',
    paddingVertical: SPACING.base,
  },
  unit: {
    color: COLORS.gold,
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: SPACING.base,
  },
});

export default StatsScreen;
