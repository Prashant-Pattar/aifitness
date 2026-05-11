import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, ROUNDNESS } from '../theme/theme';

interface OnboardingLayoutProps {
  step: number;
  totalSteps: number;
  title: string;
  subtext?: string;
  children: React.ReactNode;
  onNext: () => void;
  onBack?: () => void;
  nextLabel?: string;
  isNextDisabled?: boolean;
}

const OnboardingLayout: React.FC<OnboardingLayoutProps> = ({
  step,
  totalSteps,
  title,
  subtext,
  children,
  onNext,
  onBack,
  nextLabel = 'CONTINUE',
  isNextDisabled = false,
}) => {
  const progress = (step / totalSteps) * 100;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { width: `${progress}%` }]} />
          </View>
          <View style={styles.navRow}>
            {onBack ? (
              <TouchableOpacity onPress={onBack}>
                <Text style={styles.backText}>BACK</Text>
              </TouchableOpacity>
            ) : (
              <View />
            )}
            <Text style={styles.stepText}>{step} OF {totalSteps}</Text>
            <View />
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          {subtext && <Text style={styles.subtext}>{subtext}</Text>}
          <View style={styles.childrenContainer}>{children}</View>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity onPress={onNext} disabled={isNextDisabled}>
            <LinearGradient
              colors={isNextDisabled ? ['#333', '#333'] : COLORS.goldGradient}
              style={[styles.nextButton, isNextDisabled && styles.disabledButton]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={[styles.nextButtonText, isNextDisabled && styles.disabledButtonText]}>
                {nextLabel}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.onyx,
  },
  header: {
    paddingHorizontal: SPACING.md,
    marginTop: SPACING.base,
  },
  progressContainer: {
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.1)',
    width: '100%',
    borderRadius: 1,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.gold,
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backText: {
    color: COLORS.gray,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  stepText: {
    color: COLORS.gray,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.xl,
  },
  title: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  subtext: {
    color: COLORS.gray,
    fontSize: 14,
    marginTop: SPACING.base,
    lineHeight: 20,
  },
  childrenContainer: {
    flex: 1,
    marginTop: SPACING.xl,
  },
  footer: {
    padding: SPACING.md,
    marginBottom: SPACING.base,
  },
  nextButton: {
    paddingVertical: SPACING.md,
    borderRadius: ROUNDNESS.sm,
    alignItems: 'center',
  },
  nextButtonText: {
    color: COLORS.onyx,
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  disabledButton: {
    opacity: 0.5,
  },
  disabledButtonText: {
    color: 'rgba(255,255,255,0.3)',
  },
});

export default OnboardingLayout;
