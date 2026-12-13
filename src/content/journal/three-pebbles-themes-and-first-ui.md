---
title: "The Lazy Math of Mix-and-Match Themes: 3.9 Million Looks From 181 Pieces"
date: 2026-08-12
summary: "How wanting every theme piece to snap onto every board without clashes turned laziness into a combinatorial design problem: 181 parts multiplied into 3,936,000 looks, guarded by relative-luminance math and shape redundancy."
tags:
  - Color Math
  - Combinatorics
  - Design
readTime: "5 min read"
project: "three-pebbles"
published: true
specs:
  - label: "Combinations"
    detail: "60 palettes × 40 boards × 41 pebble shapes × 40 strikes = 3,936,000 distinct looks."
  - label: "Building Blocks"
    detail: "Only 181 orthogonal components authored once instead of per-skin assets."
  - label: "Contrast Floor"
    detail: "ITU-R BT.709 / WCAG 2.1 luminance check enforces ≥ 3:1 stone-to-board separation."
  - label: "Accessibility"
    detail: "Dual-channel stone carving guarantees distinguishability even under total monochrome."
---

I am lazy by instinct, especially when working solo on a game like [Three Pebbles](/three-pebbles/). Hand-crafting twenty fixed, bundled skins meant players would enjoy twenty looks and immediately hit a wall, while every new idea I had would require updating dozens of coupled assets.

Instead, I wanted a **combinatorial closet**. Pick any color palette, drop it onto any board surface, swap in any pebble shape, and finish with any winning-line strike style. Every dial had to work independently with zero broken pairings.

## Why Multiply Instead of Adding

The math of orthogonal axes is absurdly generous to a solo builder:

- **60** color palettes (light, dark, warm parchment, slate, ink, foliage)
- **40** board surfaces (10 architectural materials plus 30 hand-crafted scenes from Roman steps and a ship's deck to a cloister bench)
- **41** distinct stone silhouettes and carved emblems
- **40** line-of-three strike animations

Add those counts together and you only author **181** independent pieces. Multiply them across the four axes, `60 × 40 × 41 × 40`, and players get **3,936,000** distinct combinations before a single extra asset is drawn.

<figure class="figure-plate">
<svg viewBox="0 0 760 384" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four mix-and-match combination tumbler wheels feeding 3,936,000 pairings into a visual stone-on-board contrast and carving gate">
  <defs>
    <marker id="diag-ui-vis-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>
  <rect x="16" y="16" width="388" height="286" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="210" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--accent)">4 MIX-AND-MATCH TUMBLERS</text>
  <text x="210" y="54" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">181 independent parts multiply across four axes</text>
  <rect x="32" y="74" width="78" height="154" rx="6" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="71" y="99" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)" opacity="0.55">59</text>
  <rect x="30" y="122" width="82" height="58" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3" />
  <line x1="27" y1="151" x2="34" y2="151" stroke="var(--accent)" stroke-width="1.5" />
  <line x1="108" y1="151" x2="115" y2="151" stroke="var(--accent)" stroke-width="1.5" />
  <text x="71" y="147" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="14" font-weight="600" fill="var(--ink)">60</text>
  <text x="71" y="167" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" fill="var(--accent)">Palettes</text>
  <text x="71" y="210" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)" opacity="0.55">01</text>
  <text x="118" y="155" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="12" font-weight="600" fill="var(--accent)">×</text>
  <rect x="126" y="74" width="78" height="154" rx="6" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="165" y="99" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)" opacity="0.55">39</text>
  <rect x="124" y="122" width="82" height="58" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3" />
  <line x1="121" y1="151" x2="128" y2="151" stroke="var(--accent)" stroke-width="1.5" />
  <line x1="202" y1="151" x2="209" y2="151" stroke="var(--accent)" stroke-width="1.5" />
  <text x="165" y="147" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="14" font-weight="600" fill="var(--ink)">40</text>
  <text x="165" y="167" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" fill="var(--accent)">Boards</text>
  <text x="165" y="210" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)" opacity="0.55">01</text>
  <text x="212" y="155" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="12" font-weight="600" fill="var(--accent)">×</text>
  <rect x="220" y="74" width="78" height="154" rx="6" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="259" y="99" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)" opacity="0.55">40</text>
  <rect x="218" y="122" width="82" height="58" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3" />
  <line x1="215" y1="151" x2="222" y2="151" stroke="var(--accent)" stroke-width="1.5" />
  <line x1="296" y1="151" x2="303" y2="151" stroke="var(--accent)" stroke-width="1.5" />
  <text x="259" y="147" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="14" font-weight="600" fill="var(--ink)">41</text>
  <text x="259" y="167" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" fill="var(--accent)">Stones</text>
  <text x="259" y="210" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)" opacity="0.55">01</text>
  <text x="306" y="155" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="12" font-weight="600" fill="var(--accent)">×</text>
  <rect x="314" y="74" width="78" height="154" rx="6" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="353" y="99" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)" opacity="0.55">39</text>
  <rect x="312" y="122" width="82" height="58" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3" />
  <line x1="309" y1="151" x2="316" y2="151" stroke="var(--accent)" stroke-width="1.5" />
  <line x1="390" y1="151" x2="397" y2="151" stroke="var(--accent)" stroke-width="1.5" />
  <text x="353" y="147" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="14" font-weight="600" fill="var(--ink)">40</text>
  <text x="353" y="167" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" fill="var(--accent)">Strikes</text>
  <text x="353" y="210" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)" opacity="0.55">01</text>
  <rect x="32" y="246" width="356" height="38" rx="4" fill="var(--bg)" stroke="var(--accent)" />
  <text x="210" y="269" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">60 × 40 × 41 × 40 = 3,936,000 Combinations</text>
  <line x1="406" y1="158" x2="426" y2="158" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#diag-ui-vis-arrow)" />
  <rect x="432" y="16" width="312" height="286" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="588" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--accent)">VISUAL CONTRAST &amp; CARVING GATE</text>
  <text x="588" y="54" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">ITU-R BT.709 relative luminance check</text>
  <rect x="448" y="72" width="280" height="98" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="462" y="91" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--accent)">RATIO &lt; 3.0 : 1 → AUTO HALO ADDED</text>
  <rect x="462" y="104" width="96" height="52" rx="4" fill="#9E937E" stroke="var(--hairline-strong)" />
  <line x1="472" y1="130" x2="548" y2="130" stroke="#857A66" stroke-width="1.2" />
  <line x1="510" y1="112" x2="510" y2="148" stroke="#857A66" stroke-width="1.2" />
  <circle cx="487" cy="130" r="13" fill="#CFC4AE" />
  <circle cx="534" cy="130" r="13" fill="#DDD4C2" stroke="#18191B" stroke-width="2.6" />
  <text x="570" y="122" font-family="'SF Mono', Menlo, monospace" font-size="9" fill="var(--ink)">Pale stone on sand</text>
  <text x="570" y="138" font-family="'SF Mono', Menlo, monospace" font-size="8.3" fill="var(--muted)">Opposing outer ring</text>
  <text x="570" y="152" font-family="'SF Mono', Menlo, monospace" font-size="8.3" fill="var(--muted)">restores silhouette</text>
  <rect x="448" y="184" width="280" height="102" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="462" y="203" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--ink)">RATIO ≥ 3.0 : 1 · P1 vs P2 CARVING</text>
  <rect x="462" y="216" width="96" height="54" rx="4" fill="#2B3036" stroke="var(--hairline-strong)" />
  <line x1="472" y1="243" x2="548" y2="243" stroke="#3E454E" stroke-width="1.2" />
  <line x1="510" y1="224" x2="510" y2="262" stroke="#3E454E" stroke-width="1.2" />
  <circle cx="487" cy="243" r="14" fill="#16181A" stroke="#9AA4AE" stroke-width="1.4" />
  <circle cx="487" cy="243" r="4" fill="#9AA4AE" />
  <circle cx="534" cy="243" r="14" fill="#E6E2D8" />
  <circle cx="534" cy="243" r="9.5" fill="none" stroke="#2B3036" stroke-width="1.5" />
  <circle cx="534" cy="243" r="3" fill="#2B3036" />
  <text x="570" y="233" font-family="'SF Mono', Menlo, monospace" font-size="8.8" fill="var(--ink)">P1: recessed emblem</text>
  <text x="570" y="249" font-family="'SF Mono', Menlo, monospace" font-size="8.8" fill="var(--ink)">P2: inner rim ring</text>
  <text x="570" y="265" font-family="'SF Mono', Menlo, monospace" font-size="8.3" fill="var(--accent)">Distinct even in B&amp;W</text>
  <rect x="16" y="318" width="728" height="50" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="380" y="347" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" fill="var(--ink)">L = 0.2126R + 0.7152G + 0.0722B · Every pairing verified by color math, zero manual QA</text>
</svg>
<figcaption>Figure 1: Four independent axis tumblers multiply 181 hand-built pieces into 3.9 million themes, each passed through a contrast halo and dual-carving readability gate.</figcaption>
</figure>

## The Catch: Random Combinations Can Vanish

The moment you let a pale cream pebble land on a sunlit sand board, or pick two warm stones under a sunset palette, aesthetics fight clarity. Checking 3.9 million combinations by eye is impossible. Even testing 1% of them would take weeks. Squinting at 39,000 pale pebbles on sand backgrounds also sounded like a fast way to book an emergency optometrist visit.

So I stopped testing combinations with eyes and solved the problem with color math instead.

## Perceptual Luminance and Contrast Math

Human eyes do not weight red, green, and blue light equally; our cones are far more sensitive to green than blue. Standard relative luminance captures this response after linearizing gamma-encoded sRGB channels:

<div class="spec-box" style="margin: 14px 0;">
<div class="spec-list" style="grid-template-columns: 1fr;">
<div><strong>Relative Luminance:</strong> <code>L = 0.2126 × R + 0.7152 × G + 0.0722 × B</code></div>
</div>
</div>

Using `L`, the WCAG 2.1 contrast ratio between any stone (`L₁`) and the board behind it (`L₂`, ordered `L₁ >= L₂`) is:

<div class="spec-box" style="margin: 14px 0;">
<div class="spec-list" style="grid-template-columns: 1fr;">
<div><strong>Contrast Ratio:</strong> <code>C = (L₁ + 0.05) / (L₂ + 0.05)</code> &nbsp;·&nbsp; target <code>C >= 3.0</code></div>
</div>
</div>

Every pairing runs through this check automatically. If a stone's foreground silhouette falls below a **3:1** contrast ratio against a busy texture or textured mid-tone surface, the board wraps that piece in an opposing dark or light halo rim derived directly from max-contrast polarity (`L <= 0.179` luminance threshold, choosing crisp dark or bright ink rather than guessing brightness heuristically).

Text labels obey the exact same strict math: an automated audit checks every palette foreground/background pair to guarantee clear legibility without muddiness.

## Beyond Color: Redundant Encoding and Drawing Order

Color contrast alone still fails under certain forms of color vision deficiency when Player 1 and Player 2 choose adjacent warm tones. Inspired by perceptual research on color-blind-safe interfaces, the system refuses to rely on hue alone:

- **Structural carving differences:** Every single stone emblem encodes ownership through geometry as well as color. Player 1 stones carry recessed dark-centered glyphs; Player 2 stones flip to light-accented carving framed by a subtle inner rim ring. Even if you strip 100% of color away, you can still tell who owns every intersection in half a glance.
- **Spatial layering by rule:** A bright laser, gold arc, or ink slash celebrating three-in-a-row looks exciting until it paints *over* the pebbles and hides a legal capture. Strikes are strictly anchored underneath the stone layer, so every board piece keeps crisp edges mid-celebration.

The result feels effortless precisely because four small orthogonal rules work harder than a mountain of bespoke artwork ever could.

## References &amp; Further Reading

- W3C Recommendation (2018), [*Web Content Accessibility Guidelines (WCAG) 2.1: Relative Luminance &amp; Contrast Ratio*](https://www.w3.org/TR/WCAG21/#dfn-relative-luminance).
- International Telecommunication Union, [*Recommendation ITU-R BT.709: Parameter Values for the HDTV Standards for Production and International Programme Exchange*](https://www.itu.int/rec/R-REC-BT.709) (primary colorimetric weights `0.2126 R + 0.7152 G + 0.0722 B`).
- M. Okabe &amp; K. Ito (2008), [*Color Universal Design (CUD): How to make figures and presentations that are friendly to Colorblind People*](https://jfly.uni-koeln.de/color/) (redundant visual encoding beyond color alone).
