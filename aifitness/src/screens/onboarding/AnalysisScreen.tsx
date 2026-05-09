import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useStore } from '../../store/useStore';
import { supabase } from '../../lib/supabase';
import { COLORS, SPACING } from '../../theme/theme';

const AnalysisScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();
  const [status, setStatus] = useState('ANALYZING YOUR PROFILE...');

  useEffect(() => {
    const processAnalysis = async () => {
      try {
        // 1. Calculate BMR
        let bmr = 0;
        if (profile.gender === 'MALE') {
          bmr = 10 * profile.weight_kg! + 6.25 * profile.height_cm! - 5 * profile.age! + 5;
        } else {
          bmr = 10 * profile.weight_kg! + 6.25 * profile.height_cm! - 5 * profile.age! - 161;
        }

        // 2. Apply Activity Multiplier
        const multipliers = {
          SEDENTARY: 1.2,
          LIGHT: 1.375,
          MODERATE: 1.55,
          VERY_ACTIVE: 1.725,
        };
        const tdee = bmr * multipliers[profile.activity_level!];

        // 3. Apply Goal Modifier
        let targetCalories = tdee;
        if (profile.goal === 'FAT_LOSS') targetCalories -= 500;
        if (profile.goal === 'LEAN_BULK') targetCalories += 300;

        await new Promise((r) => setTimeout(r, 1500));
        setStatus('CALCULATING METABOLIC RATE...');
        
        await new Promise((r) => setTimeout(r, 1500));
        setStatus('BUILDING YOUR ELITE PLAN...');

        // 4. Save to Supabase
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { error } = await supabase
            .from('user_profiles')
            .upsert({
              user_id: user.id,
              ...profile,
              calculated_tdee: Math.round(tdee),
              target_calories: Math.round(targetCalories),
              has_completed_onboarding: true,
              updated_at: new Date(),
            });
          
          if (error) throw error;
        }

        await new Promise((r) => setTimeout(r, 1000));
        setProfile({ has_completed_onboarding: true });
      } catch (error) {
        console.error('Analysis Error:', error);
        setStatus('ERROR SAVING PROFILE. RETRYING...');
      }
    };

    processAnalysis();
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator color={COLORS.gold} size="large" />
      <Text style={styles.status}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.onyx,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  status: {
    color: COLORS.gold,
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
  },
});

export default AnalysisScreen;
