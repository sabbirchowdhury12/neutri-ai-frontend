---
name: Vitality Logic
colors:
  surface: '#f9f9fa'
  surface-dim: '#dadadb'
  surface-bright: '#f9f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeef'
  surface-container-high: '#e8e8e9'
  surface-container-highest: '#e2e2e3'
  on-surface: '#1a1c1d'
  on-surface-variant: '#3d4a3d'
  inverse-surface: '#2f3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#6d7b6c'
  outline-variant: '#bccbb9'
  surface-tint: '#006e2f'
  primary: '#006e2f'
  on-primary: '#ffffff'
  primary-container: '#22c55e'
  on-primary-container: '#004b1e'
  inverse-primary: '#4ae176'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#6d3bd7'
  on-tertiary: '#ffffff'
  tertiary-container: '#b89cff'
  on-tertiary-container: '#4e02b8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6bff8f'
  primary-fixed-dim: '#4ae176'
  on-primary-fixed: '#002109'
  on-primary-fixed-variant: '#005321'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#f9f9fa'
  on-background: '#1a1c1d'
  surface-variant: '#e2e2e3'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-margin: 20px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style

The design system is centered on the intersection of biological vitality and algorithmic precision. It is designed for health-conscious users who require high-density nutritional information delivered through a low-friction, calming interface. 

The aesthetic follows a **Modern / Corporate** direction with a "Soft Tech" twist. It prioritizes clarity and whitespace to reduce the cognitive load associated with calorie counting. The interface should feel "breathable," using generous padding and a restricted palette to evoke a sense of cleanliness and digital wellness. The tone is encouraging but systematic, moving away from clinical sterility toward a more welcoming, human-centric health experience.

## Colors

The palette is anchored by "Vitality Green," a high-chroma primary color used to signal health, success, and positive action. 

- **Primary (#22C55E):** Reserved for primary actions, progress indicators, and "success" states (e.g., meeting a protein goal).
- **Secondary (#0F172A):** A deep slate used for high-contrast typography and iconography to ensure maximum legibility against light backgrounds.
- **Background:** A pure white base to maintain a high-key, airy feeling.
- **Surface/Neutral (#F4F4F5):** Used for card backgrounds and input fields to subtly differentiate content zones from the global background without using harsh borders.
- **Tertiary (#8B5CF6):** A soft violet used sparingly for secondary data visualizations (e.g., micronutrients or AI-driven insights) to provide visual variety.

## Typography

This design system utilizes **Plus Jakarta Sans** for all levels to leverage its modern, slightly rounded geometric character, which feels optimistic and approachable.

Headlines should use tighter letter spacing and heavier weights to create a strong visual anchor for data-heavy screens. For body text, the line height is intentionally generous to improve readability when scanning long lists of ingredients or nutritional facts. Mobile-specific overrides for large headlines are mandatory to ensure that nutrient totals and daily summaries do not wrap awkwardly on narrow viewports.

## Layout & Spacing

The layout follows a **Fluid Grid** model optimized for the Android handheld experience. It utilizes an 8px base unit for all rhythmic spacing.

- **Margins:** A standard 20px horizontal margin is applied to the main viewport to prevent content from touching the screen edges while allowing for comfortable thumb reach.
- **Cards:** Content is grouped into cards that span the full width of the available space. 
- **Vertical Rhythm:** Elements are stacked using increments of 8px. Use `stack-md` (16px) for most grouping and `stack-lg` (24px) to separate distinct functional sections.
- **Alignment:** All text should remain left-aligned to provide a consistent "scanned" edge, with the exception of specific hero data points (like daily calorie totals) which may be centered.

## Elevation & Depth

This design system avoids heavy, realistic shadows in favor of **Tonal Layers** and extremely soft ambient depth. 

Depth is primarily communicated by placing white elements atop the `#F4F4F5` light gray background. Where elevation is required (such as a floating action button or a primary tracking card), use a single, highly diffused shadow: `y: 4px, blur: 20px, opacity: 0.05, color: #0F172A`. This creates a "lifted" effect rather than a "dropped" shadow, maintaining the clean, lightweight feel of the app.

## Shapes

The shape language is consistently **Rounded**, reinforcing the friendly and safe nature of a health app. 

Standard components (cards, input fields) use a 0.5rem (8px) radius. Larger containers or prominent display cards should utilize the `rounded-xl` (1.5rem / 24px) setting to create a distinct visual "hug" for the content within. Interactive elements like chips or pill-buttons may occasionally use the full-round (pill) style to distinguish them from structural cards.

## Components

### Buttons
Primary buttons use the Green (#22C55E) background with white text, featuring a subtle 0.5rem corner radius. Secondary buttons should be rendered as "Ghost" buttons with a slate outline or as text-only labels with an icon.

### Cards
The core of the UI. Cards are white with a subtle 1px border in `#E4E4E7` or no border if the background is `#F4F4F5`. They should feature 16px of internal padding.

### Chips & Tags
Used for dietary labels (e.g., "Keto," "High Protein"). These should use a light tint of the primary color with dark text to ensure high contrast and quick scannability.

### Input Fields
Inputs are minimal: a light gray background (#F4F4F5) with no border in their default state, transitioning to a 2px green border on focus. 

### Progress Rings
The primary visualization for calories and macros. Use a thick stroke (8px+) with rounded caps. The background track should be a very light version of the primary color or a soft gray.

### Iconography
Use **Lucide** style icons with a 2px stroke width. Icons should be monochrome (Slate) unless they are being used to indicate a status (Green for success, Red for over-limit).