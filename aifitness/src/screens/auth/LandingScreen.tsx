import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';
import { useStore } from '../../store/useStore';
import { supabase } from '../../lib/supabase';

const LandingScreen = ({ navigation }: any) => {
  const { profile } = useStore();

  const [hasSession, setHasSession] = React.useState(false);

  React.useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setHasSession(!!session);
    });
  }, []);

  const handleStart = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigation.navigate('Auth');
    } else if (profile.has_completed_onboarding) {
      navigation.navigate('Dashboard');
    } else {
      navigation.navigate('Onboarding');
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setProfile({}); // Clear global profile state
    setHasSession(false);
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop' }}
        style={styles.backgroundImage}
        imageStyle={{ opacity: 0.4 }}
      >
        <SafeAreaView style={styles.overlay}>
          <View style={styles.header}>
            <Text style={styles.logo}>APEX</Text>
          </View>

          <View style={styles.content}>
            <Text style={styles.headline}>ELEVATE YOUR PERFORMANCE</Text>
            <Text style={styles.subheadline}>Personalized training for the elite athlete.</Text>
          </View>

          <View style={styles.footer}>
            <TouchableOpacity onPress={handleStart}>
              <LinearGradient
                colors={COLORS.goldGradient}
                style={styles.primaryButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.primaryButtonText}>
                  {hasSession ? 'RESUME PERFORMANCE' : 'GET STARTED'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            {!hasSession ? (
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleStart}
              >
                <Text style={styles.secondaryButtonText}>I ALREADY HAVE AN ACCOUNT</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleSignOut}
              >
                <Text style={styles.secondaryButtonText}>SIGN OUT OF ACCOUNT</Text>
              </TouchableOpacity>
            )}
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.onyx,
  },
  backgroundImage: {
    flex: 1,
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(10, 10, 10, 0.7)',
    paddingHorizontal: SPACING.md,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  logo: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 4,
  },
  content: {
    marginBottom: SPACING.xl,
  },
  headline: {
    color: COLORS.white,
    fontSize: 42,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 50,
    letterSpacing: -1,
  },
  subheadline: {
    color: COLORS.gray,
    fontSize: 18,
    textAlign: 'center',
    marginTop: SPACING.base,
    lineHeight: 26,
  },
  footer: {
    marginBottom: SPACING.xl,
    gap: SPACING.md,
  },
  primaryButton: {
    paddingVertical: SPACING.md,
    borderRadius: ROUNDNESS.sm,
    alignItems: 'center',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  primaryButtonText: {
    color: COLORS.onyx,
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  secondaryButton: {
    paddingVertical: SPACING.md,
    borderRadius: ROUNDNESS.sm,
    borderWidth: 1,
    borderColor: COLORS.gray,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 14,
    letterSpacing: 1,
  },
});

export default LandingScreen;
