---
title: "Zero-Trust Offline Updates: Shipping Signed Word Packs Without User Accounts"
date: 2026-12-04
summary: "How Categrove refreshes 15-language word packs from an anonymous static mirror using SHA-256 content addressing, chunked STREAM AES-256-GCM encryption, Ed25519 signatures, and zero-downtime key rotation."
tags:
  - Cryptography
  - Offline
  - Distribution
readTime: "5 min read"
project: "categrove"
published: true
specs:
  - label: "Delivery Model"
    detail: "Anonymous static content-addressed files; no accounts or user tokens."
  - label: "Encryption"
    detail: "Chunked STREAM AES-256-GCM (7-byte nonce, 1 MiB authenticated segments)."
  - label: "Signatures"
    detail: "Ed25519 manifest signatures verified offline against pinned public keys."
  - label: "Key Rotation"
    detail: "Dual-signature overlap lets old and new app builds verify seamlessly."
---

[Skipping user accounts](/journal/starting-offline-and-three-pebbles/) works smoothly until [Categrove](/journal/pen-paper-and-categrove/) needs to fix a typo in its [15-language word packs](/journal/separating-the-offline-word-engine/) or publish refreshed categories between full app updates.

Putting those packs behind an authenticated API would drag login tokens, session management, and per-user server traffic right back through the front door. Instead, Karello Studio ships pack updates over a plain, anonymous static mirror, letting the device treat the entire network hop as completely untrusted and verify every byte itself offline.

## Immutable Content Addressing Prevents Half-Updates

Classic software updaters often stumble on cache skew: a client fetches today's catalog file alongside yesterday's cached signature or archive, and verification explodes mysteriously on healthy phones.

The update layout avoids that trap through **content addressing**:

- **Every pack lives at `<sha256>.fst.gz`:** Changing even one word produces a new hash and a new immutable object URL, so older app versions keep working undisturbed without overwriting live blobs in place.
- **Every manifest signature lives at `<sha256-of-manifest>.sig`:** When an app fetches the manifest index, it immediately requests the detached signature tied to the *exact SHA-256 digest of the manifest bytes it actually received*. A CDN cache can never serve a mismatched manifest-and-signature pair.
- **Manifest updated last:** Publishing uploads every pack file and the hash-addressed signature *before* updating the root manifest pointer, making partial releases invisible to players.

<figure class="figure-plate">
<svg viewBox="0 0 760 404" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Manifest-Last Strata: untrusted static mirror settling immutable pack blobs and signatures before updating manifest.json, over a verified device plane with 1 MiB chunk verification, atomic swap, and dual-key overlap">
  <defs>
    <marker id="diag-zt-strata-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>
  <rect x="16" y="16" width="728" height="134" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" stroke-dasharray="4 3" />
  <text x="34" y="38" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--muted)">UNTRUSTED STATIC CDN PLANE</text>
  <text x="726" y="38" text-anchor="end" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--accent)">WRITE ORDER: LEFT → RIGHT</text>
  <rect x="34" y="54" width="196" height="58" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="132" y="74" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">1. &lt;sha256&gt;.fst.gz</text>
  <text x="132" y="92" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Immutable pack blobs</text>
  <text x="132" y="105" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">Uploaded first</text>
  <line x1="232" y1="83" x2="260" y2="83" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#diag-zt-strata-arrow)" />
  <rect x="264" y="54" width="196" height="58" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="362" y="74" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">2. &lt;sha256&gt;.sig</text>
  <text x="362" y="92" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Pinned to manifest bytes</text>
  <text x="362" y="105" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">Uploaded second</text>
  <line x1="462" y1="83" x2="490" y2="83" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#diag-zt-strata-arrow)" />
  <rect x="494" y="54" width="232" height="58" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5" />
  <text x="610" y="74" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">3. manifest.json (LAST)</text>
  <text x="610" y="92" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--ink)">Root pointer flips last</text>
  <text x="610" y="105" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">Half-uploads stay invisible</text>
  <text x="380" y="136" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.3" fill="var(--muted)">No login tokens · No per-user API · Cache skew impossible</text>
  <line x1="16" y1="168" x2="744" y2="168" stroke="var(--accent)" stroke-width="1.4" />
  <rect x="256" y="157" width="248" height="22" rx="11" fill="var(--bg)" stroke="var(--accent)" />
  <text x="380" y="171" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--accent)">ZERO-TRUST NETWORK BOUNDARY</text>
  <rect x="16" y="186" width="728" height="202" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="34" y="208" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">VERIFIED DEVICE PLANE</text>
  <text x="726" y="208" text-anchor="end" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">1 MiB STREAM AES-256-GCM TAPE</text>
  <rect x="34" y="224" width="72" height="42" rx="4" fill="var(--bg)" stroke="var(--accent)" />
  <text x="70" y="243" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">[0]</text>
  <text x="70" y="257" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="7.5" fill="var(--accent)">1 MiB ✓</text>
  <rect x="114" y="224" width="72" height="42" rx="4" fill="var(--bg)" stroke="var(--accent)" />
  <text x="150" y="243" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">[1]</text>
  <text x="150" y="257" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="7.5" fill="var(--accent)">1 MiB ✓</text>
  <rect x="194" y="224" width="72" height="42" rx="4" fill="var(--bg)" stroke="var(--accent)" />
  <text x="230" y="243" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">[2]</text>
  <text x="230" y="257" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="7.5" fill="var(--accent)">1 MiB ✓</text>
  <rect x="274" y="224" width="72" height="42" rx="4" fill="var(--bg)" stroke="var(--accent)" />
  <text x="310" y="243" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">[END]</text>
  <text x="310" y="257" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="7.5" fill="var(--accent)">Final tag ✓</text>
  <line x1="230" y1="266" x2="230" y2="288" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 2.5" />
  <circle cx="230" cy="277" r="6.5" fill="var(--inset)" />
  <line x1="226" y1="273" x2="234" y2="281" stroke="var(--accent)" stroke-width="1.6" />
  <line x1="234" y1="273" x2="226" y2="281" stroke="var(--accent)" stroke-width="1.6" />
  <rect x="128" y="290" width="204" height="24" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" stroke-dasharray="3 2.5" />
  <text x="230" y="305.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Bad chunk halts tape early</text>
  <line x1="346" y1="245" x2="392" y2="245" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#diag-zt-strata-arrow)" />
  <rect x="396" y="224" width="136" height="42" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="464" y="242" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" font-weight="600" fill="var(--ink)">fsync(tmp)</text>
  <text x="464" y="257" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="7.8" fill="var(--muted)">Decompress + size</text>
  <line x1="532" y1="245" x2="574" y2="245" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#diag-zt-strata-arrow)" />
  <circle cx="553" cy="245" r="5" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.4" />
  <rect x="578" y="224" width="148" height="42" rx="4" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.5" />
  <text x="652" y="242" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" font-weight="600" fill="var(--accent)">Atomic Rename</text>
  <text x="652" y="257" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="7.8" fill="var(--ink)">tmp → live swap</text>
  <rect x="270" y="328" width="220" height="46" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="0.8" />
  <line x1="44" y1="334" x2="490" y2="334" stroke="var(--muted)" stroke-width="1.2" />
  <line x1="44" y1="330" x2="44" y2="338" stroke="var(--muted)" stroke-width="1.2" />
  <line x1="490" y1="330" x2="490" y2="338" stroke="var(--muted)" stroke-width="1.2" />
  <text x="150" y="346" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">K1 (Old Builds)</text>
  <text x="380" y="354" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--accent)">Dual-Key Overlap (K1 &amp; K2)</text>
  <line x1="270" y1="370" x2="716" y2="370" stroke="var(--ink)" stroke-width="1.2" />
  <line x1="270" y1="366" x2="270" y2="374" stroke="var(--ink)" stroke-width="1.2" />
  <line x1="716" y1="366" x2="716" y2="374" stroke="var(--ink)" stroke-width="1.2" />
  <text x="612" y="365" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--ink)">K2 (New Builds)</text>
</svg>
<figcaption>Figure 1: The Manifest-Last Strata: immutable blobs settle before the root pointer updates, while the device verifies 1 MiB GCM chunks before an atomic tmp-to-live swap.</figcaption>
</figure>

## Chunked STREAM Encryption and Atomic Installs

Every single pack (free base packs included) is compressed and wrapped with **STREAM AES-256-GCM** using a **7-byte nonce** and **1 MiB** authenticated segments ending with an explicit final-block tag. Keeping free and optional packs encrypted through one format means the app maintains a single hardened loader path rather than two diverging code paths.

Just as importantly, chunked authenticated encryption lets the phone fail immediately at the *first* truncated or tampered 1 MiB segment without buffering an entire compressed archive unchecked in memory. Once verified, decompressed, and checked against expected byte counts, the unpacked store is flushed to disk and swapped into place via an atomic rename, so a sudden phone reboot never leaves a half-written dictionary behind.

## An Honest Threat Model (Or: Wearing Pants in Public)

Before any security engineer raises an eyebrow: yes, the symmetric decryption key for these word packs ships right inside the app binary. Anyone curious enough with a disassembler can pull it out, download the public packs from the static mirror, and read every word list.

I know, and I am completely fine with that. *Mi data, su data* (&lt;3). The encryption is not pretending to be unbreakable DRM; it is just putting on a pair of pants so the files are not walking around completely naked in public for drive-by scrapers. The **real** security boundary is the **Ed25519 signing key** below, which never ships inside the app, so while someone determined can inspect a dictionary, nobody can forge or sneak tampered data onto players' phones.

<figure class="figure-plate">
<svg viewBox="0 0 760 288" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Asymmetric Aperture: concentric porous bundled AES ring around a solid offline Ed25519 iris feeding a ticked 1 MiB stream into a single-throw atomic swap switch">
  <defs>
    <marker id="diag-zt-iris-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>
  <rect x="16" y="16" width="304" height="256" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="168" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">HONEST THREAT MODEL</text>
  <circle cx="168" cy="146" r="78" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="5 5" />
  <rect x="68" y="58" width="200" height="20" rx="10" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="168" y="71" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Bundled AES Key (Public)</text>
  <path d="M 122 122 A 52 52 0 0 1 196 102" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" />
  <path d="M 214 170 A 52 52 0 0 1 140 190" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" />
  <circle cx="168" cy="146" r="40" fill="var(--bg)" stroke="var(--accent)" stroke-width="2" />
  <text x="168" y="143" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--accent)">Ed25519</text>
  <text x="168" y="158" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--ink)">Offline Root</text>
  <text x="168" y="252" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">"Wearing pants" outside · Seal inside</text>
  <rect x="336" y="16" width="408" height="256" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <line x1="320" y1="126" x2="354" y2="126" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#diag-zt-iris-arrow)" />
  <text x="540" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">STREAMING AUTH TAPE &amp; ATOMIC SWITCH</text>
  <line x1="378" y1="101" x2="378" y2="108" stroke="var(--accent)" stroke-width="1.6" />
  <line x1="424" y1="101" x2="424" y2="108" stroke="var(--accent)" stroke-width="1.6" />
  <line x1="470" y1="101" x2="470" y2="108" stroke="var(--accent)" stroke-width="1.6" />
  <line x1="516" y1="101" x2="516" y2="108" stroke="var(--accent)" stroke-width="1.6" />
  <line x1="562" y1="101" x2="562" y2="108" stroke="var(--accent)" stroke-width="1.6" />
  <rect x="358" y="108" width="40" height="36" rx="3" fill="var(--bg)" stroke="var(--accent)" />
  <text x="378" y="130" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">[0]</text>
  <rect x="404" y="108" width="40" height="36" rx="3" fill="var(--bg)" stroke="var(--accent)" />
  <text x="424" y="130" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">[1]</text>
  <rect x="450" y="108" width="40" height="36" rx="3" fill="var(--bg)" stroke="var(--accent)" />
  <text x="470" y="130" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">[2]</text>
  <rect x="496" y="108" width="40" height="36" rx="3" fill="var(--bg)" stroke="var(--accent)" />
  <text x="516" y="130" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">[3]</text>
  <rect x="542" y="108" width="40" height="36" rx="3" fill="var(--bg)" stroke="var(--accent)" />
  <text x="562" y="130" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">[N]</text>
  <line x1="470" y1="144" x2="470" y2="174" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 2.5" />
  <rect x="366" y="176" width="210" height="36" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="471" y="191" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" font-weight="600" fill="var(--accent)">Bad tick trips stop-pin</text>
  <text x="471" y="205" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">Live pack stays untouched</text>
  <line x1="584" y1="126" x2="614" y2="126" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#diag-zt-iris-arrow)" />
  <rect x="618" y="72" width="110" height="110" rx="4" fill="var(--bg)" stroke="var(--accent)" />
  <text x="673" y="90" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" font-weight="600" fill="var(--accent)">ATOMIC SWAP</text>
  <line x1="638" y1="128" x2="690" y2="110" stroke="var(--accent)" stroke-width="2" />
  <circle cx="638" cy="128" r="3.5" fill="var(--ink)" />
  <circle cx="692" cy="110" r="3.5" fill="var(--accent)" />
  <text x="708" y="113" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="7.8" font-weight="600" fill="var(--accent)">New</text>
  <circle cx="692" cy="146" r="3.5" fill="var(--bg)" stroke="var(--muted)" stroke-width="1.3" />
  <text x="708" y="149" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="7.8" fill="var(--muted)">Old</text>
  <text x="673" y="170" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="7.8" fill="var(--muted)">Single throw</text>
  <rect x="354" y="226" width="372" height="30" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="540" y="244.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--ink)">Readable if unpacked · Unforgeable on player phones</text>
</svg>
<figcaption>Figure 2: The Asymmetric Aperture: a porous outer encryption layer keeps static files tidy, while the offline Ed25519 iris and ticked 1 MiB stream guard the atomic swap.</figcaption>
</figure>

## Separated Signing and Zero-Downtime Key Rotation

Inside automation, building packs and signing them never touch the same environment. One secret-free job compiles the deterministic packs and verifies all category/license checks; a separate isolated signing step independently re-verifies the manifest schema before attaching an **Ed25519** signature against pinned keys baked into the app binary.

When it is time to rotate signing keys, the manifest carries **two signatures simultaneously** during an overlap window. Older app versions validate signature one, newer builds validate signature two, and nobody gets locked out while still leaving user accounts completely out of the picture.

## References &amp; Further Reading

- V. T. Hoang, R. Reyhanitabar, P. Rogaway &amp; D. Vizár (2015), [*Online Authenticated-Encryption and its Nonce-Reuse Misuse-Resistance*](https://eprint.iacr.org/2015/189), CRYPTO 2015 (the STREAM chunked AEAD construction preventing truncation and segment reordering).
- D. J. Bernstein, N. Duif, T. Lange, P. Schwabe &amp; B.-Y. Yang (2012), [*High-speed high-security signatures*](https://doi.org/10.1007/s13389-012-0027-1), Journal of Cryptographic Engineering, 2(2), pp. 77–89 (Ed25519 design and deterministic verification).
- J. Samuel, N. Mathewson, J. Cappos &amp; R. Dingledine (2010), [*Survivable Key Compromise in Software Update Systems*](https://doi.org/10.1145/1866307.1866315), ACM CCS 2010 (The Update Framework / TUF principles for signed metadata and key rotation).
