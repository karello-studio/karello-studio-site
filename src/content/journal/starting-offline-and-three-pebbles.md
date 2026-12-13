---
title: "Where It All Began: Skipping the Server and Starting Three Pebbles"
date: 2025-12-29
summary: "A personal thought experiment from December 2025: maybe one sunny, low-tech way to respect players is skipping a studio-run account server altogether, reminiscing over childhood boards drawn on the ground, and launching Three Pebbles."
tags:
  - Philosophy
  - Offline
  - Origin
readTime: "4 min read"
project: "three-pebbles"
published: true
specs:
  - label: "Design Goal"
    detail: "Keep core gameplay and state local on the device whenever practical."
  - label: "Backend Scope"
    detail: "No studio-run player account system or custom game backend."
  - label: "Inspiration"
    detail: "Boards drawn on the ground and pebbles gathered outdoors, remembered in Three Pebbles."
  - label: "Problems Sparked"
    detail: "Nearby dual-radio play, classic search AI, and mix-and-match theme math."
---

In December 2025, right when I initialized the first repository for [Three Pebbles](/three-pebbles/), a simple question kept me smiling while sketching out how Karello Studio apps should feel: **maybe the easiest way to respect privacy is just skipping the studio server whenever your phone can do the work itself.**

For quick strategy and word games, adding an account login and cloud user table felt heavier than the game itself. Why put an internet account between two friends sitting across a table? Nobody ever asked to verify their email address before picking up pebbles off the ground.

Keeping gameplay local-first turns out to be more fun than restrictive (and of course standard platform services or anything specific to a store release are always detailed clearly on each app's privacy page). Mostly, it just lets an independent builder focus on craft instead of babysitting accounts.

## Why Skipping a Custom Server Felt Liberating

Treating a central game server as optional gave a small project a lot of breathing room:

- **Fewer moving parts:** With no studio player database or sign-in pipeline to maintain, there is far less machinery to break, monitor, or leak.
- **No always-on matchmaking stack:** Without a live matchmaking cluster or cloud backend running in the background, a finished offline game stays light to keep running.
- **Ready anywhere:** Trains, flights, coffee shops, parks, or rooms with patchy reception work effortlessly when a board opens without waiting on a remote login.
- **Built to last lightly:** Because core play lives on the device, the game keeps doing its job without depending on a backend API staying awake forever.

And right after picking that playful constraint, an even better question showed up: **if everything stays local on the device, how do two people play side by side, how does an opponent computer player stay sharp, and how do you make one small game feel endlessly expressive?**

## Pebbles on the Ground and a Drawn Board

Looking back, that question brought up one of my favorite memories from childhood. Whenever we wanted to play outside, we did not need boards out of a box, batteries, or screens. You simply took a stick or stone, drew a crisp pattern of lines right onto the ground, collected a handful of smooth pebbles from where you sat, and took turns placing them until someone lined up three in a row.

You sat together on the warm ground, laughed over a clever trap, wiped the pattern clean, or drew another variation right next to it and started again.

That simple rhythm became [Three Pebbles](/three-pebbles/) (which you can also [play right in your browser](/three-pebbles/play/) via the [browser WebAssembly engine](/journal/three-pebbles-browser-wasm-demo/) with zero sign-up). Bringing those carefree rounds onto modern phones quietly kicked off three engineering puzzles I loved solving.

<figure class="figure-plate">
<svg viewBox="0 0 760 310" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Erased Tower: skipped cloud account stack struck through beside three grounded pebbles radiating into MLink Duo, Classic Search AI, and Mix-and-Match Math">
  <defs>
    <marker id="diag-orig-tower-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>
  <rect x="16" y="16" width="256" height="278" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="144" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--muted)">SKIPPED CLOUD STACK</text>
  <rect x="40" y="56" width="208" height="32" rx="3" fill="var(--bg)" stroke="var(--muted)" stroke-dasharray="3 3" opacity="0.65" />
  <text x="144" y="75.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">User Accounts &amp; Auth</text>
  <rect x="40" y="94" width="208" height="32" rx="3" fill="var(--bg)" stroke="var(--muted)" stroke-dasharray="3 3" opacity="0.65" />
  <text x="144" y="113.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">Matchmaking Queue</text>
  <rect x="40" y="132" width="208" height="32" rx="3" fill="var(--bg)" stroke="var(--muted)" stroke-dasharray="3 3" opacity="0.65" />
  <text x="144" y="151.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">Cloud Game API</text>
  <rect x="40" y="170" width="208" height="32" rx="3" fill="var(--bg)" stroke="var(--muted)" stroke-dasharray="3 3" opacity="0.65" />
  <text x="144" y="189.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">Player Database</text>
  <rect x="40" y="208" width="208" height="32" rx="3" fill="var(--bg)" stroke="var(--muted)" stroke-dasharray="3 3" opacity="0.65" />
  <text x="144" y="227.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">Server Operations</text>
  <line x1="34" y1="246" x2="254" y2="50" stroke="var(--accent)" stroke-width="2.2" />
  <text x="144" y="274" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.3" fill="var(--accent)">Zero studio servers running</text>
  <rect x="292" y="16" width="452" height="278" rx="5" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.3" />
  <text x="518" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">THREE GROUNDED PEBBLES → THREE PROBLEMS</text>
  <rect x="318" y="84" width="120" height="120" fill="none" stroke="var(--ink)" stroke-width="1.3" />
  <line x1="378" y1="84" x2="378" y2="204" stroke="var(--hairline-strong)" stroke-width="1.2" />
  <line x1="318" y1="144" x2="438" y2="144" stroke="var(--hairline-strong)" stroke-width="1.2" />
  <line x1="318" y1="84" x2="438" y2="204" stroke="var(--hairline)" stroke-width="1.1" />
  <line x1="438" y1="84" x2="318" y2="204" stroke="var(--hairline)" stroke-width="1.1" />
  <path d="M 438 84 L 466 84 L 466 90 L 490 90" fill="none" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-orig-tower-arrow)" />
  <path d="M 378 144 L 464 144 L 464 158 L 490 158" fill="none" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-orig-tower-arrow)" />
  <path d="M 438 204 L 466 204 L 466 226 L 490 226" fill="none" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-orig-tower-arrow)" />
  <circle cx="438" cy="84" r="7" fill="var(--accent)" stroke="var(--bg)" stroke-width="1.5" />
  <circle cx="378" cy="144" r="7" fill="var(--ink)" stroke="var(--accent)" stroke-width="1.8" />
  <circle cx="438" cy="204" r="7" fill="var(--accent)" stroke="var(--bg)" stroke-width="1.5" />
  <rect x="494" y="62" width="232" height="56" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <path d="M 510 98 A 14 14 0 0 1 530 98" fill="none" stroke="var(--accent)" stroke-width="1.5" />
  <path d="M 514 93 A 9 9 0 0 1 526 93" fill="none" stroke="var(--accent)" stroke-width="1.5" />
  <circle cx="520" cy="99" r="2.2" fill="var(--ink)" />
  <text x="546" y="85" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">MLink Duo</text>
  <text x="546" y="102" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Nearby BLE + Wi-Fi play</text>
  <rect x="494" y="130" width="232" height="56" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <circle cx="520" cy="148" r="2.8" fill="var(--accent)" />
  <line x1="520" y1="151" x2="511" y2="167" stroke="var(--accent)" stroke-width="1.4" />
  <line x1="520" y1="151" x2="529" y2="167" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="2 2" />
  <circle cx="511" cy="167" r="2.2" fill="var(--accent)" />
  <circle cx="529" cy="167" r="2.2" fill="var(--muted)" />
  <text x="546" y="153" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">Classic Search AI</text>
  <text x="546" y="170" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">On-device Alpha-Beta</text>
  <rect x="494" y="198" width="232" height="56" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <line x1="509" y1="226" x2="531" y2="226" stroke="var(--hairline-strong)" stroke-width="1.3" />
  <line x1="520" y1="215" x2="520" y2="237" stroke="var(--hairline-strong)" stroke-width="1.3" />
  <circle cx="520" cy="226" r="6" fill="none" stroke="var(--accent)" stroke-width="1.6" />
  <text x="546" y="221" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">Mix-and-Match Math</text>
  <text x="546" y="238" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">3.9M checked looks</text>
  <text x="518" y="274" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.3" fill="var(--muted)">Two friends across a table · No login between them</text>
</svg>
<figcaption>Figure 1: The Erased Tower: skipping a cloud account stack left three grounded pebbles and three focused local-first engineering problems.</figcaption>
</figure>

## Three Problems That Sparked Everything Next

Trying to capture that relaxed table-and-ground simplicity led directly into three deep dives:

<figure class="figure-plate">
<svg viewBox="0 0 760 338" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chalk Line to Blueprint: empty sky above a drawn board on the ground line projecting downward into three orthographic engineering columns for local proximity mesh, decision cone, and contrast grid">
  <defs>
    <marker id="diag-orig-bp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>
  <rect x="16" y="16" width="728" height="306" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="380" y="40" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">LOCAL PLAY · ON-DEVICE ENGINE · OFFLINE</text>
  <polygon points="314,118 352,72 446,72 408,118" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.3" />
  <line x1="333" y1="95" x2="427" y2="95" stroke="var(--hairline-strong)" stroke-width="1" />
  <line x1="361" y1="118" x2="399" y2="72" stroke="var(--hairline-strong)" stroke-width="1" />
  <line x1="28" y1="118" x2="732" y2="118" stroke="var(--ink)" stroke-width="1.5" />
  <path d="M 326 118 L 326 130 L 142 130 L 142 142" fill="none" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#diag-orig-bp-arrow)" />
  <line x1="380" y1="118" x2="380" y2="142" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#diag-orig-bp-arrow)" />
  <path d="M 434 118 L 434 130 L 618 130 L 618 142" fill="none" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#diag-orig-bp-arrow)" />
  <circle cx="326" cy="118" r="5.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="1.3" />
  <circle cx="380" cy="118" r="5.5" fill="var(--ink)" stroke="var(--accent)" stroke-width="1.5" />
  <circle cx="434" cy="118" r="5.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="1.3" />
  <rect x="34" y="144" width="216" height="162" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="142" y="166" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">01 · PROXIMITY MESH</text>
  <circle cx="102" cy="212" r="24" fill="none" stroke="var(--hairline-strong)" stroke-dasharray="3 3" />
  <circle cx="102" cy="212" r="14" fill="none" stroke="var(--accent)" stroke-width="1.2" />
  <circle cx="182" cy="212" r="24" fill="none" stroke="var(--hairline-strong)" stroke-dasharray="3 3" />
  <circle cx="182" cy="212" r="14" fill="none" stroke="var(--accent)" stroke-width="1.2" />
  <line x1="102" y1="212" x2="182" y2="212" stroke="var(--accent)" stroke-width="1.6" />
  <circle cx="102" cy="212" r="4" fill="var(--ink)" />
  <circle cx="182" cy="212" r="4" fill="var(--ink)" />
  <text x="142" y="268" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--ink)">Dual-radio local link</text>
  <text x="142" y="286" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">Auto-upgrade &amp; failover</text>
  <rect x="272" y="144" width="216" height="162" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="380" y="166" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">02 · DECISION CONE</text>
  <polygon points="342,188 418,188 380,238" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <line x1="352" y1="202" x2="408" y2="202" stroke="var(--muted)" stroke-dasharray="3 2" />
  <line x1="364" y1="216" x2="396" y2="216" stroke="var(--muted)" stroke-dasharray="3 2" />
  <line x1="380" y1="188" x2="380" y2="238" stroke="var(--accent)" stroke-width="2" />
  <text x="380" y="268" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--ink)">64-bit Alpha-Beta AI</text>
  <text x="380" y="286" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">42.5% → 95.0% win rate</text>
  <rect x="510" y="144" width="216" height="162" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="618" y="166" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">03 · CONTRAST GRID</text>
  <rect x="594" y="186" width="14" height="14" rx="2" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="611" y="186" width="14" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
  <rect x="628" y="186" width="14" height="14" rx="2" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="594" y="203" width="14" height="14" rx="2" fill="var(--accent)" />
  <rect x="611" y="203" width="14" height="14" rx="2" fill="var(--ink)" />
  <rect x="628" y="203" width="14" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
  <rect x="594" y="220" width="14" height="14" rx="2" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="611" y="220" width="14" height="14" rx="2" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="628" y="220" width="14" height="14" rx="2" fill="var(--accent)" />
  <text x="618" y="268" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--ink)">181 parts → 3.9M looks</text>
  <text x="618" y="286" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">BT.709 luminance guard</text>
</svg>
<figcaption>Figure 2: Chalk Line to Blueprint: with empty sky above the ground line, a simple drawn board projects straight down into three concrete offline systems.</figcaption>
</figure>

### 1. Nearby Multiplayer Without a Router or Account

When partners or two friends are sitting next to each other, connecting should feel as effortless as tossing pebbles across a drawn board. That turned into a dual-radio transport core where move packets race across both Bluetooth Low Energy and local Wi-Fi, aiming to upgrade to LAN when available and fail over silently in either direction.

Read the deep dive: [MLink Duo: Accidental Birth of a Dual-Radio Protocol](/journal/three-pebbles-nearby-multiplayer/).

### 2. Classic AI Before the LLM Era

Offline solo play has no remote model endpoint, so building a worthy opponent meant revisiting classic search algorithms invented decades before modern LLMs: starting from Minimax, tackling roughly **15×** branching growth per extra ply on the 48-square board, and iterating with alpha-beta pruning, bitboards, transposition tables, and parallel search up to a **95.0%** test win rate.

Read the story: [Classic AI Before LLMs: From Minimax to Parallel Search](/journal/three-pebbles-ai-engine/).

### 3. Lazy Combinatorics Instead of Hand-Drawing Everything

Working solo made me embrace creative laziness: instead of painting twenty fixed skins, I paired **60** palettes, **40** board surfaces, **41** pebble shapes, and **40** strike styles so **181** parts multiply into **3,936,000** combinations, protected by perceptual luminance contrast checks.

Read the math: [The Lazy Math of Mix-and-Match Themes: 3.9 Million Looks From 181 Pieces](/journal/three-pebbles-themes-and-first-ui/).

Best of all, those December 2025 habits did not stop at one game: they carried straight forward into [how Categrove grew from a zen ink world into an entire offline ecosystem](/journal/pen-paper-and-categrove/), and onward to the [Wordsets engine](/journal/separating-the-offline-word-engine/) powering [Word Tray](/word-tray/) and [Couch Spy](/couch-spy/).
