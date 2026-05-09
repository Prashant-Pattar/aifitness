# Product Requirements Document (PRD) & Technical Requirements Document (TRD)
## Project: Top-Tier Fitness & Calorie Tracking Android Application

---

# PART 1: Product Requirements Document (PRD)

## 1. Executive Summary
This document outlines the product and technical specifications for a premium Android fitness application. The app aims to provide personalized fitness and nutrition planning by guiding users through an intuitive, modern onboarding flow, calculating their dietary needs, and presenting actionable insights on a sleek dashboard. 

## 2. Product Vision & Target Audience
**Vision:** To deliver a frictionless, "set-it-and-forget-it" fitness companion that accurately assesses a user's physiological data and goals to provide a scientifically backed calorie and workout baseline.
**Target Audience:** Individuals ranging from fitness beginners to enthusiasts who want structured guidance for fat loss or lean muscle building without overwhelming complexity.

## 3. Analysis of Modern Gym App Data Collection
Top-tier apps (like MyFitnessPal, MacroFactor, or Fitbod) do not ask all questions on a single scrolling page. They use a **Progressive Disclosure** model:
- **One question per screen:** Reduces cognitive load and abandonment rates.
- **Visual heavy, text light:** Using large, selectable cards (with icons/illustrations) rather than drop-downs.
- **Gamification & Progress bars:** Users see a progress bar (e.g., "Step 3 of 8") to know how close they are to getting their customized plan.
- **Why are we asking this?:** Micro-copy explaining *why* a data point is needed (e.g., "We use your age to accurately calculate your basal metabolic rate").

*Crucial Additions to your flow:* To calculate calories accurately using the Mifflin-St Jeor equation (the industry standard), we **must** ask for **Age** and **Base Activity Level** (sedentary, lightly active, etc.). These have been added to the proposed flow.

## 4. User Flow & Screen Requirements

### 4.1 Authentication & Landing
- **Screen:** Landing / Welcome Page
  - **Elements:** App logo, dynamic background video/image of fitness motivation, "Get Started" (Sign Up) and "I already have an account" (Sign In) buttons.
- **Screen:** Authentication
  - **Elements:** Email/Password fields, "Continue with Google" (OAuth).
  - **Validation:** Strong password requirements (8+ chars, numbers, symbols), email format validation, real-time error states (e.g., "Email already in use").

### 4.2 The Onboarding Funnel (First-Time Users Only)
Upon successful sign-up, the user enters the profiling flow. Each step is its own screen with a "Next" button and a persistent top progress bar.

1. **Screen 1: Name** "What should we call you?"
2. **Screen 2: Gender** "What is your biological sex?" *(Needed for accurate BMR calculation)*
3. **Screen 3: Age** "How old are you?" *(Added requirement: BMR changes with age)*
4. **Screen 4: Goal** "What is your primary goal?" -> Cards: Fat Loss, Lean Bulk, Maintenance.
5. **Screen 5: Timeline** "What is your commitment duration?" -> Cards: 3 Months, 6 Months, 12 Months.
6. **Screen 6: Anthropometrics** "What are your current stats?" -> Inputs: Height (cm/ft) and Weight (kg/lbs). Include a toggle for Metric/Imperial.
7. **Screen 7: Base Activity Level** "How active are you outside of workouts?" -> Cards: Sedentary (desk job), Lightly Active, Moderately Active, Very Active. *(Added requirement for TDEE calculation)*
8. **Screen 8: Workout Frequency** "How many days a week can you train?" -> Slider or Cards (1 to 7 days).
9. **Screen 9: Workout Preference** "Where do you prefer to train?" -> Cards: Commercial Gym, Home (No equipment), Dumbbell Only.
10. **Screen 10: Dietary Preference** "Any dietary restrictions?" -> Cards: Veg, Non-Veg, Vegan, Both/No Restriction.
11. **Screen 11: Loading / Calculation Screen** A visual spinner showing "Analyzing your profile...", "Calculating metabolic rate...", "Building your plan...". This builds anticipation.

### 4.3 The Dashboard (Post-Onboarding & Returning Users)
- **Routing Logic:** If `has_completed_onboarding == true`, route directly to Dashboard post-login.
- **Screen:** Main Dashboard
  - **Hero Section:** "Welcome back, [Name]!" with a summary of their Goal and Timeline.
  - **Nutrition Widget:** Circular progress rings showing Daily Calorie Target, Protein, Carbs, and Fats.
  - **Workout Widget:** Today's workout recommendation based on their equipment preference and frequency.
  - **Profile Settings:** Access to update weight, goals, or preferences (which triggers a recalculation).

---

# PART 2: Technical Requirements Document (TRD)

## 1. Architecture Overview
As a solo developer utilizing an agentic AI workflow, the architecture focuses on tools that integrate seamlessly with AI-assisted generation.
- **Development Environment:** **Google Antigravity IDE** (Your primary workspace leveraging an agentic AI assistant).
- **UI Design & Generation:** **Google Stitch MCP** (Integrated within Antigravity to generate, preview, and apply design systems to your UI screens from text prompts).
- **Frontend App Framework:** React Native / Expo, as it integrates well with AI generation tools and allows rapid testing.
- **Backend as a Service (BaaS):** Supabase (Open source Firebase alternative, uses PostgreSQL, excellent generous free tier).

## 2. Tech Stack & Agentic Workflow Recommendations
- **UI Generation:** **Google Stitch MCP** for generating UI screens and applying a consistent Design System directly within Antigravity.
- **Authentication:** **Supabase Auth** (Free, built-in email/password, Google OAuth, handles JWT tokens automatically).
- **Database:** **Supabase PostgreSQL** (Relational data is better for user profiles and logs. Generous free tier).
- **State Management (Frontend):** Zustand (lightweight and easy for the Antigravity agent to implement).
- **Form Handling & Validation:** Zod (for robust client-side validation).

## 3. Database Schema (PostgreSQL via Supabase)

**Table: `users`** (Managed by Supabase Auth)
- `id` (UUID, Primary Key)
- `email` (String)
- `created_at` (Timestamp)

**Table: `user_profiles`**
- `user_id` (UUID, Foreign Key to users.id)
- `name` (String)
- `gender` (Enum: Male, Female, Other)
- `age` (Integer)
- `height_cm` (Float)
- `weight_kg` (Float)
- `goal` (Enum: FAT_LOSS, LEAN_BULK, MAINTENANCE)
- `duration_months` (Integer)
- `activity_level` (Enum: SEDENTARY, LIGHT, MODERATE, VERY_ACTIVE)
- `workout_frequency` (Integer)
- `workout_preference` (Enum: GYM, HOME, DUMBBELL)
- `dietary_preference` (Enum: VEG, NON_VEG, BOTH)
- `calculated_tdee` (Integer) - Total Daily Energy Expenditure
- `target_calories` (Integer)
- `has_completed_onboarding` (Boolean, Default: false)
- `updated_at` (Timestamp)

## 4. Authentication & Security Flow
1. **Sign Up:** User enters Email/Pass. Frontend calls Supabase Auth.
2. **Validation:** Zod schema ensures email is valid and password is > 8 chars.
3. **Trigger:** A Postgres Database Trigger automatically creates an empty row in `user_profiles` when a new user is created in the `users` auth table.
4. **Session:** Supabase returns a JWT. The app stores this securely (Encrypted SharedPreferences/SecureStore).
5. **Routing Guards:**
   - If no valid JWT -> Show Landing Page.
   - If valid JWT but `user_profiles.has_completed_onboarding == false` -> Show Onboarding Screen 1.
   - If valid JWT and `has_completed_onboarding == true` -> Show Dashboard.

## 5. Calorie Calculation Algorithm (Backend Logic)
Calculations should ideally happen via a Supabase Edge Function or Database Function, but can be done client-side and saved to the DB.

**Step 1: Calculate BMR (Mifflin-St Jeor Equation)**
- Male: `(10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5`
- Female: `(10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161`

**Step 2: Calculate TDEE (Total Daily Energy Expenditure)**
Multiply BMR by Activity Multiplier:
- Sedentary: BMR x 1.2
- Light (1-3 days exercise): BMR x 1.375
- Moderate (3-5 days exercise): BMR x 1.55
- Very Active (6-7 days exercise): BMR x 1.725

**Step 3: Apply Goal Modifier (Target Calories)**
- Fat Loss: `TDEE - 500` calories (Approx 0.5kg loss/week)
- Lean Bulk: `TDEE + 300` calories (Controlled muscle gain)
- Maintenance: `TDEE`

## 6. Prerequisites & Setup Guide (Solo Developer)

To build this from scratch, follow these exact setup phases:

### Phase 1: Environment Setup (Agentic Workflow)
1. **IDE:** **Google Antigravity IDE**. This is your command center. You do not need Android Studio or VS Code.
2. **UI Generation Setup:** Ensure **Google Stitch MCP** is enabled within Antigravity. This tool will handle your UI design.
3. **Project Initialization:** Instruct the Antigravity agent to create a new Stitch project for your frontend, and set up the base Expo/React Native directory.

### Phase 2: Backend Setup (Supabase)
1. Go to Supabase.com, create a free account, and start a new project.
2. Go to SQL Editor in Supabase and run SQL scripts to create your `user_profiles` table and set up Row Level Security (RLS) so users can only read/update their own data.
3. In Supabase Dashboard -> Authentication, enable Email Provider. (Optional: Set up Google OAuth by getting client IDs from Google Cloud Console).
4. Get your `SUPABASE_URL` and `SUPABASE_ANON_KEY` from project settings.

### Phase 3: UI Design & Frontend Integration (via Stitch MCP)
1. **Design System:** Use Stitch MCP to create a global Design System (fonts, colors, corner radius) for the app to ensure consistency.
2. **Screen Generation:** Prompt the Antigravity agent to use `generate_screen_from_text` (via Stitch MCP) to create the UI for each onboarding step described in Section 4.2.
3. **Backend Hookup:** Instruct the agent to install `@supabase/supabase-js` and wire up the generated UI components to the Supabase backend.
4. **Navigation:** Have the agent configure `react-navigation` to seamlessly link the Stitch-generated screens (AuthStack -> OnboardingStack -> MainStack).

### Phase 4: State & Persistence
1. Install Zustand: `npm install zustand`.
2. Create a global store to hold the user's session and profile data.
3. Write the API calls to `UPDATE user_profiles` at the end of the onboarding flow. Once successful, update the Zustand store `has_completed_onboarding` to true, which will automatically re-render the navigation and push the user to the Dashboard.

## 7. Quality Assurance & Edge Cases
- **Network Loss:** What happens if the user loses internet during Step 5 of onboarding? Implement local caching of onboarding state so they can resume.
- **Unrealistic Data:** Add bounds to height/weight inputs (e.g., Weight must be between 30kg and 300kg) to prevent calculation crashes.
- **Data Privacy:** Include a Privacy Policy link on the signup page (required by Google Play Store).
