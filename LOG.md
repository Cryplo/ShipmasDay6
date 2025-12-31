# Claude Code Run - 2025-12-30T23:19:34.514123

**Exit code:** 0

## Output

```
I've completed **Burn Letter** - a minimal, meditative web experience for letting go of something before the New Year.

## What I Built

A single-page experience with:

1. **Calm, empty interface** - Warm neutral background (#faf9f7), EB Garamond serif font, centered layout
2. **Simple prompt** - "What are you ready to let go of?" in muted gray
3. **Paper-like textarea** - Subtle shadow, clean styling, feels like writing on paper
4. **Burn button** - Appears only after text is entered, gentle fade-in animation
5. **Tasteful burn animation**:
   - Paper darkens from bottom to top with warm ember tones
   - Subtle 3D curl effect using CSS perspective
   - Text fades, blurs, and drifts upward
   - Thin ember glow line at the burn edge
   - ~3.5 second duration - slow and intentional
6. **Final empty state** - Quiet warmth with barely-visible ember glow pulsing in center
7. **Accessibility** - Keyboard navigable (Cmd/Ctrl+Enter to burn), `prefers-reduced-motion` respected, proper ARIA labels

## Key Files

- `src/app/page.tsx` - Main component with all logic
- `src/app/globals.css` - Custom CSS variables and keyframe animations
- `src/app/layout.tsx` - App metadata
- `README.md` - Documentation

## To Run

```bash
cd burn-letter
npm install
npm run dev
```

The design follows the constraint of restraint - no flashy effects, no gradients, no emojis, no excess. Just a quiet moment to release something and watch it disappear.

```

