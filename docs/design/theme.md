# Theme

The owner's theme, given on 26 December 2026, including the round fifteen changes and revised input boundaries (Q1183 to Q1198). It replaces the colours and corners chosen earlier (Q726, Q727, Q729). The names are the ones [shadcn/ui](https://ui.shadcn.com/docs/theming) uses.

```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.54 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.55 0.22 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.63 0 0);
  --ring: oklch(0.64 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --radius: 0rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.64 0 0);
  --needs-you: oklch(0.52 0.105 70);
  --working: oklch(0.52 0.16 258);
  --done: oklch(0.52 0.13 150);
  --added: oklch(0.965 0.035 150);
  --removed: oklch(0.96 0.018 20);
  --added-word: oklch(0.94 0.055 150);
  --removed-word: oklch(0.945 0.026 20);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(0.56 0 0);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.922 0 0);
  --sidebar-primary-foreground: oklch(0.205 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);
  --needs-you: oklch(0.8 0.15 80);
  --working: oklch(0.72 0.14 250);
  --done: oklch(0.75 0.16 150);
  --added: oklch(0.23 0.045 150);
  --removed: oklch(0.23 0.05 20);
  --added-word: oklch(0.3 0.065 150);
  --removed-word: oklch(0.31 0.085 20);
}
```

## What changed from the theme as given

| Variable | Given | Now | Why |
|---|---|---|---|
| `--muted-foreground`, light | `oklch(0.556 0 0)` | `oklch(0.54 0 0)` | Grey text on a hovered row |
| `--ring` and `--sidebar-ring`, light | `oklch(0.708 0 0)` | `oklch(0.64 0 0)` | Focus ring too faint |
| `--destructive`, light | `oklch(0.577 0.245 27.325)` | `oklch(0.55 0.22 27.325)` | Red text on a hovered row |
| `--input`, light | `oklch(0.922 0 0)` | `oklch(0.63 0 0)` | Field edges on page and hover |
| `--input`, dark | `oklch(1 0 0 / 15%)` | `oklch(0.56 0 0)` | Field edges on dark hover |
| `--sidebar-primary`, dark | `oklch(0.488 0.243 264.376)` | `oklch(0.922 0 0)` | Blue means Working |
| `--sidebar-primary-foreground`, dark | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | Readable on the new grey |
| `--radius` | `0` | `0rem` | A plain 0 breaks CSS calculations |

The last seven variables in each block are new. Failed and Full access use `--destructive`.

## Measured contrast of the theme as given

d7code promises WCAG AA (Q67): 4.5 for text, 3 for focus rings and the edges of controls.

| | Light | Dark |
|---|---|---|
| Text on the background | 19.8 | 19.0 |
| Grey text on the background | 4.7 | 7.6 |
| Grey text on a hovered row | **4.3** | 5.8 |
| Red text on a hovered row | **4.4** | 5.2 |
| Focus ring on a hovered row | **2.4** | 3.2 |
| Edge of a field on the background | **1.3** | **1.5** |

Bold numbers are below the promise.

## Code colours

Lowest contrast of any code colour on the light background, for 11 light themes that come with Shiki. Tested on one TypeScript sample.

| Theme | Lowest contrast |
|---|---|
| GitHub Light High Contrast | 6.1 |
| GitHub Light Default | 5.4 |
| Light Plus | 4.6, but 4.0 on removed lines |
| The other eight | 1.8 to 3.5 |

On the dark background, GitHub Dark Default reaches 6.8.

## Current acceptance rules

The measurements above describe the original samples, not certification. For neutral OKLCH colors, use relative luminance L³. The input edge against `--accent` is now 3.21:1 in light and 3.25:1 in dark (round only for display). Keep muted text, status text, input edges and focus rings off inline diff fills. Use an opaque background or the full foreground for contrast. On any failed syntax pair, fall back to plain readable text.

- `--radius: 0rem` applies to surfaces and controls. Preserve Q1190’s status dots, working ring and radio circles. Show focus independently from the selected-row bar.
- High contrast uses pure black and white, solid boundaries and a 3 px offset focus indicator. Respect forced colors. Reverse foreground and background for selection. Signs and named states remain in monochrome.
- Supply both line and word tokens for green/red and blue/orange diffs. Use the existing lightness values, change hue and reduce chroma to stay in gamut. Keep `+` and `−` in every palette. Validate ANSI normal/bright foregrounds against terminal, inverse and selection surfaces.
- Test light, dark, high contrast and imported tokens on actual hover, focus, selected, disabled, warning and nested surfaces. Ordinary text must reach 4.5:1 and required boundaries 3:1 without rounding. Reject unsafe theme substitutions before applying. This includes actual language tokens over diffs. Test 100%, 125%, 150% and 200% scaling.
