---
title: "MLink Octo: Uniting Eight Wi-Fi and Bluetooth Phones in One Offline Room"
date: 2026-11-24
summary: "While MLink Duo linked two phones 1v1, Categrove needed MLink Octo: 2-to-8-player living-room star rooms uniting Wi-Fi and Bluetooth guests simultaneously, with host-only verdicts and 50-second rejoin grace via unlinkable per-room keys."
tags:
  - Networking
  - Multiplayer
  - Rust
readTime: "6 min read"
project: "categrove"
published: true
specs:
  - label: "Room Capacity"
    detail: "2 to 8 players in one mixed Wi-Fi + Bluetooth LE star room (up to 5 BLE seats)."
  - label: "Sync Payload"
    detail: "Host-only scoring broadcasts compact verdicts (~7 KB largest 8-player full sync)."
  - label: "Rejoin Grace"
    detail: "50 s host away window with 45 s Wi-Fi and 24 s Bluetooth silent reconnect retries."
  - label: "Seat Privacy"
    detail: "Per-room rejoin keys survive restarts without letting any host track a phone across rooms."
---

In [Three Pebbles](/three-pebbles/), [MLink Duo](/journal/three-pebbles-nearby-multiplayer/) was strictly a 1v1 conversation: two phones sitting across a table racing every packet over both Wi-Fi and Bluetooth LE so whichever radio ran faster won.

Once [Categrove began](/journal/pen-paper-and-categrove/), bringing a pen-and-paper party game onto phones broke that calm two-person setup immediately. Players in a living room rarely want a two-player word bracket. They want a noisy couch party with five, six, or eight phones in one room, zero room codes to read aloud, and nobody stranded outside just because they forgot the apartment Wi-Fi password.

So [Categrove](/categrove/) needed its own multi-player sibling in the MLink family: **MLink Octo**, a mixed-radio star protocol.

## One Living-Room Star Across Two Radios

Instead of asking every player to agree on a single network first, a Categrove host runs a star topology right from the coffee table. The host advertises one room over local mDNS on Wi-Fi and over Bluetooth LE advertisements at the same time, both carrying the same live seat count so joining phones simply tap the room from a nearby list.

Guests choose whichever path works on their phone:

- **Wi-Fi (LAN) seats:** Fast local TCP connections when guests share a router or hotspot.
- **Bluetooth LE seats:** Up to **5** simultaneous Bluetooth guests sitting right beside LAN players in the exact same room, reaching **8** players total without any cloud relay.

Inside the shared Rust round engine, every seat sits cleanly in one roster (`seat 0` for the host, `1` through `7` for guests), and sender identity is always taken strictly from the verified local socket or radio link rather than trusting whatever ID sits inside an incoming packet.

<figure class="figure-plate">
<svg viewBox="0 0 760 368" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MLink Octo mixed-radio party diagram showing one central host reaching out across seven curved Wi-Fi LAN and Bluetooth LE tentacles to up to eight total players in one room.">
  <text x="380" y="22" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">MLINK OCTO · MIXED WI-FI + BLUETOOTH ROOM (UP TO 8 PLAYERS)</text>
  <path d="M 326 146 C 256 120 236 66 174 66" fill="none" stroke="var(--accent)" stroke-width="1.8" />
  <path d="M 319 164 C 262 152 232 130 174 130" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 4" />
  <path d="M 319 188 C 262 196 232 194 174 194" fill="none" stroke="var(--accent)" stroke-width="1.8" />
  <path d="M 328 210 C 258 236 232 258 174 258" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 4" />
  <path d="M 434 146 C 502 120 526 88 586 88" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 4" />
  <path d="M 442 176 C 504 176 528 176 586 176" fill="none" stroke="var(--accent)" stroke-width="1.8" />
  <path d="M 434 206 C 502 232 526 264 586 264" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 4" />
  <circle cx="380" cy="176" r="70" fill="none" stroke="var(--accent)" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="3 3" />
  <circle cx="380" cy="176" r="62" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.8" />
  <text x="380" y="153" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--accent)">HOST · SEAT 0</text>
  <text x="380" y="173" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="600" fill="var(--ink)">MLink Octo</text>
  <text x="380" y="191" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">Local Word Store</text>
  <text x="380" y="206" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">1-byte verdicts</text>
  <rect x="20" y="44" width="154" height="44" rx="4" fill="var(--inset)" stroke="var(--accent)" stroke-width="1.2" />
  <text x="97" y="62" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">Seat 1 · Wi-Fi</text>
  <text x="97" y="77" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">LAN TCP · mDNS</text>
  <rect x="20" y="108" width="154" height="44" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" stroke-dasharray="4 3" />
  <text x="97" y="126" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">Seat 2 · BLE</text>
  <text x="97" y="141" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">BLE GATT · No LAN</text>
  <rect x="20" y="172" width="154" height="44" rx="4" fill="var(--inset)" stroke="var(--accent)" stroke-width="1.2" />
  <text x="97" y="190" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">Seat 3 · Wi-Fi</text>
  <text x="97" y="205" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">LAN TCP · mDNS</text>
  <rect x="20" y="236" width="154" height="44" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" stroke-dasharray="4 3" />
  <text x="97" y="254" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">Seat 4 · BLE</text>
  <text x="97" y="269" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">BLE GATT · 24 s scan</text>
  <rect x="586" y="66" width="154" height="44" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" stroke-dasharray="4 3" />
  <text x="663" y="84" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">Seat 5 · BLE</text>
  <text x="663" y="99" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">BLE GATT · No LAN</text>
  <rect x="586" y="154" width="154" height="44" rx="4" fill="var(--inset)" stroke="var(--accent)" stroke-width="1.2" />
  <text x="663" y="172" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">Seat 6 · Wi-Fi</text>
  <text x="663" y="187" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">LAN TCP · 45 s retry</text>
  <rect x="586" y="242" width="154" height="44" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" stroke-dasharray="4 3" />
  <text x="663" y="260" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--muted)">Seat 7 · Away</text>
  <text x="663" y="275" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">BLE · 50 s grace</text>
  <rect x="228" y="87" width="42" height="18" rx="9" fill="var(--bg)" stroke="var(--accent)" />
  <text x="249" y="99" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" font-weight="600" fill="var(--accent)">LAN</text>
  <rect x="226" y="133" width="42" height="18" rx="9" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="247" y="145" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" font-weight="600" fill="var(--muted)">BLE</text>
  <rect x="226" y="184" width="42" height="18" rx="9" fill="var(--bg)" stroke="var(--accent)" />
  <text x="247" y="196" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" font-weight="600" fill="var(--accent)">LAN</text>
  <rect x="226" y="235" width="42" height="18" rx="9" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="247" y="247" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" font-weight="600" fill="var(--muted)">BLE</text>
  <rect x="492" y="98" width="42" height="18" rx="9" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="513" y="110" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" font-weight="600" fill="var(--muted)">BLE</text>
  <rect x="492" y="167" width="42" height="18" rx="9" fill="var(--bg)" stroke="var(--accent)" />
  <text x="513" y="179" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" font-weight="600" fill="var(--accent)">LAN</text>
  <rect x="492" y="236" width="42" height="18" rx="9" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="513" y="248" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" font-weight="600" fill="var(--muted)">BLE</text>
  <rect x="20" y="304" width="720" height="48" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="380" y="323" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" fill="var(--ink)">Solid arm = Wi-Fi LAN · Dashed arm = Bluetooth LE (up to 5 BLE seats)</text>
  <text x="380" y="340" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" fill="var(--muted)">Mix both protocols in 1 room · ~7 KB max sync · Unlinkable room keys</text>
</svg>
<figcaption>Figure 1: Like an octopus with eight arms, one MLink Octo host reaches out over Wi-Fi and Bluetooth tentacles simultaneously so guests never have to share the same radio.</figcaption>
</figure>

## Why Word Lists Never Leave the Host

Early on, you might assume a party room needs to check whether everyone owns the exact same language pack or ship dictionaries back and forth before round one starts. Doing that over Bluetooth would crawl, burn battery, and punish friends running different app versions or unlocked packs.

Categrove keeps word lists strictly on the host.

Only the host scores answers against its [local offline dictionary](/journal/separating-the-offline-word-engine/). Instead of sharing word data, round summaries broadcast compact **one-byte verdicts** per answer (points, confidence, and duplicate group). Even a full state resynchronization for an 8-player round tops out around **7 KB**, well under the **64 KiB** frame limit. Two friends with different [local packs](/journal/zero-trust-signed-offline-pack-updates/) never argue over mismatched tables because one host referee settles the table.

## Surviving Living-Room Drops Without Tracking Phones

Real living rooms are messy. Someone locks their screen for 15 seconds, swaps apps to reply to a text, or walks into the kitchen.

- **50-second away grace:** If a guest drops mid-round without leaving cleanly, the host holds their seat for **50 seconds** and shows them gently as `away`. Meanwhile, the guest phone quietly retries every couple of seconds (up to **45 seconds** on Wi-Fi or **24 seconds** across three 6-second Bluetooth scans) and jumps straight back in via a full sync without losing typed answers.
- **Unlinkable rejoin keys:** Reclaiming a dropped seat requires proving you actually owned it, even if your phone restarted mid-round. Rather than reusing a persistent device identifier that any host could track across future games, each phone derives an opaque **per-room key** from its local secret plus that specific room's random ID. It works across restarts inside *that* party, while revealing zero stable identity from one night to the next.
- **Respecting hardware quirks:** On iOS, the room summary travels cleanly in the Bluetooth local name; on Android, changing the local Bluetooth name renames the phone system-wide (and can stick if an app ever crashes, and nobody wants to leave game night with their phone permanently renamed after a word-game lobby), so an Android host broadcasts manufacturer data instead and never alters your device name. And because mobile Bluetooth hardware briefly stalls sibling links for **0.7 to 3.6 seconds** whenever a new phone connects and negotiates MTU, the host pauses cleanly rather than flooding retries.

Hosting eight phones over local radios taught a healthy lesson: crisp party networking has far more to do with small payloads, honest OS awareness, and graceful timeouts than complex peer meshes.

## References &amp; Further Reading

- S. Cheshire &amp; M. Krochmal (2013), [*Multicast DNS (RFC 6762)*](https://datatracker.ietf.org/doc/html/rfc6762), IETF (zero-configuration local network room discovery without central infrastructure).
- M. Bellare, R. Canetti &amp; H. Krawczyk (1996), [*Keying Hash Functions for Message Authentication*](https://doi.org/10.1007/3-540-68697-5_1), CRYPTO '96 (foundational keyed-hashing construction behind deriving unlinkable per-session tokens from a local secret and room salt).
