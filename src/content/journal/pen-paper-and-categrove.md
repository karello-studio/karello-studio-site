---
title: "Ink on Paper: How Building a Zen Word World Spawned an Entire Offline Ecosystem"
date: 2026-11-08
summary: "Channeling a quieter, heavier season and missing an orange cat into a Japanese zen ink-on-paper world for a childhood pen-and-paper game, and how Categrove branched into MLink Octo, zero-trust pack updates, and the standalone Wordsets engine."
tags:
  - Design
  - Origin
  - Offline
readTime: "4 min read"
project: "categrove"
published: true
specs:
  - label: "Aesthetic"
    detail: "Japanese zen ink-on-paper world with soft calm space and no arcade clutter."
  - label: "Companion"
    detail: "An orange-and-white cat drawn from life with quiet, one-off reactions."
  - label: "Gameplay"
    detail: "Childhood pen-and-paper categories for 2 to 8 players or solo, completely offline."
  - label: "Ecosystem"
    detail: "Sparked MLink Octo, signed static pack updates, and the Wordsets data engine."
---

After [Three Pebbles](/journal/starting-offline-and-three-pebbles/) showed how natural a board drawn on the ground could feel completely offline, another favorite memory from childhood kept coming back: **pen-and-paper categories**.

You know the rhythm: everyone grabs a blank sheet of paper, draws quick columns for *Name, City, Animal, Food*, calls out a random letter, and races to fill every row before someone shouts *Stop*. Passing pages around the couch and debating clever answers together is half the joy.

I wanted that exact effortless living-room feel on modern phones: zero accounts, zero room codes, and an atmosphere built like real stationery instead of noisy arcade menus.

## Channeling a Heavy Season Into a Zen Ink World

Around that time, I was going through a quieter, heavier stretch of life, feeling low and missing an orange-and-white cat I knew. Instead of sitting with that weight, I poured it into shaping a calm, tactile **Japanese zen ink-on-paper world** where he could stay close day to day.

That mood shaped everything inside [Categrove](/categrove/). Every screen was designed as one cohesive paper world rather than isolated menus: sumi-ink washes, unhurried parchment tones night and day, saplings growing leaf by leaf through a round, and **our orange-and-white mascot** curling into a loaf inside his box, melting over an edge with one front paw hanging down, or gently bowing a sketched ground line beneath his weight when you tap to hear him purr.

Instead of flashing loops or sticker animations, the cat responds once and settles back into stillness: mostly white with a ginger cap and mask, heavy unimpressed eyelids, and a quiet presence across the whole game. True to life, he looks mildly disappointed in your vocabulary even when you score.

<figure class="figure-plate">
<svg viewBox="0 0 760 316" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Calligraphic Ledger: ruled categories stationery sheet with a minimalist resting cat contour whose paper lines extend seamlessly into MLink Octo, Zero-Trust Pack Updates, and Wordsets tracks">
  <defs>
    <marker id="diag-cg-ledger-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>
  <rect x="16" y="16" width="274" height="284" rx="5" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.3" />
  <text x="153" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--muted)">NAME · CITY · ANIMAL · FOOD</text>
  <line x1="86" y1="48" x2="86" y2="178" stroke="var(--hairline)" stroke-width="1" />
  <line x1="154" y1="48" x2="154" y2="178" stroke="var(--hairline)" stroke-width="1" />
  <line x1="222" y1="48" x2="222" y2="178" stroke="var(--hairline)" stroke-width="1" />
  <line x1="28" y1="65" x2="290" y2="65" stroke="var(--hairline-strong)" stroke-width="1" />
  <line x1="28" y1="112" x2="278" y2="112" stroke="var(--hairline)" stroke-width="1" />
  <line x1="28" y1="157" x2="290" y2="157" stroke="var(--hairline-strong)" stroke-width="1" />
  <path d="M 30 232 Q 153 242 290 249" fill="none" stroke="var(--ink)" stroke-width="1.3" />
  <path d="M 104 235 C 106 208 138 202 158 214 C 161 203 166 200 170 207 C 175 202 180 201 183 210 C 192 214 194 226 184 234" fill="var(--inset)" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 104 235 C 94 234 90 227 98 224" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" />
  <line x1="168" y1="217" x2="173" y2="217" stroke="var(--muted)" stroke-width="1.2" stroke-linecap="round" />
  <line x1="178" y1="217" x2="183" y2="217" stroke="var(--muted)" stroke-width="1.2" stroke-linecap="round" />
  <text x="153" y="280" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Zen ink world · Zero arcade clutter</text>
  <line x1="290" y1="65" x2="322" y2="65" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-cg-ledger-arrow)" />
  <line x1="290" y1="157" x2="322" y2="157" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-cg-ledger-arrow)" />
  <line x1="290" y1="249" x2="322" y2="249" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-cg-ledger-arrow)" />
  <rect x="326" y="26" width="418" height="78" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <line x1="368" y1="65" x2="368" y2="45" stroke="var(--accent)" stroke-width="1.2" />
  <line x1="368" y1="65" x2="386" y2="53" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="2.5 2" />
  <line x1="368" y1="65" x2="388" y2="73" stroke="var(--accent)" stroke-width="1.2" />
  <line x1="368" y1="65" x2="375" y2="85" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="2.5 2" />
  <line x1="368" y1="65" x2="356" y2="84" stroke="var(--accent)" stroke-width="1.2" />
  <line x1="368" y1="65" x2="348" y2="69" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="2.5 2" />
  <line x1="368" y1="65" x2="352" y2="51" stroke="var(--accent)" stroke-width="1.2" />
  <circle cx="368" cy="45" r="2.6" fill="var(--ink)" />
  <circle cx="386" cy="53" r="2.6" fill="var(--muted)" />
  <circle cx="388" cy="73" r="2.6" fill="var(--ink)" />
  <circle cx="375" cy="85" r="2.6" fill="var(--muted)" />
  <circle cx="356" cy="84" r="2.6" fill="var(--ink)" />
  <circle cx="348" cy="69" r="2.6" fill="var(--muted)" />
  <circle cx="352" cy="51" r="2.6" fill="var(--ink)" />
  <circle cx="368" cy="65" r="6" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.6" />
  <text x="416" y="54" font-family="'SF Mono', Menlo, monospace" font-size="9.8" font-weight="600" fill="var(--accent)">1 · MLink Octo</text>
  <text x="416" y="72" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--ink)">2-8 mixed Wi-Fi + BLE phones</text>
  <text x="416" y="88" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">1-byte host verdicts · Zero accounts</text>
  <rect x="326" y="118" width="418" height="78" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="342" y="143" width="34" height="28" rx="3" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <line x1="348" y1="152" x2="370" y2="152" stroke="var(--muted)" stroke-width="1.4" />
  <line x1="348" y1="160" x2="366" y2="160" stroke="var(--muted)" stroke-width="1.4" />
  <polygon points="384,143 396,157 384,171 372,157" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.5" />
  <text x="416" y="146" font-family="'SF Mono', Menlo, monospace" font-size="9.8" font-weight="600" fill="var(--ink)">2 · Zero-Trust Pack Updates</text>
  <text x="416" y="164" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--ink)">SHA-256 content-addressed mirror</text>
  <text x="416" y="180" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">1 MiB STREAM + Ed25519 signing</text>
  <rect x="326" y="210" width="418" height="78" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <line x1="344" y1="230" x2="344" y2="270" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="2 2" />
  <line x1="354" y1="232" x2="370" y2="249" stroke="var(--accent)" stroke-width="1.2" />
  <line x1="354" y1="249" x2="370" y2="249" stroke="var(--accent)" stroke-width="1.2" />
  <line x1="354" y1="266" x2="370" y2="249" stroke="var(--accent)" stroke-width="1.2" />
  <rect x="368" y="236" width="8" height="26" rx="2" fill="var(--accent)" />
  <line x1="376" y1="249" x2="392" y2="233" stroke="var(--ink)" stroke-width="1.2" />
  <line x1="376" y1="249" x2="392" y2="249" stroke="var(--ink)" stroke-width="1.2" />
  <line x1="376" y1="249" x2="392" y2="265" stroke="var(--ink)" stroke-width="1.2" />
  <circle cx="394" cy="233" r="2.5" fill="var(--accent)" />
  <circle cx="394" cy="249" r="2.5" fill="var(--ink)" />
  <circle cx="394" cy="265" r="2.5" fill="var(--ink)" />
  <text x="416" y="238" font-family="'SF Mono', Menlo, monospace" font-size="9.8" font-weight="600" fill="var(--ink)">3 · Wordsets Data Engine</text>
  <text x="416" y="256" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--ink)">142 categories × 15 languages</text>
  <text x="416" y="272" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">Deduplicated data powering 3 games</text>
</svg>
<figcaption>Figure 1: The Calligraphic Ledger: the ruled lines of a quiet ink-on-paper game extend directly into three dedicated offline engineering tracks.</figcaption>
</figure>

## Three Child Chapters That Grew Out of Categrove

Giving eight people an effortless ink-and-paper couch game without cloud logins branched naturally into three separate projects:

### 1. MLink Octo: Uniting Mixed Radios for Eight Players

In Three Pebbles, [MLink Duo](/journal/three-pebbles-nearby-multiplayer/) handled 1v1 duels cleanly across Wi-Fi and Bluetooth. Hosting a full living room meant building its star-topology sibling, **MLink Octo**, so up to **8** players can join from one nearby list without room codes, mixing Wi-Fi and Bluetooth seats together while keeping word stores private to the host.

Read the architecture: [MLink Octo: Uniting Eight Wi-Fi and Bluetooth Phones in One Offline Room](/journal/categrove-mixed-radio-party-rooms/).

### 2. Zero-Trust Offline Updates Without User Accounts

Fixing a word typo or refreshing language packs across 15 languages without adding accounts meant letting phones treat an anonymous static mirror as completely untrusted through content addressing, chunked STREAM encryption, and dual-key Ed25519 signatures.

Read the distribution design: [Zero-Trust Offline Updates: Shipping Signed Word Packs Without User Accounts](/journal/zero-trust-signed-offline-pack-updates/).

### 3. Separating Wordsets Completely From the UI

Maintaining **142 categories** across **15 languages** inside UI code creates duplication fast. Pulling the entire taxonomy, normalizer, and compiled finite-state stores out into a standalone **Wordsets** data engine deduplicated content from app screens completely, making data maintenance clean and immediately powering two sibling offline games: [Word Tray](/word-tray/) and [Couch Spy](/couch-spy/).

Read how it spun off: [One Data Engine, Three Games: Separating Wordsets From the UI](/journal/separating-the-offline-word-engine/).

<figure class="figure-plate">
<svg viewBox="0 0 760 352" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Ink Horizon and Shared Root: top brushed enso and resting cat silhouette beside 8-player radial hub and signed pack seal, over three game monoliths resting on a full-width 15-language Wordsets foundation beam">
  <rect x="16" y="16" width="258" height="148" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <circle cx="145" cy="74" r="32" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="172 28" />
  <line x1="42" y1="124" x2="248" y2="124" stroke="var(--ink)" stroke-width="1.3" />
  <path d="M 118 124 C 122 104 146 102 160 112 C 164 103 169 102 172 109 C 176 112 178 119 172 124" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  <text x="145" y="149" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.3" fill="var(--muted)">INK HORIZON · CALM CRAFT</text>
  <rect x="290" y="16" width="220" height="148" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="400" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">8-PLAYER RADIAL HUB</text>
  <line x1="400" y1="88" x2="400" y2="56" stroke="var(--accent)" stroke-width="1.3" />
  <line x1="400" y1="88" x2="426" y2="66" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="2.5 2" />
  <line x1="400" y1="88" x2="432" y2="96" stroke="var(--accent)" stroke-width="1.3" />
  <line x1="400" y1="88" x2="414" y2="118" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="2.5 2" />
  <line x1="400" y1="88" x2="386" y2="118" stroke="var(--accent)" stroke-width="1.3" />
  <line x1="400" y1="88" x2="368" y2="96" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="2.5 2" />
  <line x1="400" y1="88" x2="374" y2="66" stroke="var(--accent)" stroke-width="1.3" />
  <circle cx="400" cy="56" r="3" fill="var(--ink)" />
  <circle cx="426" cy="66" r="3" fill="var(--muted)" />
  <circle cx="432" cy="96" r="3" fill="var(--ink)" />
  <circle cx="414" cy="118" r="3" fill="var(--muted)" />
  <circle cx="386" cy="118" r="3" fill="var(--ink)" />
  <circle cx="368" cy="96" r="3" fill="var(--muted)" />
  <circle cx="374" cy="66" r="3" fill="var(--ink)" />
  <circle cx="400" cy="88" r="7" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.8" />
  <text x="400" y="149" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">MLink Octo · Mixed radios</text>
  <rect x="526" y="16" width="218" height="148" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="635" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">SIGNED PACK SEAL</text>
  <circle cx="635" cy="84" r="26" fill="none" stroke="var(--hairline-strong)" stroke-dasharray="3 3" />
  <circle cx="635" cy="84" r="16" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.8" />
  <text x="635" y="87" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="7.5" font-weight="600" fill="var(--accent)">SIG</text>
  <rect x="590" y="118" width="90" height="10" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <line x1="608" y1="118" x2="608" y2="128" stroke="var(--accent)" stroke-width="1" />
  <line x1="626" y1="118" x2="626" y2="128" stroke="var(--accent)" stroke-width="1" />
  <line x1="644" y1="118" x2="644" y2="128" stroke="var(--accent)" stroke-width="1" />
  <line x1="662" y1="118" x2="662" y2="128" stroke="var(--accent)" stroke-width="1" />
  <text x="635" y="149" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Zero-Trust Static Mirror</text>
  <rect x="16" y="184" width="228" height="56" rx="4" fill="var(--inset)" stroke="var(--accent)" stroke-width="1.3" />
  <text x="130" y="208" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10.5" font-weight="600" fill="var(--accent)">Categrove</text>
  <text x="130" y="226" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Zen ink categories · 2-8 players</text>
  <rect x="266" y="184" width="228" height="56" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="380" y="208" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10.5" font-weight="600" fill="var(--ink)">Word Tray</text>
  <text x="380" y="226" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">4×4 thematic puzzle grids</text>
  <rect x="516" y="184" width="228" height="56" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="630" y="208" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10.5" font-weight="600" fill="var(--ink)">Couch Spy</text>
  <text x="630" y="226" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Offline secret prompt decks</text>
  <line x1="130" y1="240" x2="130" y2="272" stroke="var(--accent)" stroke-width="1.8" />
  <line x1="380" y1="240" x2="380" y2="272" stroke="var(--accent)" stroke-width="1.8" />
  <line x1="630" y1="240" x2="630" y2="272" stroke="var(--accent)" stroke-width="1.8" />
  <rect x="16" y="272" width="728" height="64" rx="5" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.6" />
  <line x1="65" y1="272" x2="65" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="110" y1="272" x2="110" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="155" y1="272" x2="155" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="200" y1="272" x2="200" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="245" y1="272" x2="245" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="290" y1="272" x2="290" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="335" y1="272" x2="335" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="380" y1="272" x2="380" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="425" y1="272" x2="425" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="470" y1="272" x2="470" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="515" y1="272" x2="515" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="560" y1="272" x2="560" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="605" y1="272" x2="605" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="650" y1="272" x2="650" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="695" y1="272" x2="695" y2="281" stroke="var(--accent)" stroke-width="1.4" />
  <text x="380" y="303" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--accent)">WORDSETS · SHARED 15-LANGUAGE OFFLINE FOUNDATION</text>
  <text x="380" y="321" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">142 categories · One-way DAG · Memory-mapped FST stores</text>
</svg>
<figcaption>Figure 2: The Ink Horizon &amp; Shared Root: one 15-language Wordsets foundation beam supports all three offline word games beneath Categrove's quiet ink horizon.</figcaption>
</figure>
