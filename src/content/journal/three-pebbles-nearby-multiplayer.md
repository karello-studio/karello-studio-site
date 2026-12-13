---
title: "MLink Duo: Accidental Birth of a Dual-Radio Protocol"
date: 2026-09-18
summary: "No one set out to design a custom multipath protocol; two people across a table just needed to tap a name without picking Wi-Fi or Bluetooth. Solving each real-world glitch turned into MLink Duo, a small session protocol wrapping LAN and BLE."
tags:
  - Networking
  - Protocols
  - Rust
readTime: "5 min read"
project: "three-pebbles"
published: true
specs:
  - label: "Protocol Layer"
    detail: "Custom application-layer session protocol wrapping local Wi-Fi sockets and Bluetooth LE."
  - label: "Packet Size"
    detail: "Versioned binary frame with CRC-16 checksum; a board move takes 2 bytes."
  - label: "Connection Race"
    detail: "Hedged race gives Wi-Fi a 900 ms head start, then adds BLE and keeps the runner-up warm."
  - label: "Failover"
    detail: "Sequence numbers and deduplication sit above both radios so swaps never replay moves."
---

I never set out to design a custom network protocol. When I started building Nearby Play for [Three Pebbles](/three-pebbles/), all I wanted was for partners or two friends sitting across a table to tap each other's name and start playing [without creating accounts](/journal/starting-offline-and-three-pebbles/), typing room codes, or picking "Wi-Fi vs. Bluetooth" from a menu.

Local wireless in the real world pushes back fast though: hotel routers block discovery, mobile hotspots isolate guests, and Wi-Fi drops just when someone walks into another room (or looks at a microwave the wrong way). Solving each of those practical glitches one by one quietly turned into **MLink Duo**: a small custom application-layer session protocol that wraps standard local Wi-Fi sockets and Bluetooth Low Energy underneath one unbroken 1v1 game stream.

## Blind to radios and clocks

Board game netcode is I/O-bound, not CPU-bound. Putting MLink Duo inside a pure Rust state machine had nothing to do with raw throughput; it was all about **determinism and testing**.

MLink Duo never opens a socket, never touches a Bluetooth radio, and never reads a wall clock. Thin radio adapters handle local discovery, Wi-Fi sockets, and Bluetooth GATT chunking, treating the core like a pure step function: hand it `(inbound bytes, local move, current timestamp)` and it returns `(outbound bytes per transport, UI events)`. Because time and bytes are just function inputs, simulated tests can replay packet loss, out-of-order frames, duplicate packets, and mid-turn radio swaps in milliseconds without picking up two phones.

<figure class="figure-plate">
<div class="figure-head">
<span class="figure-label">Figure 1 · MLink Duo Dual-Radio Braid</span>
<span class="figure-sub">Two Phones · Twin Radios · Pure Rust Core</span>
</div>
<svg class="diagram-svg" viewBox="0 0 760 332" role="img" aria-label="MLink Duo twin-rail diagram showing Phone A and Phone B connected by a primary Wi-Fi LAN rail and a warm Bluetooth LE standby rail above a four-stage pure Rust protocol core.">
<defs>
<marker id="diag-mlink-1-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
<path d="M 1 2 L 9 5 L 1 8 z" fill="var(--accent)" />
</marker>
</defs>
<text x="380" y="20" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">TWO-PLAYER TWIN-RAIL TRANSPORT (1V1 DUEL)</text>
<path d="M 182 74 Q 380 22 578 74" fill="none" stroke="var(--accent)" stroke-width="1.8" marker-start="url(#diag-mlink-1-arrow)" marker-end="url(#diag-mlink-1-arrow)" />
<path d="M 182 124 Q 380 176 578 124" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="5 4" marker-start="url(#diag-mlink-1-arrow)" marker-end="url(#diag-mlink-1-arrow)" />
<rect x="296" y="34" width="168" height="24" rx="12" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.2" />
<text x="380" y="50" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--accent)">LAN · PREFERRED LANE</text>
<text x="380" y="74" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">mDNS + Wi-Fi sockets · 900 ms head start</text>
<text x="380" y="103" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" font-weight="600" fill="var(--ink)">Auto-Upgrade ↑  ·  0 ms Failover ↓</text>
<rect x="296" y="138" width="168" height="24" rx="12" fill="var(--bg)" stroke="var(--hairline-strong)" stroke-dasharray="4 3" />
<text x="380" y="154" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--muted)">BLE · WARM STANDBY</text>
<text x="380" y="180" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Bluetooth LE GATT · Zero router fallback</text>
<rect x="16" y="42" width="164" height="114" rx="5" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.5" />
<text x="98" y="66" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">PHONE A · HOST</text>
<text x="98" y="90" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="var(--ink)">Authoritative Host</text>
<text x="98" y="112" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Validates 2-byte moves</text>
<text x="98" y="130" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">2 s board digests</text>
<rect x="580" y="42" width="164" height="114" rx="5" fill="var(--bg)" stroke="var(--hairline-strong)" stroke-width="1.4" />
<text x="662" y="66" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">PHONE B · GUEST</text>
<text x="662" y="90" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="var(--ink)">Synced Mirror</text>
<text x="662" y="112" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Races Wi-Fi, then BLE</text>
<text x="662" y="130" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Auto-heals mismatch</text>
<rect x="16" y="198" width="728" height="118" rx="4" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.3" />
<rect x="16" y="198" width="728" height="26" rx="3" fill="var(--accent)" />
<text x="30" y="215" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--bg)">MLINK DUO PROTOCOL CORE (PURE RUST · ZERO RADIO I/O)</text>
<rect x="28" y="236" width="158" height="68" rx="3" fill="var(--inset)" stroke="var(--hairline-strong)" />
<text x="107" y="254" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">1 · LINK SWITCH</text>
<text x="107" y="274" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="9.5" fill="var(--ink)">Swap BLE ↔ LAN</text>
<text x="107" y="290" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="9" fill="var(--muted)">Keep standby warm</text>
<line x1="186" y1="270" x2="204" y2="270" stroke="var(--accent)" stroke-width="1.3" marker-end="url(#diag-mlink-1-arrow)" />
<rect x="208" y="236" width="158" height="68" rx="3" fill="var(--inset)" stroke="var(--hairline-strong)" />
<text x="287" y="254" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">2 · SESSION</text>
<text x="287" y="274" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="9.5" fill="var(--ink)">Seq, ACK, dedup</text>
<text x="287" y="290" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="9" fill="var(--muted)">Never replay move</text>
<line x1="366" y1="270" x2="384" y2="270" stroke="var(--accent)" stroke-width="1.3" marker-end="url(#diag-mlink-1-arrow)" />
<rect x="388" y="236" width="158" height="68" rx="3" fill="var(--inset)" stroke="var(--hairline-strong)" />
<text x="467" y="254" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">3 · FRAMING</text>
<text x="467" y="274" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="9.5" fill="var(--ink)">Binary + CRC-16</text>
<text x="467" y="290" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="9" fill="var(--muted)">2-byte move frame</text>
<line x1="546" y1="270" x2="564" y2="270" stroke="var(--accent)" stroke-width="1.3" marker-end="url(#diag-mlink-1-arrow)" />
<rect x="568" y="236" width="158" height="68" rx="3" fill="var(--inset)" stroke="var(--hairline-strong)" />
<text x="647" y="254" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">4 · MIRROR</text>
<text x="647" y="274" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="9.5" fill="var(--ink)">Shared rules hash</text>
<text x="647" y="290" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="9" fill="var(--muted)">Snapshot auto-heal</text>
</svg>
<figcaption class="figure-caption">MLink Duo braids local Wi-Fi and Bluetooth LE between two phones while keeping sequence tracking and move validation inside one radio-blind core.</figcaption>
</figure>

## Hedged race, auto-upgrade, and instant failover

When a player hosts a room, both local Wi-Fi discovery and Bluetooth LE advertisements start together, merged into one clean row on the guest screen.

When the guest taps to join, MLink Duo runs a **hedged race** [1]: Wi-Fi gets a **900 ms** head start because it delivers higher speed once connected, and Bluetooth joins automatically right after so a blocked LAN never leaves anyone waiting on a long timeout. Whichever link finishes connecting first starts the match immediately, while any runner-up stays attached quietly as a warm standby.

If a game opens over Bluetooth while Wi-Fi settles moments later, the guest asks for a **one-way promotion** to LAN. Crucially, both phones continue accepting valid MLink Duo frames on *either* link during the handoff: sequence tracking and deduplication live in the session layer above the transports, so even a dropped upgrade acknowledgement never stalls play or double-applies a move. Later, if Wi-Fi cuts out while Bluetooth is waiting, failover drops smoothly back to BLE with zero rediscovery delay.

<figure class="figure-plate">
<div class="figure-head">
<span class="figure-label">Figure 2 · Split-Brain-Safe Upgrade &amp; Instant Failover</span>
<span class="figure-sub">Zero Deadlocks · Zero Duplicate Moves</span>
</div>
<svg class="diagram-svg" viewBox="0 0 760 250" role="img" aria-label="Two-track state flow showing automatic BLE to LAN promotion with dual-link frame acceptance and instant LAN to BLE failover when Wi-Fi drops.">
<defs>
<marker id="diag-mlink-2-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
<path d="M 1 2 L 9 5 L 1 8 z" fill="var(--accent)" />
</marker>
</defs>
<text x="16" y="24" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--accent)">CASE A · AUTO-UPGRADE (BLE → LAN)</text>
<rect x="16" y="36" width="166" height="58" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
<text x="99" y="56" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="11" font-weight="600" fill="var(--ink)">1. Playing on BLE</text>
<text x="99" y="74" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" fill="var(--muted)">Wi-Fi joins standby</text>
<path d="M 182 65 L 200 65" fill="none" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-mlink-2-arrow)" />
<rect x="206" y="36" width="170" height="58" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
<text x="291" y="56" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="11" font-weight="600" fill="var(--ink)">2. Upgrade on BLE</text>
<text x="291" y="74" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" fill="var(--muted)">Host swaps 1-way → LAN</text>
<path d="M 376 65 L 394 65" fill="none" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-mlink-2-arrow)" />
<rect x="400" y="36" width="168" height="58" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
<text x="484" y="56" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="11" font-weight="600" fill="var(--ink)">3. Ack → Guest Swaps</text>
<text x="484" y="74" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" fill="var(--muted)">BLE stays warm standby</text>
<rect x="580" y="36" width="164" height="58" rx="4" fill="var(--inset)" stroke="var(--accent)" />
<text x="662" y="54" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">SPLIT-BRAIN GUARD</text>
<text x="662" y="70" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="9.5" fill="var(--ink)">Accept on either link;</text>
<text x="662" y="84" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="9.5" fill="var(--muted)">lost Ack never stalls</text>
<line x1="16" y1="116" x2="744" y2="116" stroke="var(--hairline-strong)" />
<text x="16" y="142" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--accent)">CASE B · INSTANT FAILOVER (LAN → BLE)</text>
<rect x="16" y="156" width="222" height="66" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
<text x="127" y="177" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="11" font-weight="600" fill="var(--ink)">Wi-Fi Active + BLE Standby</text>
<text x="127" y="195" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" fill="var(--muted)">Standby checked every 5 s</text>
<text x="127" y="210" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" fill="var(--muted)">Router blip drops Wi-Fi</text>
<path d="M 238 189 L 264 189" fill="none" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-mlink-2-arrow)" />
<rect x="270" y="156" width="220" height="66" rx="4" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.2" />
<text x="380" y="177" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="11" font-weight="600" fill="var(--ink)">Instant Promote to BLE</text>
<text x="380" y="195" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" fill="var(--accent)">0 ms rediscovery delay</text>
<text x="380" y="210" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" fill="var(--muted)">Session seq untouched</text>
<path d="M 490 189 L 516 189" fill="none" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-mlink-2-arrow)" />
<rect x="522" y="156" width="222" height="66" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
<text x="633" y="177" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="11" font-weight="600" fill="var(--ink)">Turn Continues Cleanly</text>
<text x="633" y="195" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" fill="var(--muted)">No move applied twice;</text>
<text x="633" y="210" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" fill="var(--muted)">retries LAN quietly</text>
</svg>
<figcaption class="figure-caption">MLink Duo keeps sequence counters above individual radios, so upgrading to LAN or dropping to BLE never replays a turn.</figcaption>
</figure>

## Tiny frames, digests, and clean restarts

Because MLink Duo targets both local sockets and low-bandwidth Bluetooth packets, frames stay tiny: a version byte, message flags, sequence IDs, a **2-byte** move payload, and a trailing **CRC-16 checksum**.

Both phones run the same deterministic game rules mirror locally, while the host sends compact board fingerprints every two seconds. If either side detects a mismatch, it requests a full board snapshot automatically. And if *both* radios vanish at once, a background reconnect ladder tries to bring either link back quietly, using a random per-game **session nonce** so a completely restarted app never gets confused for a brief radio hiccup [2].

Later, bringing up to eight living-room players onto mixed radios inspired a dedicated sibling protocol built for [Categrove](/journal/pen-paper-and-categrove/): [MLink Octo](/journal/categrove-mixed-radio-party-rooms/).

## References &amp; Further Reading

1. J. Dean &amp; L. A. Barroso (2013), [*The Tail at Scale*](https://research.google/pubs/the-tail-at-scale/), Communications of the ACM, 56(2), pp. 74–80 (hedged requests / issuing parallel transport attempts so the faster link hides tail stalls).
2. S. Cheshire &amp; M. Krochmal (2013), [*Multicast DNS (RFC 6762)*](https://datatracker.ietf.org/doc/html/rfc6762), IETF (zero-configuration peer discovery on a local network without central servers).
