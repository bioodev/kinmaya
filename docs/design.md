# Unified Style Guide

## Layout
- Use a **3‑column grid** for desktop (5 columns for larger screens, 2 for tablets, 1 for mobile).
- Container width: `max-w-7xl` (≈1280 px) for all main views.
- Consistent spacing: `gap-4` between grid items, `p-6` padding inside cards.

## Typography
- Headings: **Playfair Display** – `text-2xl` (desktop), `text-xl` (tablet), `text-lg` (mobile).
- Body: **Poppins** – base `text-sm`, secondary `text-xs`.
- Use `font-medium` for labels, `font-bold` for titles.

## Colors & Theme
- Primary: `#4F46E5` (indigo). Secondary: `#10B981` (emerald).
- Light/Dark mode via Tailwind `dark:` utilities.
- No hover zoom; use `hover:underline` or subtle `bg-primary/10` background changes.

## Components
- **Cards**: `rounded-lg border bg-card shadow-sm`.
- **Buttons**: `px-3 py-1.5 text-sm font-medium rounded transition-colors` with `bg-primary` / `bg-secondary` variants.
- **Icons**: Use `lucide-react`, size `w-5 h-5`, color `text-primary`.
- **Navbar**: Glassmorphism (`backdrop-blur`), compact on tablet, hamburger on mobile.

## Interaction States
- Focus: `focus:ring-2 focus:ring-primary`.
- Disabled: `opacity-50 cursor-not-allowed`.
- Animations: only `transition-colors` and `transition-shadow`.

## Accessibility
- Ensure sufficient contrast (WCAG AA).
- All interactive elements have unique `id`/`aria-label`.

## Naming Conventions
- Files: PascalCase for components (`MyComponent.tsx`).
- CSS classes: Tailwind utility‑first, avoid custom CSS unless needed.

---
*This guide is applied to `DailySync`, `Explorador` (DreamspellCalculator), and `Advanced` (NatalChart) views.*
