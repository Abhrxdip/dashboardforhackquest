Here's your complete **Figma design prompt** — ready to paste into Figma AI, a designer brief, or a design agency handoff:

---

# 🎮 HackQuest — Figma Design Prompt

---

## PROJECT OVERVIEW
Design a **full-page dark gaming UI** for **HackQuest**, a gamified hackathon platform built on Solana. The aesthetic blends cinematic neon-gaming (betfrom-style) with clean tech dashboards (ecomflow-style) and a detailed player profile layout (similar to game character stat screens). The result should feel like a cross between a crypto trading dashboard and a AAA game HUD.

---

## CANVAS SETUP
- **Frame size:** 1440 × 5200px (desktop, full scroll page)
- **Grid:** 12-column, 120px margins, 24px gutter
- **Color mode:** Dark only
- **Radius tokens:** 8px (small), 12px (medium), 16px (large), 24px (pill)

---

## COLOR STYLES (define as Figma color tokens)

| Token Name | Hex | Usage |
|---|---|---|
| `bg/primary` | `#050A05` | Page background |
| `bg/secondary` | `#080D08` | Section backgrounds |
| `bg/card` | `rgba(0,255,65,0.04)` | Card fill |
| `neon/primary` | `#00FF41` | Primary accent, XP, glow |
| `neon/secondary` | `#39FF14` | Headline glow |
| `neon/dim` | `rgba(0,255,65,0.12)` | Card borders |
| `accent/orange` | `#FF6B00` | Trophy, win%, bar accents |
| `accent/purple` | `#7B2FFF` | Quest badges, innovation bar |
| `accent/gold` | `#FFD700` | Rank #1, podium, legendary NFT |
| `text/primary` | `#E8F5E8` | Body text |
| `text/muted` | `#4A6A4A` | Labels, secondary info |
| `text/dark` | `#2A3A2A` | Dividers, subtle borders |

---

## TYPOGRAPHY STYLES

| Style Name | Font | Weight | Size | Letter Spacing | Usage |
|---|---|---|---|---|---|
| `Display/Hero` | Orbitron | Black 900 | 96px | -2px | Hero title "hackquest" |
| `Display/Ghost` | Orbitron | Black 900 | 140px | 10px | Background ghost text |
| `Heading/Section` | Orbitron | Bold 700 | 28px | 1px | Section titles |
| `Heading/Panel` | Orbitron | Bold 700 | 18px | 1px | Panel titles (PROGRESS) |
| `Heading/Player` | Orbitron | Black 900 | 32px | -1px | Player name |
| `Stat/Number` | Orbitron | Bold 700 | 24px | 0 | XP/rank numbers |
| `Mono/Label` | Share Tech Mono | Regular 400 | 11px | 3px | Section labels, tags |
| `Mono/Small` | Share Tech Mono | Regular 400 | 10px | 1px | Quest names, timestamps |
| `Body/Default` | Outfit | Regular 400 | 15px | 0.5px | Body text |
| `Body/Strong` | Outfit | SemiBold 600 | 15px | 0.5px | Player names, emphasis |
| `Body/Small` | Outfit | Regular 400 | 12–13px | 0.5px | Subtitles, card text |

---

## COMPONENT LIBRARY

### 🔷 Navbar
- **Height:** 68px
- **Background:** `#050A05` at 85% opacity + backdrop blur effect notation
- **Border bottom:** 1px, `neon/dim`
- **Left:** HQ monogram logo (36×36px, `neon/primary` fill, 8px radius, Orbitron 14px bold) + "HACKQUEST" wordmark (Orbitron 16px, 700, `neon/primary`, 2px letter spacing)
- **Center nav links:** `Quests · Leaderboard · Achievements · Activity` — Outfit 14px, 500 weight, `text/muted`, hover state = `neon/primary`
- **Right:** "⚡ Connect Phantom" pill button (transparent bg, 1px `neon/dim` border, 20px radius, `neon/primary` text) + Player chip (avatar circle 28px + name text, `bg/card` fill, 1px `neon/dim` border, 20px radius)

---

### 🔷 Hero Section — Frame: 1440 × 900px

**Background layers (bottom to top):**
1. Solid fill `#050A05`
2. Radial gradient ellipse: 80% width, center position, `rgba(0,255,65,0.08)` → transparent (70% stop)
3. Two secondary radial gradients: bottom-left `rgba(0,255,65,0.04)`, top-right `rgba(123,47,255,0.06)`
4. Particle dots layer: ~120 tiny circles (1–3px), `neon/primary` and `accent/purple` at 10–50% opacity, scattered randomly

**Ghost text:** "HACKQUEST" — Display/Ghost style, `rgba(0,255,65,0.04)`, centered, `y=136px`

**Live badge:** Pill shape, `rgba(0,255,65,0.08)` fill, 1px `rgba(0,255,65,0.2)` border, 20px radius. Contents: 6px circle dot (`neon/primary`, pulsing) + "🟢 LIVE EVENT · 14 HOURS REMAINING" in Mono/Label

**Hero headline:** "hack**quest**" — Display/Hero 96px, lowercase. "hack" = white `#FFFFFF`, "quest" = `neon/primary` with outer glow effect (40px spread, `rgba(0,255,65,0.5)`)

**Subheadline:** "Turn your code into conquest. The hackathon meta-game on Solana." — Body/Default, `text/muted`, max-width 500px, centered

**CTA row:** Two buttons side by side, 16px gap
- Primary: `neon/primary` fill, `#050A05` text, Outfit 15px 700, 14px/32px padding, 30px radius
- Ghost: transparent fill, 1px `neon/dim` border, `text/primary`, same sizing

**Feature cards row** (4 cards, auto layout, 12px gap):
Each card: `bg/card` fill, 1px `neon/dim` border, 12px radius, 12px/20px padding, horizontal auto layout 10px gap
- Icon square: 32×32px, 8px radius, colored fill per type (green/orange/purple/green)
- Label: Body/Strong 13px + Sub: Body/Small 11px `text/muted`
- Content: `⚡ Live XP System`, `🏆 NFT Achievements`, `🌐 Solana Powered`, `📡 Real-time Feed`

**Stats bar:** Full width, top+bottom 1px `neon/dim` border, flex row, 3rem gaps
- 4 items: `stat-num` (Orbitron 28px 700 `neon/primary`) + `stat-label` (Mono/Label `text/muted`)
- Values: `247 HACKERS · 1,840 QUESTS DONE · 312 NFTS MINTED · 48h HACKATHON`

---

### 🔷 Player Dashboard — Frame: 1440 × 700px

**3-column grid:** `320px | 1fr | 300px`, 24px gap

**Left Panel** (`bg/card`, 1px `neon/dim`, 16px radius, 24px padding):
- Player name: Heading/Player, white
- Player title: Mono/Small, `text/muted`, 2px letter-spacing, uppercase
- XP row: 3 badge blocks side by side (12px radius, `rgba(neon,0.1)` bg, matching border)
  - XP badge: green — "1,240" Stat/Number + "XP ON ACCOUNT" Mono/Label
  - Rank badge: gold — "#7" + "GLOBAL RANK"
  - NFT badge: purple — "12" + "NFT BADGES"
- Stat bars × 5: Each has label row (icon + name left, value right) + 6px track with colored fill
  - `⚔️ BUILD SPEED` 78% — green gradient bar
  - `🛡️ CODE QUALITY` 85% — green gradient bar
  - `🔮 INNOVATION` 62% — purple gradient bar
  - `❤️ COLLABORATION` 91% — orange gradient bar
  - `📋 DOCUMENTATION` 54% — green gradient bar
- Mini sparkline chart section (top border divider): label + "**+340 XP**" Stat/Number `neon/primary` + "▲ +0.94%" + SVG green polyline on transparent background

**Center Panel** (`bg/card`, 1px `neon/dim`, 16px radius, overflow hidden):
- Currency chips top-right: "◆ 420" (neon) + "● 37,300" (gold) — pill chips, dark semi-transparent bg
- Avatar area 340px tall: radial glow at bottom center, geometric avatar silhouette (head circle + body rect, green glowing borders), 3 floating colored dot particles
- NFT badge strip at bottom: flex-wrap row of pill badges in purple/gold/green colorways

**Right Panel** (same card style):
- "PROGRESS" heading: Heading/Panel
- 8 progress items stacked (10px gap each):
  - Quest name: Mono/Small `text/muted`
  - Level: Orbitron 11px 700 `neon/primary`
  - 5px track with fill %: FEATURE BUILD 75%, DEPLOYMENT 100%, DOCUMENTATION 40%, PITCH READY 20%, BUG FIXES 88%, DEMO VIDEO 15%, HELP TEAMMATES 95%, SOLANA INTEGRATION 60%
- Trophy section (top border divider): trophy icon + "29.70%" Orbitron 18px `accent/orange` + "WIN PERCENTAGE" Mono/Label + "▲ +1.22%" change tag + orange sparkline SVG

---

### 🔷 Leaderboard Section — Frame: 1440 × 780px

**2-column grid:** `1fr | 340px`

**Left: Leaderboard Panel** (`bg/card`, 16px radius):
- Podium display (bottom-aligned flex row, gold in center):
  - Position 2 (left): 52px avatar circle silver border, name, XP, 56px block
  - Position 1 (center): 64px avatar circle gold border + glow, name, XP, 80px block
  - Position 3 (right): 52px avatar circle bronze border, name, XP, 40px block
  - Blocks: rounded-top rect with matching subtle gradient fill, position number in large faded text
- Ranked rows × 7 (8px gap, 10px radius each):
  - Rank (Orbitron 13px 700) | Avatar circle | Name + quest subtitle | XP (Orbitron 14px `neon/primary`) | Move indicator (▲ green / ▼ red / — muted)
  - Row #7 "alex_dev (you)": highlighted with green border + `rgba(0,255,65,0.06)` background

**Right: Live Feed Panel** (`bg/card`, 16px radius, 24px padding):
- Header: 8px live dot (`neon/primary`, pulse annotation) + "LIVE FEED" Heading/Panel
- 8 feed items (10px gap):
  - Icon square 28×28px (8px radius, colored bg)
  - Text: Body/Small — `[bold name]` + action description + `.accent` colored quest name
  - Timestamp: Mono/Small `text/dark` right-aligned

---

### 🔷 NFT Achievement Gallery — Frame: 1440 × 380px

Horizontal scroll row of 8 cards (180px wide, 16px radius, `bg/card`, 1px `neon/dim`):

Each card (center-aligned vertical layout, 24px padding):
- Large emoji icon 36px
- NFT name: Body/Strong 13px
- Rarity pill: 10px Mono font, colored bg+border+text
  - LEGENDARY: gold palette
  - EPIC: purple palette
  - RARE: blue palette
- Solana note: Mono/Small `text/muted` — "SOL · Minted" or "Locked · N quests"
- Last card: dashed border, 40% opacity (locked state)

Hover state on all cards: border → `rgba(0,255,65,0.4)`, `translateY(-4px)`, subtle green box shadow

---

## EFFECTS & ANNOTATIONS

| Element | Effect | Value |
|---|---|---|
| Hero title "quest" | Drop Shadow (as glow) | 0 0 40px `rgba(0,255,65,0.5)` |
| Live badge dot | Pulse animation annotation | 1.5s infinite opacity 1→0.3 |
| Primary CTA button :hover | Box shadow | 0 0 30px `rgba(0,255,65,0.5)` |
| XP stat bars | Fill animation | 0→target width, 1s ease, 300ms delay |
| Navbar | Backdrop blur | 12px |
| Player avatar chip | Border glow | 0 0 8px `rgba(0,255,65,0.3)` |
| NFT card :hover | Transform + shadow | translateY(-4px), 0 8px 24px `rgba(0,255,65,0.1)` |
| Leaderboard "you" row | Border highlight | `rgba(0,255,65,0.4)` 1px |

---

## SPACING SYSTEM
- Section padding: `64px top/bottom, 160px left/right`
- Card padding: `24px`
- Component gap (large): `24px`
- Component gap (medium): `12px`
- Component gap (small): `8px`
- Bar/input height: `6px (stat), 5px (progress)`

---

## PROTOTYPE NOTES
- Leaderboard rows: animate position swap every ~4s (Smart Animate)
- Feed items: slide in from right with fade (300ms, ease-out)
- Particle canvas: notation only — implement in code
- Sparklines: draw as vector polylines with colored strokes + subtle fill below line
- Locked NFT card: 40% opacity group

---

Paste this into a Figma AI prompt, share with a designer, or use as a structured component-by-component build guide. Every token, spacing value, and layout rule matches the generated HTML exactly.