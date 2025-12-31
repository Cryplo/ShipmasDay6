# Burn Letter

A quiet web experience for letting go of something you no longer wish to carry into the New Year.

## The Idea

Some things are better released than kept. Burn Letter offers a private, symbolic space to write down what weighs on you—then watch it gently disappear.

Write a note. Burn it. That's all.

Nothing is saved. Nothing is tracked. The experience is complete in under a minute.

## How It Works

1. You see a calm, empty page with a single prompt: *"What are you ready to let go of?"*
2. Write freely into the paper
3. When you're ready, click **Burn**
4. The paper darkens, curls slightly, and your words fade away
5. You're left with quiet emptiness

No confirmation dialogs. No undo. No restart button.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

Push to GitHub and import into [Vercel](https://vercel.com/new). No configuration needed.

## Design Principles

- **Restraint over novelty**: No flashy animations, neon gradients, or dramatic effects
- **Intentional motion**: The burn animation is slow and physically grounded, not theatrical
- **Privacy by design**: No backend, no analytics, no persistence. Your words exist only in your browser, briefly
- **Accessibility**: Keyboard navigable, respects `prefers-reduced-motion`, clear contrast

## Technical Notes

- Next.js 14+ with App Router
- TypeScript
- Tailwind CSS
- No external UI libraries
- No backend dependencies
- Single page application

## Intent

This project exists to give someone a small, private moment of release. It's not a productivity tool or a journaling app. It's a one-time ritual.

Do less. Do it well.

---

*Built for Shipmas 2025*
