# NutriAI - AI Diet & Calorie Tracking App

## Project Overview

A React Native (Expo) mobile app called **NutriAI** — an AI-powered diet and calorie tracking app for Android. Built with Expo SDK 54, React Native 0.81, TypeScript, and expo-router.

---

## Current Status

### Completed

#### Design System
- **Theme** (`constants/theme.ts`): Full design token system matching "Vitality Logic" design
  - Colors: Primary dark green `#006e2f`, container bright green `#22c55e`, background `#f9f9fa`
  - Typography: Plus Jakarta Sans (display 40px, h1 32px, h1Mobile 24px, body 16px, labels)
  - Spacing: 8px unit system (containerMargin 20px, stackSm/Md/Lg)
  - Radius: sm 4px, md 8px, lg 12px, xl 16px, xxl 24px, full 9999px
  - Shadows: Soft, diffused (y:4, blur:20, opacity:0.05, color:#0F172A)
- **Font**: Plus Jakarta Sans (via Google Fonts)

#### Reusable Components (`components/`)
| Component | File | Purpose |
|-----------|------|---------|
| NutriButton | `NutriButton.tsx` | 3 variants: primary (green bg), outline, ghost |
| NutriCard | `NutriCard.tsx` | Rounded card with surface bg, optional padding |
| NutriInput | `NutriInput.tsx` | Labeled input with error state, keyboard types |
| ScreenHeader | `ScreenHeader.tsx` | Title + back button + optional right action |
| CalorieRing | `CalorieRing.tsx` | SVG circular progress ring (react-native-svg) |
| MacroBar | `MacroBar.tsx` | Protein/Carbs/Fat progress bars |
| MealCard | `MealCard.tsx` | Food item display with name, cals, macros |
| SkeletonLoader | `SkeletonLoader.tsx` | Loading placeholder, includes MealSkeleton variant |
| EmptyState | `EmptyState.tsx` | Empty screen with icon, title, description, action |

#### Onboarding Screens Built (10/10)
| Screen | Route | Features |
|--------|-------|----------|
| Splash | `splash` | Logo box, NutriAI title, tagline, spinner. Auto-redirects 2.5s |
| Onboarding 1 | `onboarding-1` | Brand header, food image with glassmorphism chips ("AI Scan 98%", "542 kcal"), dots (1/3), Next |
| Onboarding 2 | `onboarding-2` | AI robot illustration, floating icons, dots (2/3), left-aligned text, Next |
| Onboarding 3 | `onboarding-3` | SVG ring (75%), Weight mini-card (-2.4kg) with chart, Energy mini-card (+15%), dots (3/3), Get Started |
| Sign Up | `sign-up` | NutriAI header, hero food image, form (name/email/password with icons), dark green Sign Up btn, Google login, "Log in" link |
| Login | `login` | Centered logo, Welcome Back title, email/password with icons, Forgot Password link, primary-container Login btn, Google, "Sign Up" link |
| Goal Selection | `goal-selection` | Back + NutriAI header, 3 goal cards (lose/maintain/gain) with icons + radio/check, food image, fixed Next btn |
| Body Info | `body-info` | Back + NutriAI header, progress bar (66%), 4 fields (age/height/weight/target weight) in bento cards with unit labels, "Precision Algorithms" info, Next |
| Activity Level | `activity-level` | Avatar + NutriAI header, progress bar (60%, Step 3/5), 4 level cards with radio selection, Next + "change later" note |
| Summary | `summary` | Avatar + NutriAI header, progress bar (100%), calorie card (1,850 kcal with macros), BMI card with gradient scale, motivation card, NutriAI Insight card, "Let's Start" btn, bottom nav preview |

#### Navigation Flow
```
splash → onboarding-1 → onboarding-2 → onboarding-3 → sign-up → login (optional)
                                                                 ↓
                                              goal-selection → body-info → activity-level → summary → (main)
```

#### Main App Screens Built

| Screen | File | Features |
|--------|------|----------|
| Home Dashboard | `(main)/index.tsx` | Calorie ring, macro bars, water tracker card (links to Water Tracker), today's meals, NutriAI insight tip, avatar header |
| Food Log | `(main)/food-log.tsx` | Daily date, total nutrition summary, SectionList by meal type (Breakfast/Lunch/Dinner/Snacks), FAB to add food, scan button |
| Add Food | `(main)/add-food.tsx` | Search with clear, 10 recent foods with serving/macros, tap-to-select with badge, scan shortcut |
| Food Camera Scanner | `(main)/scan.tsx` | Camera viewfinder with corner frames, mock 2s scan → result card (name, macros, 94% confidence), log + scan again |
| AI Meal Suggester | `(main)/ai-suggest.tsx` | Chat UI with quick prompts, contextual AI responses with suggestion cards, "Add to Log" buttons, link to AI Coach |
| AI Coach | `(main)/ai-coach.tsx` | Full AI coach chat with avatar, online status, typing area with mic/add, suggestion chips, food macro cards in responses (keto-approved walnuts) |
| Progress | `(main)/progress.tsx` | Streak card (12 day), weight target ring (75%), SVG weight trend chart, 7-day calorie bar chart, badges row (First Week / Early Bird / Gym Regular / Locked) |
| Water Tracker | `(main)/water-tracker.tsx` | Water drop visualization (1500/2500ml), +250ml/+500ml buttons, last drink/completion stats, hydration history log, vital tip card |
| Weekly Meal Plan | `(main)/meal-plan.tsx` | Horizontal 7-day selector (Wed highlighted), nutrition chips (1850 kcal, 120g protein), meal cards with images (Breakfast/Lunch/Dinner/Snack), tags (High Protein / Plant Based / Keto Friendly) |
| Profile | `(main)/profile.tsx` | User avatar + name, premium badge, stats grid (Weight/BMI/Streak), goal progress bar (80%), quick links to Streaks & Badges + NutriAI Pro, settings list, logout |
| Settings | `(main)/settings.tsx` | Account (Email, Password), Preferences (Notifications toggle, Unit System, Language), Support (Help Center, Privacy Policy, Terms of Service), Delete Account |
| Streak & Badges | `(main)/streak-badges.tsx` | Hero streak section (12 day fire), week progress circles, 3x2 badges grid (unlocked/locked), upcoming milestones with progress bars, share streak button |
| Subscription Pro | `(main)/subscription.tsx` | NutriAI Pro badge, Monthly/Yearly toggle (Save 25%), Free vs Pro plan comparison with feature lists, RECOMMENDED badge on Pro, trust badges (Secure Payment / Privacy / Cloud), testimonial card |

#### Navigation Flow (Main)
```
Bottom Tabs: Home | Log | AI | Progress | Profile
  - Home tab  → Water Tracker (push)
  - Log tab   → Food Log → Add Food (push) → Scanner (push)
  - AI tab    → AI Meal Suggester → AI Coach (push)
  - Progress  → Streak & Badges (push via "View All")
  - Profile   → Settings (push), Streak & Badges (push), Subscription Pro (push)
```

#### Pending
- API integration (all data is mock/demo currently)

---

## Design Guidelines

### Color Palette
- **Primary (`#006e2f`)**: Dark green for text/icons, high-contrast typography
- **Primary Container (`#22c55e`)**: Bright green for buttons, progress indicators, success states
- **On Primary Container (`#004b1e`)**: Text on green buttons
- **Background (`#f9f9fa`)**: Off-white page background
- **Surface Container Lowest (`#ffffff`)**: White card backgrounds
- **Surface (`#f4f4f5`)**: Card/input bg to differentiate from page bg
- **On Surface (`#1a1c1d`)**: Primary text color
- **On Surface Variant (`#3d4a3d`)**: Secondary text
- **Tertiary (`#6d3bd7`)**: Violet for secondary data viz / AI insights
- **Outline (`#6d7b6c`)**: Borders
- **Outline Variant (`#bccbb9`)**: Subtle borders

### Typography
- Font: **Plus Jakarta Sans** (all levels)
- `display`: 40px/48px, 700, -0.02em spacing
- `h1` (headline-lg): 32px/40px, 700, -0.02em spacing
- `h1Mobile` (headline-lg-mobile): 24px/32px, 700
- `h2` (headline-md): 20px/28px, 600
- `body` (body-md): 16px/24px, 400
- `bodyLg` (body-lg): 18px/28px, 400
- `labelLg` (label-lg): 14px/20px, 600, 0.01em spacing
- `labelSm` (label-sm): 12px/16px, 500

### Spacing (8px unit system)
- `containerMargin`: 20px (horizontal page padding)
- `stackSm`: 8px
- `stackMd` / `gutter`: 16px
- `stackLg`: 24px
- Standard padding: 20px horizontal, 40px bottom on footer

### Radius
- Buttons/Cards: `lg` (12px)
- Large containers: `xxl` (24px)
- Full pill: `full` (9999px)

### Shadows
- Card shadow: `shadowColor: '#0F172A', shadowOffset: {y:4}, shadowOpacity: 0.05, shadowRadius: 20, elevation: 2`
- Cards use `borderWidth: 1, borderColor: Colors.outlineVariant` for separation

### Buttons
- Primary: `primaryContainer` bg (`#22c55e`), `onPrimaryContainer` text (`#004b1e`), `borderRadius: lg` (12px)
- Ghost: transparent, `onSurfaceVariant` text
- Full width, 16px vertical padding, soft shadow

### Glassmorphism Chips (Onboarding)
- Background: `rgba(255,255,255,0.85)`
- Border: `rgba(255,255,255,0.2)`
- Card shadow, border radius `lg` (12px)

### Progress Dots (Onboarding)
- Active: `width: 32, height: 6, bg: primaryContainer, borderRadius: 3`
- Inactive: `width: 8, height: 8, bg: outlineVariant, borderRadius: 4`

---

## Architecture

### Tech Stack
- **Framework**: Expo SDK 54
- **Navigation**: expo-router (file-based routing)
- **Animations**: react-native-reanimated
- **Icons**: lucide-react-native
- **SVG**: react-native-svg
- **Language**: TypeScript (strict mode)
- **Path alias**: `@/*` maps to project root

### Directory Structure
```
nutri-ai/
├── app/
│   ├── _layout.tsx          # Root layout (Stack navigator)
│   ├── (onboarding)/
│   │   ├── _layout.tsx       # Onboarding stack
│   │   ├── index.tsx         # Redirects to /splash
│   │   ├── splash.tsx
│   │   ├── onboarding-1.tsx
│   │   ├── onboarding-2.tsx
│   │   ├── onboarding-3.tsx
│   │   ├── sign-up.tsx
│   │   ├── login.tsx
│   │   ├── goal-selection.tsx
│   │   ├── body-info.tsx
│   │   ├── activity-level.tsx
│   │   └── summary.tsx
│   └── (main)/               # Main app tabs
│       ├── _layout.tsx       # Tab navigator (Home, Log, AI, Progress, Profile)
│       ├── index.tsx         # Home Dashboard (calorie ring, macros, meals)
│       ├── food-log.tsx      # Food Log (daily meals grouped by type)
│       ├── add-food.tsx      # Add Food (search + select)
│       ├── scan.tsx          # Food Camera Scanner (mock scan)
│       ├── ai-suggest.tsx    # AI Meal Suggester (chat interface)
│       ├── ai-coach.tsx      # AI Coach (full chat + food cards)
│       ├── progress.tsx      # Progress (streak, charts, badges)
│       ├── water-tracker.tsx # Water Tracker (drop viz, history)
│       ├── meal-plan.tsx     # Weekly Meal Plan (7-day, meal cards)
│       ├── profile.tsx       # Profile (hero, stats, links)
│       ├── settings.tsx      # Settings (account, prefs, support)
│       ├── streak-badges.tsx  # Streak & Badges (hero, grid, milestones)
│       └── subscription.tsx  # Subscription Pro (plans, toggle, trial)
├── components/
│   ├── NutriButton.tsx
│   ├── NutriCard.tsx
│   ├── NutriInput.tsx
│   ├── ScreenHeader.tsx
│   ├── CalorieRing.tsx
│   ├── MacroBar.tsx
│   ├── MealCard.tsx
│   ├── SkeletonLoader.tsx
│   └── EmptyState.tsx
├── constants/
│   └── theme.ts              # Colors, Typography, Spacing, Radius, shadow
├── assets/
│   └── designs/              # Reference design files (HTML, MD, PNG)
└── README.md
```

### Navigation Flow
```
App Start
  └─> (onboarding) stack
       ├─ splash (auto-redirect 2.5s)
       ├─ onboarding-1 (Next → 2, Skip → 3)
       ├─ onboarding-2 (Next → 3, Skip → 3)
       ├─ onboarding-3 (Get Started → sign-up)
       ├─ sign-up (Log in → login)
       ├─ login (Sign Up → sign-up)
       ├─ goal-selection (Next → body-info)
       ├─ body-info (Next → activity-level)
       ├─ activity-level (Next → summary)
       └─ summary (Let's Start → (main))

  └─> (main) tabs
       ├─ Home (index)          — Dashboard → Water Tracker
       ├─ Log (food-log)        — Food Log → Add Food → Scanner
       ├─ AI (ai-suggest)       — AI Suggester → AI Coach
       ├─ Progress (progress)   — Progress → Streak & Badges
       └─ Profile (profile)     — Profile → Settings / Streaks / Subscription
```

---

## Key Design Decisions
1. Images use remote URLs (Unsplash) for mock data — swap later
2. All data is hardcoded/mock — API integration comes after UI is complete
3. Use `router.push()` for forward navigation, `router.replace()` for flow-complete redirects
4. Typed routes disabled in app.json (route strings used directly)

---

## How to Run
```bash
npm start          # Start Expo dev server
npm run android    # Start with Android emulator
npm run ios        # Start with iOS simulator
npm run web        # Start with web browser
npm run lint       # Run ESLint
```

---

## Design Files Reference
Designs are stored in `assets/designs/` with the following per-screen structure:
- `code.html` — HTML/Tailwind implementation
- `DESIGN.md` — Design spec and brand guide
- `screen.png` — Screenshot of the design
