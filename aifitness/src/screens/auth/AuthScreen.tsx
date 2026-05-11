import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, ROUNDNESS } from '../../theme/theme';
import { supabase } from '../../lib/supabase';

const AuthScreen = ({ navigation, route }: any) => {
  const [isSignIn, setIsSignIn] = useState(route.params?.initialTab !== 'Register');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      if (Platform.OS === 'web') {
        alert('Please fill in all fields.');
      } else {
        Alert.alert('Error', 'Please fill in all fields.');
      }
      return;
    }

    setLoading(true);
    try {
      if (isSignIn) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        
        // Navigation will be handled by App.tsx state change or manual redirect
        // To be safe and fast, we check the store status
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          const { data } = await supabase.from('user_profiles').select('has_completed_onboarding').eq('user_id', session.user.id).single();
          if (data?.has_completed_onboarding) {
            navigation.navigate('Dashboard');
          } else {
            navigation.navigate('Onboarding');
          }
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        
        const message = 'Profile created! Please Sign In to continue with your elite plan.';
        if (Platform.OS === 'web') {
          alert(message);
        } else {
          Alert.alert('Success', message);
        }
        // Redirect to Sign In tab after registration
        setIsSignIn(true);
      }
    } catch (error: any) {
      if (Platform.OS === 'web') {
        alert('Authentication Error: ' + error.message);
      } else {
        Alert.alert('Authentication Error', error.message);
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.inner}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.header}>
              <Text style={styles.logo}>APEX</Text>
              <Text style={styles.headline}>
                {isSignIn ? 'ENTER THE FACILITY' : 'JOIN THE ELITE'}
              </Text>
            </View>

            <View style={styles.tabs}>
              <TouchableOpacity onPress={() => setIsSignIn(true)} style={styles.tab}>
                <Text style={[styles.tabText, isSignIn && styles.activeTabText]}>SIGN IN</Text>
                {isSignIn && <View style={styles.activeIndicator} />}
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setIsSignIn(false)} style={styles.tab}>
                <Text style={[styles.tabText, !isSignIn && styles.activeTabText]}>REGISTER</Text>
                {!isSignIn && <View style={styles.activeIndicator} />}
              </TouchableOpacity>
            </View>

            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>EMAIL ADDRESS</Text>
                <TextInput
                  style={styles.input}
                  placeholder="athlete@apex.com"
                  placeholderTextColor="rgba(255,255,255,0.2)"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>PASSWORD</Text>
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor="rgba(255,255,255,0.2)"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>

              {isSignIn && (
                <TouchableOpacity style={styles.forgotContainer}>
                  <Text style={styles.forgotText}>FORGOT PASSWORD?</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity onPress={handleAuth} disabled={loading}>
                <LinearGradient
                  colors={COLORS.goldGradient}
                  style={styles.authButton}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  {loading ? (
                    <ActivityIndicator color={COLORS.onyx} />
                  ) : (
                    <Text style={styles.authButtonText}>
                      {isSignIn ? 'ACCESS ACCOUNT' : 'CREATE PROFILE'}
                    </Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>

              <View style={styles.divider}>
                <View style={styles.line} />
                <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
                <View style={styles.line} />
              </View>

              <TouchableOpacity style={styles.socialButton}>
                <Text style={styles.socialButtonText}>GOOGLE</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.onyx,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: SPACING.xl,
  },
  inner: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  header: {
    alignItems: 'center',
    marginTop: SPACING.xl,
    marginBottom: SPACING.lg,
  },
  logo: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 4,
    marginBottom: SPACING.base,
  },
  headline: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: SPACING.xl,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.base,
  },
  tabText: {
    color: 'rgba(255,255,255,0.4)',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  activeTabText: {
    color: COLORS.gold,
  },
  activeIndicator: {
    height: 2,
    backgroundColor: COLORS.gold,
    width: '40%',
    marginTop: 4,
  },
  form: {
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
  input: {
    color: COLORS.white,
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
    paddingVertical: SPACING.base,
  },
  forgotContainer: {
    alignSelf: 'flex-end',
  },
  forgotText: {
    color: COLORS.gold,
    fontSize: 12,
    fontWeight: 'bold',
  },
  authButton: {
    paddingVertical: SPACING.md,
    borderRadius: ROUNDNESS.sm,
    alignItems: 'center',
    marginTop: SPACING.base,
  },
  authButtonText: {
    color: COLORS.onyx,
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  dividerText: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 10,
    fontWeight: 'bold',
  },
  socialButton: {
    paddingVertical: SPACING.md,
    borderRadius: ROUNDNESS.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
  },
  socialButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 2,
  },
});

export default AuthScreen;
