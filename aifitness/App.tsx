import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useStore } from './src/store/useStore';
import { supabase } from './src/lib/supabase';
import { Session } from '@supabase/supabase-js';

// Screens
import LandingScreen from './src/screens/auth/LandingScreen';
import AuthScreen from './src/screens/auth/AuthScreen';
import { OnboardingNavigator } from './src/screens/onboarding/OnboardingNavigator';
import DashboardScreen from './src/screens/dashboard/DashboardScreen';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { COLORS } from './src/theme/theme';

const Stack = createStackNavigator();

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const { profile, setProfile } = useStore();

  useEffect(() => {
    // Safety timeout to ensure app doesn't stay stuck on loading indefinitely
    const safetyTimeout = setTimeout(() => {
      setLoading(false);
      console.warn('Initialization safety timeout reached.');
    }, 5000);

    const initApp = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setSession(session);
        
        if (session) {
          const { data, error } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('user_id', session.user.id)
            .single();
          
          if (data) {
            setProfile(data);
          } else if (error) {
            console.log('Profile fetch error (expected for new users):', error.message);
          }
        }
      } catch (error) {
        console.error('Initialization error:', error);
      } finally {
        clearTimeout(safetyTimeout);
        setLoading(false);
      }
    };

    initApp();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);
      if (session) {
        try {
          const { data } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('user_id', session.user.id)
            .single();
          if (data) setProfile(data);
        } catch (error) {
          console.error('Auth state change profile fetch error:', error);
        }
      }
    });

    return () => {
      clearTimeout(safetyTimeout);
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={COLORS.gold} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Landing">
        <Stack.Screen name="Landing" component={LandingScreen} />
        <Stack.Screen name="Auth" component={AuthScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.onyx,
  },
});
