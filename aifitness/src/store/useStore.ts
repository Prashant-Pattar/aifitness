import { create } from 'zustand';

interface UserProfile {
  name?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  age?: number;
  goal?: 'FAT_LOSS' | 'LEAN_BULK' | 'MAINTENANCE';
  duration_months?: 3 | 6 | 12;
  height_cm?: number;
  weight_kg?: number;
  activity_level?: 'SEDENTARY' | 'LIGHT' | 'MODERATE' | 'VERY_ACTIVE';
  workout_frequency?: number;
  workout_preference?: 'GYM' | 'HOME' | 'DUMBBELL';
  dietary_preference?: 'VEG' | 'NON_VEG' | 'BOTH';
  has_completed_onboarding?: boolean;
}

interface AppState {
  profile: UserProfile;
  setProfile: (updates: Partial<UserProfile>) => void;
  resetProfile: () => void;
}

export const useStore = create<AppState>((set) => ({
  profile: {
    has_completed_onboarding: false,
  },
  setProfile: (updates) =>
    set((state) => ({
      profile: { ...state.profile, ...updates },
    })),
  resetProfile: () =>
    set({
      profile: { has_completed_onboarding: false },
    }),
}));
