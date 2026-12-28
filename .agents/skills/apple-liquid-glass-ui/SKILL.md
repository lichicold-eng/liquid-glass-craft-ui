---
name: apple-liquid-glass-ui
description: >-
  Build polished Apple Liquid Glass style React web apps and interactive component showcases
  using curated open-source React libraries, 3-tier translucent glass hierarchy, SVG rim
  refraction, curved pill geometry, and GPU-accelerated spring animations. Use when the user
  asks for an Apple / macOS / iOS Liquid Glass UI, a high-craft React component showcase,
  or smooth frosted-glass web design without hand-rolling complex UI primitives.
---

# Apple Liquid Glass UI & Craft Web Design

Use this skill to design and build refined, Apple-inspired **Liquid Glass** web applications and interactive showcases in React + Tailwind CSS. It combines curated open-source UI libraries with a disciplined optical glass hierarchy, curved geometry, silent in-place micro-interactions, and 120fps GPU animations.

## 1. Library-First Principle (Do Not Hand-Roll Primitives)

Never build complex interactive primitives from scratch when battle-tested headless libraries exist. Install and skin these with the Liquid Glass system:

| Need | Recommended Library |
|---|---|
| Notifications / Inline Stacks | `sonner` (or inline stacked cards when zero floating popups are desired) |
| Command Palette (`⌘K`) | `cmdk` |
| OTP / Verification Code | `input-otp` |
| Carousel / Gallery | `embla-carousel-react` |
| Drag & Drop Sorting | `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities` |
| Calendar / Date Range | `react-day-picker` + `date-fns` |
| File Upload / Dropzone | `react-dropzone` |
| Data Tables | `@tanstack/react-table` |
| Tooltips / Popovers | `@floating-ui/react` |

> Prefer React 18 (`react@18.3.1`) with Vite + Tailwind CSS v4 when combining many headless UI libraries to avoid peer-dependency friction.

## 2. Three-Tier Liquid Glass Material Hierarchy

Never stack multiple heavy `backdrop-filter: blur()` panels inside each other—that causes muddy, washed-out gray surfaces. Strictly separate visual depth into 4 layers:

- **Layer 0 — Organic Silk Wallpaper**: Use multi-stop radial gradients plus 2 slow-drifting silk light orbs (`blur-[130px]`). Glass only looks luminous over rich tonal depth (e.g., Sequoia Blue, Sunset Aurora, VisionOS Violet, Midnight Graphite).
- **Layer 1 — Primary Floating Window (`.liquid-glass-panel`)**: Dark translucent glass (`rgba(24,26,34,0.48)`), `backdrop-filter: blur(32px) saturate(190%)`, crisp `0.5px` inset top highlight, deep ambient shadow.
- **Layer 2 — Inner Content Surface (`.liquid-glass-card`)**: Clean low-opacity surface (`rgba(255,255,255,0.075)`) with `1px solid rgba(255,255,255,0.14)`—no nested heavy blur.
- **Layer 3 — Floating Dock & Pills (`.liquid-glass-pill`)**: Higher-translucency glass enhanced with an SVG convex-bezel `feDisplacementMap` filter for subtle optical rim refraction.

For reusable CSS variables, SVG displacement filter code, and component templates, read [references/liquid-glass-patterns.md](./references/liquid-glass-patterns.md).

## 3. Strict Visual Craft & Pitfall Checklist

Apply these rules proactively to avoid common "AI demo" visual flaws:

1. **No giant cursor spotlight**: Never render a large radial white circle following the mouse across card content. Restrict cursor-tracking highlights strictly to a `1.5px` border rim using `mask-composite: exclude` (or disable on inner cards).
2. **Zero intrusive toast popups**: Do not fire floating toast notifications for routine actions (wallpaper switch, copy command, drag reorder, toggle controls). Use quiet, in-place tactile feedback instead (copy icon turns green check, booking CTA turns `#30d158` confirmed pill, toolbar toggles active state).
3. **Curved geometry consistency**: Eliminate harsh rectangular blocks that clash with rounded glass:
   - Calendar range days (start, middle, end) must all use circular/curved pills (`border-radius: 9999px`) with zero sharp rectangular connectors.
   - Use generous radii (`rounded-[28px]`–`rounded-[32px]` for panels, `rounded-full` for buttons, pills, and Dock).
4. **No fake OS chrome clutter**: Omit decorative brand logos (never use private-use glyphs like `` that render as missing boxes on Windows) and omit non-functional traffic-light dots unless explicitly requested.
5. **High-contrast scrims on overlays**: Floating overlays (Control Center, Spotlight modal, Popovers) must use a darker frosted scrim (`bg-zinc-950/82 backdrop-blur-3xl`) so underlying bright buttons never bleed through.
6. **Prevent header wrapping**: Keep toolbar pills single-line with `shrink-0 whitespace-nowrap` and flex/absolute-centered titles instead of cramped equal-width grids.

## 4. Silky 120fps GPU Animation Rules

- **Animate GPU-composited properties only**: Use `transform: translate3d(...)`, `scale(...)`, and `opacity` with Apple's smooth deceleration curve `cubic-bezier(0.22, 1, 0.36, 1)`. Avoid animating `filter: blur()` during transitions.
- **Sliding Segmented Control**: Replace abrupt tab/filter switches with a shared `<SegmentedControl />` whose active pill glides smoothly via `translate3d(${activeIndex * 100}%, 0, 0)`.
- **Directional Stage Transitions**: Track previous vs. next index to slide content gently from right (`stage-slide-next`) or left (`stage-slide-prev`).
- **Wave-Magnify Dock**: Compute per-icon magnification along a cosine distance curve (`cos((dist / maxDist) * PI / 2)`) using `translate3d` + `scale` + subtle horizontal margin expansion, and set `allowOverflow` on the Dock glass container so floating labels above icons are never clipped.

## 5. Showcase Architecture Pattern

For multi-component showcases or studios, combine:
- **Stage / Overview Dual Mode**: A focused single-component stage for deep interaction, plus a balanced 3×3 frosted glass Overview grid to browse all modules at a glance.
- **Inline Code Inspector (`</>`)**: A header toggle that smoothly swaps the live demo for a concise, copy-ready usage snippet.
- **Unified Accent System**: Use Apple System Blue (`#0a84ff`) for primary actions, active calendar dates, and active table sort headers; use `#30d158` for quiet completion states.

## 6. Verification Workflow

After implementing or refining the UI:
1. Run `npm run build` (`tsc --noEmit && vite build`) to confirm zero TypeScript or bundling errors.
2. Inspect the live page in a browser across key states (default view, calendar range, overlays, Dock hover, Overview grid) and verify:
   - 0 console errors;
   - Crisp text contrast over every wallpaper;
   - No clipped tooltips, wrapped header pills, or overlapping Dock icons.
