---
name: Obsidian Kinetic
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c3c9ae'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8d937b'
  outline-variant: '#434934'
  surface-tint: '#a3d801'
  primary: '#ffffff'
  on-primary: '#263500'
  primary-container: '#bef532'
  on-primary-container: '#516e00'
  inverse-primary: '#4c6700'
  secondary: '#c6c7c4'
  on-secondary: '#2f312f'
  secondary-container: '#454745'
  on-secondary-container: '#b5b5b3'
  tertiary: '#ffffff'
  on-tertiary: '#362d3e'
  tertiary-container: '#edddf5'
  on-tertiary-container: '#6c6074'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#bef532'
  primary-fixed-dim: '#a3d801'
  on-primary-fixed: '#151f00'
  on-primary-fixed-variant: '#394e00'
  secondary-fixed: '#e2e3e0'
  secondary-fixed-dim: '#c6c7c4'
  on-secondary-fixed: '#1a1c1b'
  on-secondary-fixed-variant: '#454745'
  tertiary-fixed: '#edddf5'
  tertiary-fixed-dim: '#d0c1d8'
  on-tertiary-fixed: '#211829'
  on-tertiary-fixed-variant: '#4d4355'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 60px
    letterSpacing: -0.04em
  headline-xl-mobile:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '550'
    lineHeight: 46px
    letterSpacing: -0.03em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '550'
    lineHeight: 34px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 30px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 24px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: -0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: 0.02em
  code-snippet:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.25rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 3rem
---

## Brand & Style

This design system channels the uncompromising craft of independent design engineering—built for creators, engineers, and digital craftspeople who value high precision, low friction, and quiet confidence. The aesthetic merges utilitarian minimalism with raw editorial energy: dense where it needs to be functional, expansive and breathable where it invites contemplation.

Key design attributes:
- **Engineered Subtlety**: Surface distinctions rely on razor-thin graphite boundaries and dark tonalities rather than heavy shadows or dramatic surface shifts.
- **Controlled Electricity**: Acid lime is treated as a scarce element—reserved strictly for high-salience moments, focus rings, state changes, and counters.
- **Editorial Asymmetry**: Offsets, index markers, and column shifts give screens rhythm rather than predictable template symmetry.
- **Zero Clutter**: Eliminates nebulous decorative gradients, multi-stop neon glows, and novelty skeuomorphism in favor of sharp, functional micro-interactions.

## Colors

The palette operates on calibrated values designed for high ocular comfort in low-light environments, relying on tight tonal control rather than high-contrast glare.

- **Primary (`#C7FF3D`)**: Electric Acid Lime. Used exclusively for primary interactive affordances, current navigation states, active status pings, and index counters.
- **Canvas Base (`#0A0A0A`)**: Ground canvas tone.
- **Surface Elevation 1 (`#121212`)**: Card containers, side panels, nested groups.
- **Surface Elevation 2 (`#181818`)**: Hover states, popovers, segmented controls.
- **Borders & Dividers (`#222222`)**: Structural lines, hairline card separators, input outlines.
- **Borders Active / Hover (`#333333`)**: Interactive outlines under hover or state focus.
- **Text Primary (`#F5F5F2`)**: Off-white, warm high-contrast text for headers and prominent body copy.
- **Text Secondary (`#A1A1A1`)**: Neutral mid-tone for body copy, labels, and secondary actions.
- **Text Muted (`#6F6F6F`)**: Tertiary labels, keyboard shortcuts, metadata, disabled states.

## Typography

The typography system pairs **Geist**—a geometric grotesk engineered for screen legibility and dense interface layouts—with **JetBrains Mono** for index points, breadcrumbs, tags, and tabular metrics.

Typographic Rules:
- Negative tracking on display text produces an authoritative, tightly bound heading presence.
- Uppercase styling is reserved strictly for `label-sm` when designating status indicators or metadata keys.
- Numbers, timestamps, index indicators (e.g., `01`, `02/08`), and shortcut glyphs always default to `JetBrains Mono` with tabular lining figures enabled.

## Layout & Spacing

The layout is anchored by a structured 12-column grid balanced with asymmetric whitespace distribution.

### Grid & Breakpoints
- **Mobile (< 768px)**: 4 columns, `margin: 1rem`, `gutter: 0.75rem`. Full-width modular card stacks with edge-to-edge separators.
- **Tablet (768px – 1024px)**: 8 columns, `margin: 1.5rem`, `gutter: 1rem`. Dynamic panels collapse to secondary toolbars.
- **Desktop (> 1024px)**: 12 columns, `margin: 2rem` to dynamic maximum container width `1440px`, `gutter: 1.25rem`. Asymmetric rail layouts (e.g., 3-col navigation/metadata, 9-col functional canvas).

### Spacing Principles
- Density matches utility: dense layouts (`space-xs` to `space-sm`) for toolbars, inline filters, and data lists; generous spacing (`space-lg` to `space-xl`) for narrative project overviews and case studies.
- Avoid centered single-column pages: favor left-aligned anchors counterbalanced by index markers, running tallies, or floating interaction palettes.

## Elevation & Depth

Visual hierarchy does not rely on soft drop shadows or artificial diffusion. The interface remains flat, dimensionalized only through hairline borders and incremental value steps.

- **Hairline Isolation**: Surfaces are separated with a `1px solid #222222` border. Contrast is derived from the difference between `#0A0A0A` (canvas) and `#121212` (element surface).
- **Floating Overlays**: For command palettes, menus, and transient modals, use `#141414` combined with a crisp perimeter: `box-shadow: 0 0 0 1px #282828, 0 16px 32px -8px rgba(0, 0, 0, 0.7)`. No colored glow effects.
- **Interactive Depths**: Hovering an interactive element transitions the border from `#222222` to `#333333` and shifts the background from `#121212` to `#181818` over `120ms ease-out`.

## Shapes

The interface embraces a compact, technical geometry.

- **Standard Radius (`0.25rem` / `4px`)**: Applied across buttons, input fields, badges, and inline chips to maintain an engineered, crisp appearance.
- **Container Radius (`rounded-lg` / `0.5rem` / `8px`)**: Applied to cards, code blocks, modals, and panel wrappers.
- **Pill Exceptions**: Only used for live status badges (e.g., operational pings) or single-character shortcut keys (`kbd`).

## Components

### Buttons
- **Primary**: Background `#C7FF3D`, text `#0A0A0A`, font-weight `500`. Hover brings brightness down slightly (`#B5EC30`). No border, no drop shadow.
- **Secondary**: Background `#121212`, text `#F5F5F2`, border `1px solid #222222`. Hover shifts border to `#333333` and background to `#181818`.
- **Ghost**: Background transparent, text `#A1A1A1`. Hover shifts text to `#F5F5F2` and background to `#121212`.
- **Keyboard Affordance**: Buttons frequently display a nested `<kbd>` child tag (`#1A1A1A`, border `#2A2A2A`, text `#6F6F6F`).

### Inputs & Search
- Background `#0E0E0E`, border `1px solid #222222`, corner radius `4px`, padding `8px 12px`.
- Text `#F5F5F2`, placeholder text `#6F6F6F`.
- **Focus**: Border turns `#C7FF3D`, accompanied by a minimal crisp ring (`box-shadow: 0 0 0 1px #C7FF3D`).

### Chips & Tags
- Compact mono badges using `label-sm`.
- Background `#141414`, border `1px solid #222222`, text `#A1A1A1`.
- When an active filter chip is engaged, the border turns `#C7FF3D` and text turns `#F5F5F2` with a `2px` lime dot prefix.

### Lists & Data Rows
- Row items use flush `1px solid #1E1E1E` bottom borders.
- Hover produces an instantaneous background shift to `#121212`.
- Left-aligned title with right-aligned metadata rendered in `JetBrains Mono` at `#6F6F6F`.

### Checkboxes & Radios
- Size: `14px x 14px`, border `1px solid #333333`, background `#0A0A0A`, corner radius `2px` (checkbox) or circular (radio).
- **Checked State**: Background `#C7FF3D`, border `#C7FF3D`, checkmark glyph `#0A0A0A`.

### Cards & Panels
- Background `#121212`, border `1px solid #222222`, radius `8px`.
- Header section divided from the card body with a horizontal `1px solid #1A1A1A` hairline.
- Minimal padding inside cards: `16px` for high-density tool panels, `24px` for case displays.

### Command Palette (Spotlight Interface)
- Centered overlay, width `640px`, background `#121212`, border `1px solid #2A2A2A`.
- Top search input with `Geist` body-lg text and immediate list filtering.
- Selected item highlighted with background `#1A1A1A` and a left border accent of `2px solid #C7FF3D`.