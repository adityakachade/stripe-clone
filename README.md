# Stripe-style Navbar (React + Vite)

Rebuild of the Stripe “Solutions” mega menu interaction using React and CSS (no UI kits). Desktop shows a hover-triggered mega menu; mobile uses a slide-in menu with a Solutions subview.

## Stack
- React + Vite (JSX)
- CSS (custom, no UI library)
- lucide-react for icons

## Getting started
```bash
npm install
npm run dev
```
Then open the localhost URL shown in the terminal.

## Live preview
- Netlify: https://6932af427c34a6d0254bcf9c--strip-clone.netlify.app/

## Build
```bash
npm run build
```

## What’s implemented
- Desktop navbar with Products, Solutions (mega menu), Developers, Resources, Pricing, CTAs
- Solutions mega menu in a two-column grid, icons, section headers, external link indicators
- Dynamic dropdown width (not hardcoded) with subtle animation and caret
- Responsive mobile menu with Solutions subview (back navigation, CTAs)

## Notes
- Designed to visually echo stripe.com’s Solutions menu layout and hover behavior (see [stripe.com/in](https://stripe.com/in)).
- Uses only handcrafted components and CSS; no ready-made navbars.

## Shortcuts / assumptions
- Links point to placeholder paths.
- Keyboard focus management is minimal; add tabindex/aria patterns if you need full accessibility parity.

