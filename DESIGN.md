---
name: Cinematic Editorial
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#38393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#c7c6cb'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#919095'
  outline-variant: '#46464b'
  surface-tint: '#c7c6cb'
  primary: '#c7c6cb'
  on-primary: '#2f3035'
  primary-container: '#121317'
  on-primary-container: '#7e7d83'
  inverse-primary: '#5e5e63'
  secondary: '#e4c463'
  on-secondary: '#3c2f00'
  secondary-container: '#796000'
  on-secondary-container: '#ffdd79'
  tertiary: '#c7c6cb'
  on-tertiary: '#2f3034'
  tertiary-container: '#121317'
  on-tertiary-container: '#7e7d82'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e3e2e7'
  primary-fixed-dim: '#c7c6cb'
  on-primary-fixed: '#1a1b20'
  on-primary-fixed-variant: '#46464b'
  secondary-fixed: '#ffe086'
  secondary-fixed-dim: '#e4c463'
  on-secondary-fixed: '#231b00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e3e2e7'
  tertiary-fixed-dim: '#c7c6cb'
  on-tertiary-fixed: '#1a1b1f'
  on-tertiary-fixed-variant: '#46464b'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  metadata:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
spacing:
  container-max: 1440px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  section-gap: 120px
  element-gap: 24px
---

## Brand & Style

This design system embodies the aura of a high-end film production house. The brand personality is rooted in **selective confidence**—it does not shout; it commands attention through restraint and atmospheric depth. 

The aesthetic is a blend of **Minimalism** and **Cinematic Noir**. It prioritizes high-contrast visuals, expansive negative space, and a rhythmic editorial flow. The UI acts as a dark gallery, receding into the background to allow the film grain, motion, and production stills to take center stage. Every interaction should feel intentional, deliberate, and expensive, mimicking the steady, smooth movement of a high-end cinema camera.

## Colors

The palette is strictly curated to evoke the atmosphere of a darkened theater and the sophistication of antique film awards.

- **Primary (#121317):** The foundation. A deep, near-black that provides the canvas for high-contrast storytelling.
- **Secondary (#C7A94B):** Muted Antique Gold. Used sparingly for critical calls to action, prestigious highlights, or active states. It should feel like a glint of light on a lens.
- **Tertiary (#1A1B1F):** Deep Charcoal. Used for subtle surface layering, borders, and UI containers to provide depth without breaking the dark aesthetic.
- **Neutral High (#F9F9F9):** Warm Off-white. Primarily for primary typography and high-impact messaging.
- **Neutral Low (#D1D1D1):** Soft Gray. For secondary metadata, labels, and helper text to ensure visual hierarchy.

## Typography

Typography follows an editorial hierarchy where the serif acts as the "Voice" and the sans-serif acts as the "Information."

- **Playfair Display:** Reserved for project titles, large quotes, and dramatic section headers. It should be typeset with tight letter-spacing for large displays to maintain a premium feel.
- **Inter:** Used for all functional UI, body copy, and technical details. It provides a modern, utilitarian contrast to the classicism of the serif.
- **Styling Note:** Use `label-caps` for navigation items and category headers to create a sense of order. Utilize `metadata` (italicized Inter) for technical film specs like "Shot on 35mm" or "Runtime: 124m."

## Layout & Spacing

The layout is inspired by luxury fashion lookbooks and cinematic storyboards. It uses a **Fixed Grid** model on desktop to maintain strict control over composition and white space.

- **Desktop:** 12-column grid with generous 80px side margins and 32px gutters. Content should often be offset to create asymmetrical, dynamic compositions that mimic wide-angle shots.
- **Verticality:** Use significant vertical padding (`section-gap`) to allow the user to focus on one project or statement at a time.
- **Mobile:** Transition to a 4-column grid with 24px margins. Typography scales down significantly to ensure readability without losing the editorial impact.

## Elevation & Depth

Depth is achieved through **Tonal Layers** rather than heavy shadows. In a near-black environment, shadows are replaced by subtle shifts in surface color and "Rim Lighting" effects.

- **The Baseline:** The main background is the deepest black (#121317).
- **Surface Elevation:** Overlays, cards, and navigation bars use Deep Charcoal (#1A1B1F).
- **The "Light Leak" Effect:** For active states or modal overlays, use a very low-opacity Antique Gold glow (2-5% opacity) to simulate a lens flare or atmospheric light.
- **Borders:** Use thin, 1px low-contrast outlines in Deep Charcoal to define boundaries between sections without introducing visual noise.

## Shapes

This design system uses a **Sharp** shape language (0px roundedness). Every button, image container, and input field must have crisp, right-angled corners. This echoes the shape of film cells, camera viewfinders, and architectural precision. There are no rounded corners in this design system, reinforcing a serious, technical, and high-end professional tone.

## Components

### Buttons
- **Primary:** Antique Gold background with Primary Black text. Sharp corners. No shadow. On hover, the gold slightly brightens or shifts to a delicate gold-to-white gradient transition.
- **Ghost:** 1px Warm Off-white border with White text. No fill. Background becomes Deep Charcoal on hover.

### Cards (Project Tiles)
- Full-bleed imagery with metadata overlaid at the bottom. 
- Use a 40% black-to-transparent linear gradient at the base to ensure typography remains legible over film stills.
- Images should feature a subtle grain texture overlay.

### Input Fields
- Underline style only. A 1px Soft Gray bottom border that turns Antique Gold on focus. Labels use `label-caps` and sit above the line.

### Lists & Navigation
- Navigation items use `label-caps`. The active state is indicated by a small Antique Gold dot or a simple underline. 
- List items are separated by 1px Deep Charcoal lines to maintain the grid structure.

### Special Component: The "Film Strip"
- A horizontal scroll container for project thumbnails where the edges of the screen fade to the primary black, creating a seamless "infinite" reel effect.