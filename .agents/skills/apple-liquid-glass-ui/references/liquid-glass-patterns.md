# Liquid Glass Implementation Patterns

Reusable technical patterns extracted for `apple-liquid-glass-ui`.

## 1. Border-Only Specular Rim (No Big Cursor Halo)

```tsx
<div
  className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1.5px] transition-opacity duration-300"
  style={{
    opacity: rim.opacity,
    background: `radial-gradient(220px circle at ${rim.x}% ${rim.y}%, rgba(255,255,255,0.75), transparent 70%)`,
    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
    WebkitMaskComposite: 'xor',
    maskComposite: 'exclude',
  }}
/>
```

## 2. SVG Convex-Bezel Displacement Map (Optical Rim Refraction)

Generate a 256×256 PNG data URL on mount where R = X offset and G = Y offset (128 = neutral), bending only near the outer squircle rim (`dist > 0.72`), then feed it to `<feImage>` + `<feDisplacementMap scale="13" />` and reference via CSS:

```css
.liquid-glass-pill {
  backdrop-filter: url(#apple-liquid-pill) blur(24px) saturate(210%) brightness(1.08);
  -webkit-backdrop-filter: blur(24px) saturate(210%) brightness(1.08);
}
```

> Browsers that do not support `backdrop-filter: url(...)` automatically fall back to crisp frosted glass (`blur` + `saturate`).

## 3. Three-Tier Glass CSS Variables

```css
:root {
  --glass-blur: 32px;
  --glass-border: 0.24;
  --apple-blue: #0a84ff;
}

/* Density presets toggled via data-glass-density on root */
[data-glass-density="crystal"] { --glass-blur: 16px; --glass-border: 0.30; }
[data-glass-density="frosted"] { --glass-blur: 48px; --glass-border: 0.28; }

.liquid-glass-panel {
  background: linear-gradient(160deg, rgba(28,30,38,0.52) 0%, rgba(20,22,28,0.44) 100%);
  backdrop-filter: blur(var(--glass-blur)) saturate(190%) brightness(1.04);
  box-shadow: inset 0 0.5px 0 rgba(255,255,255,0.45), 0 32px 80px -20px rgba(0,0,0,0.62);
  border: 1px solid rgba(255,255,255,var(--glass-border));
}

.liquid-glass-card {
  background: rgba(255,255,255,0.075);
  border: 1px solid rgba(255,255,255,0.14);
}
```

## 4. Curved Calendar Range Pills (React DayPicker v9)

Avoid sharp rectangular range middle blocks; style every selected day as a soft circular pill:

```css
.rdp-apple .rdp-day { padding: 2px; }
.rdp-apple .rdp-day_button { border-radius: 9999px !important; border: none !important; }
.rdp-apple .rdp-range_middle,
.rdp-apple .rdp-range_start,
.rdp-apple .rdp-range_end { background: transparent !important; }

.rdp-apple .rdp-range_middle .rdp-day_button {
  background-color: rgba(10, 132, 255, 0.24) !important;
  color: #ffffff !important;
}

.rdp-apple .rdp-range_start .rdp-day_button,
.rdp-apple .rdp-range_end .rdp-day_button,
.rdp-apple .rdp-selected:not(.rdp-range_middle) .rdp-day_button {
  background-color: #0a84ff !important;
  color: #ffffff !important;
  box-shadow: 0 4px 14px rgba(10, 132, 255, 0.48);
}
```

## 5. GPU-Only Spring Keyframes

```css
@keyframes stageSlideNext {
  0% { opacity: 0; transform: translate3d(18px, 0, 0) scale(0.988); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

.stage-slide-next {
  animation: stageSlideNext 340ms cubic-bezier(0.22, 1, 0.36, 1) both;
  will-change: transform, opacity;
}
```

## 6. Sliding Segmented Control Pattern

Use a CSS grid with `gridTemplateColumns: repeat(N, minmax(0, 1fr))` and an absolute sliding glass thumb moved via:

```tsx
style={{
  width: `calc((100% - 8px) / ${count})`,
  transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
}}
```
