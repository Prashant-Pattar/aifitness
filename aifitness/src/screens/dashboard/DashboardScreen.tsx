import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useStore } from '../../store/useStore';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';
import { supabase } from '../../lib/supabase';

const DashboardScreen = ({ navigation }: any) => {
  const { profile, setProfile } = useStore();

  // Mock macro breakdown for UI
  const protein = Math.round(profile.target_calories! * 0.3 / 4);
  const carbs = Math.round(profile.target_calories! * 0.4 / 4);
  const fats = Math.round(profile.target_calories! * 0.3 / 9);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>WELCOME BACK,</Text>
            <Text style={styles.name}>{profile.name?.toUpperCase()}</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity 
              onPress={async () => {
                await supabase.auth.signOut();
                setProfile({}); // Clear store
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'Landing' }],
                });
              }}
              style={styles.signOutBtn}
            >
              <Text style={styles.signOutText}>SIGN OUT</Text>
            </TouchableOpacity>
            <View style={styles.profileCircle}>
              <Text style={styles.profileInitial}>{profile.name?.[0]}</Text>
            </View>
          </View>
        </View>

        {/* Main Calorie Card */}
        <LinearGradient
          colors={['#1A1A1A', '#0A0A0A']}
          style={styles.calorieCard}
        >
          <Text style={styles.cardLabel}>DAILY TARGET</Text>
          <View style={styles.calorieContainer}>
            <Text style={styles.calorieValue}>{profile.target_calories}</Text>
            <Text style={styles.calorieUnit}>KCAL</Text>
          </View>
          <View style={styles.progressBarBg}>
            <LinearGradient
              colors={COLORS.goldGradient}
              style={[styles.progressBarFill, { width: '65%' }]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          </View>
          <Text style={styles.progressText}>1,200 / {profile.target_calories} consumed</Text>
        </LinearGradient>

        {/* Macros Grid */}
        <View style={styles.macrosGrid}>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>{protein}g</Text>
            <Text style={styles.macroLabel}>PROTEIN</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>{carbs}g</Text>
            <Text style={styles.macroLabel}>CARBS</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>{fats}g</Text>
            <Text style={styles.macroLabel}>FATS</Text>
          </View>
        </View>

        {/* Plan Summary Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CURRENT REGIMEN</Text>
          <View style={styles.regimenCard}>
            <View style={styles.regimenRow}>
              <Text style={styles.regimenLabel}>OBJECTIVE</Text>
              <Text style={styles.regimenValue}>{profile.goal?.replace('_', ' ')}</Text>
            </View>
            <View style={styles.regimenRow}>
              <Text style={styles.regimenLabel}>DURATION</Text>
              <Text style={styles.regimenValue}>{profile.duration_months} MONTHS</Text>
            </View>
            <View style={styles.regimenRow}>
              <Text style={styles.regimenLabel}>FACILITY</Text>
              <Text style={styles.regimenValue}>{profile.workout_preference}</Text>
            </View>
          </View>
        </View>

        {/* Quick Action */}
        <TouchableOpacity style={styles.actionButton}>
          <LinearGradient
            colors={COLORS.goldGradient}
            style={styles.gradientButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.actionButtonText}>LOG DAILY ACTIVITY</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.onyx,
  },
  scrollContent: {
    padding: SPACING.md,
    gap: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.base,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  signOutBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: ROUNDNESS.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  signOutText: {
    color: COLORS.gray,
    fontSize: 8,
    fontWeight: 'bold',
  },
  greeting: {
    color: COLORS.gray,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  name: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  profileCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.gold,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    color: COLORS.onyx,
    fontWeight: 'bold',
    fontSize: 18,
  },
  calorieCard: {
    padding: SPACING.lg,
    borderRadius: ROUNDNESS.lg,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    alignItems: 'center',
  },
  cardLabel: {
    color: COLORS.gold,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: SPACING.base,
  },
  calorieContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: SPACING.md,
  },
  calorieValue: {
    color: COLORS.white,
    fontSize: 56,
    fontWeight: 'bold',
  },
  calorieUnit: {
    color: COLORS.gray,
    fontSize: 14,
    marginLeft: 8,
    fontWeight: 'bold',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    width: '100%',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
  },
  progressText: {
    color: COLORS.gray,
    fontSize: 11,
    fontWeight: '600',
  },
  macrosGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  macroItem: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingVertical: SPACING.md,
    borderRadius: ROUNDNESS.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  macroValue: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  macroLabel: {
    color: COLORS.gray,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 4,
  },
  section: {
    gap: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  regimenCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: ROUNDNESS.md,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  regimenRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  regimenLabel: {
    color: COLORS.gray,
    fontSize: 11,
    fontWeight: 'bold',
  },
  regimenValue: {
    color: COLORS.gold,
    fontSize: 11,
    fontWeight: 'bold',
  },
  actionButton: {
    marginTop: SPACING.base,
  },
  gradientButton: {
    paddingVertical: SPACING.md,
    borderRadius: ROUNDNESS.sm,
    alignItems: 'center',
  },
  actionButtonText: {
    color: COLORS.onyx,
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xl,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
  },
});

export default DashboardScreen;
