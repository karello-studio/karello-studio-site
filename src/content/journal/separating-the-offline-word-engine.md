---
title: "One Data Engine, Three Games: Separating Wordsets From the UI"
date: 2026-12-08
summary: "Why deduplicating word data completely out of app UIs into a standalone Wordsets engine across 142 categories and 15 languages made curation far simpler and effortlessly powered Categrove, Word Tray, and Couch Spy."
tags:
  - Data Structures
  - Linguistics
  - Architecture
readTime: "6 min read"
project: "categrove"
published: true
specs:
  - label: "Curated Corpus"
    detail: "142 categories across 15 languages (2,130 ranked category tables)."
  - label: "Taxonomy"
    detail: "Directed Acyclic Graph (DAG) with one-way upward inheritance and sibling isolation."
  - label: "Lookup Engine"
    detail: "Compiled Finite-State Transducers (FST) memory-mapped directly on launch."
  - label: "Games Powered"
    detail: "Wordsets powers Categrove, Word Tray, and Couch Spy from zero duplicated UI lists."
---

While building [Categrove](/categrove/) from [its zen ink-on-paper roots](/journal/pen-paper-and-categrove/), maintaining curated categories across 15 languages quickly outgrew hand-edited app lists. Embedding word data directly inside game screens duplicates effort across screens, mixes translation edits with UI changes, and makes updating entries painful even with [zero-trust signed pack updates](/journal/zero-trust-signed-offline-pack-updates/) in place.

So I pulled the entire linguistic dataset, normalization pipeline, and compiled stores completely out of game UIs into a standalone offline data engine called **Wordsets**.

Deduplicating word data from app screens transformed maintenance immediately. Fix one alias, adjust one hierarchy link, or expand a language table once in Wordsets, and every screen stays clean. Even better, having one crisp, isolated offline word engine ready to reuse cleanly birthed two completely different games right alongside Categrove: [Word Tray](/word-tray/) (unscrambling sixteen words into four hidden themes) and [Couch Spy](/couch-spy/) (tabletop social deduction built around secret prompts).

## Organizing 142 Categories as a Graph, Not Folders

At **142 categories** across **15 languages** (**2,130** category tables total), flat lists duplicate work endlessly. Write `"Apple"` inside *Fruit*, and morally it already counts as valid for *Food*, *Plant*, and *Object*.

To avoid maintaining identical words in four places while also keeping unrelated party-game sets from leaking across games, the engine organizes categories as a **Directed Acyclic Graph (DAG)** with two simple rules:

- **One-way upward inheritance:** Every word row in a child category automatically compiles upward into all of its ancestors as an accepted answer. *"Apple"* lives once in *Fruit*, yet validates upward in *Food*, *Plant*, and *Object*. Acceptance flows strictly up: a generic food never leaks downward into *Fruit*. Your lasagna does not magically qualify as a fruit, no matter how persuasively your cousin argues at the table.
- **Two-way DAG Isolation:** Specialized word sets built specifically for sibling game boards stay strictly root-only. They never inherit into Categrove categories, and Categrove trees never pollute specialized puzzle decks.
- **Popularity tiers (`core`, `tail`, `extra`):** Row order is rank. High-recognition `core` words lead for hints, prompts, and card draws; `tail` fills out displays; obscure `extra` answers (including inherited descendants) stay silently accepted when a sharp player types them, without cluttering cards drawn on screen.

<figure class="figure-plate">
<svg viewBox="0 0 760 398" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One-way upward category DAG beside an isolation wall separating sibling decks, backed by a 15-language memory-mapped FST engine">
  <defs>
    <marker id="diag-ws-vis-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
    <marker id="diag-ws-vis-down-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
    </marker>
  </defs>
  <rect x="16" y="16" width="420" height="286" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="226" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--accent)">ONE-WAY UPWARD CATEGORY DAG</text>
  <text x="226" y="54" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">Words live once; acceptance compiles strictly upward</text>
  <line x1="226" y1="248" x2="226" y2="222" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#diag-ws-vis-up)" />
  <line x1="204" y1="188" x2="152" y2="162" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#diag-ws-vis-up)" />
  <line x1="248" y1="188" x2="300" y2="162" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#diag-ws-vis-up)" />
  <line x1="152" y1="128" x2="204" y2="102" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#diag-ws-vis-up)" />
  <line x1="300" y1="128" x2="248" y2="102" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#diag-ws-vis-up)" />
  <line x1="88" y1="158" x2="88" y2="192" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#diag-ws-vis-down-muted)" />
  <circle cx="88" cy="175" r="7" fill="var(--inset)" />
  <line x1="84" y1="171" x2="92" y2="179" stroke="var(--accent)" stroke-width="1.6" />
  <line x1="92" y1="171" x2="84" y2="179" stroke="var(--accent)" stroke-width="1.6" />
  <rect x="26" y="196" width="124" height="22" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="88" y="210.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Lasagna ≠ Fruit</text>
  <rect x="166" y="68" width="120" height="30" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="226" y="87" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--ink)">Object</text>
  <rect x="74" y="128" width="116" height="30" rx="4" fill="var(--bg)" stroke="var(--accent)" />
  <text x="132" y="147" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--ink)">Food</text>
  <rect x="262" y="128" width="116" height="30" rx="4" fill="var(--bg)" stroke="var(--accent)" />
  <text x="320" y="147" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--ink)">Plant</text>
  <rect x="166" y="188" width="120" height="30" rx="4" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.5" />
  <text x="226" y="207" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--accent)">Fruit</text>
  <rect x="142" y="248" width="168" height="30" rx="15" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4" />
  <text x="226" y="266.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">"Apple" (stored once)</text>
  <line x1="464" y1="20" x2="464" y2="298" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 4" />
  <rect x="453" y="82" width="22" height="154" rx="4" fill="var(--bg)" stroke="var(--accent)" />
  <text x="464" y="162" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--accent)" transform="rotate(-90 464 159)">DAG ISOLATION WALL</text>
  <rect x="492" y="16" width="252" height="286" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="618" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--ink)">ISOLATED SIBLING DECKS</text>
  <text x="618" y="54" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">Root-only · never pollute DAG</text>
  <rect x="508" y="74" width="220" height="96" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="522" y="99" width="9" height="9" rx="1.5" fill="var(--accent)" />
  <rect x="534" y="99" width="9" height="9" rx="1.5" fill="var(--accent)" />
  <rect x="546" y="99" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="558" y="99" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="522" y="111" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="534" y="111" width="9" height="9" rx="1.5" fill="var(--accent)" />
  <rect x="546" y="111" width="9" height="9" rx="1.5" fill="var(--accent)" />
  <rect x="558" y="111" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="522" y="123" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="534" y="123" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="546" y="123" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="558" y="123" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="522" y="135" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="534" y="135" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="546" y="135" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="558" y="135" width="9" height="9" rx="1.5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="582" y="110" font-family="'SF Mono', Menlo, monospace" font-size="10.5" font-weight="600" fill="var(--ink)">Word Tray</text>
  <text x="582" y="128" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">4×4 puzzle grids</text>
  <text x="582" y="144" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--accent)">No Categrove leaks</text>
  <rect x="508" y="186" width="220" height="96" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="528" y="218" width="32" height="40" rx="3" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <rect x="522" y="211" width="32" height="40" rx="3" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.3" />
  <circle cx="538" cy="227" r="4" fill="var(--accent)" />
  <line x1="529" y1="239" x2="547" y2="239" stroke="var(--muted)" stroke-width="1.4" />
  <text x="582" y="222" font-family="'SF Mono', Menlo, monospace" font-size="10.5" font-weight="600" fill="var(--ink)">Couch Spy</text>
  <text x="582" y="240" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">Secret prompt decks</text>
  <text x="582" y="256" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--accent)">Strictly root-only</text>
  <rect x="16" y="318" width="728" height="64" rx="4" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.3" />
  <text x="380" y="342" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">142 CATEGORIES × 15 LANGUAGES (2,130 TABLES) · TIERS: CORE · TAIL · EXTRA</text>
  <text x="380" y="364" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="var(--ink)">Global normalizer + data-driven alphabets compiled into memory-mapped FST stores.</text>
</svg>
<figcaption>Figure 1: One-way upward DAG inheritance lets "Apple" validate across ancestor categories while a strict isolation wall keeps Word Tray and Couch Spy decks separate inside the shared 15-language FST store.</figcaption>
</figure>

## Data-Driven Languages Without Per-Language Branches

Supporting 15 writing systems (Latin, Cyrillic, Arabic, Persian, Hebrew, Turkish, Greek-folded marks, and more) without writing fifteen fragile code paths meant putting linguistic rules inside the compiled data rather than game code.

One global normalizer folds case, Unicode accents, combining marks, hyphens, punctuation, and whitespace uniformly so `Ice Cream`, `ice-cream`, and `icecream` resolve to the exact same key. Meanwhile, each compiled language bundle carries its own round-letter alphabet table and leading-article strip rules (`the`, `l'`, `ال-`). Checking a starting letter evaluates the matched canonical display form, so `"Ñandú"` automatically counts under `Ñ` in Spanish while folding cleanly under `N` in alphabets that omit `Ñ`.

## Finite-State Transducers and Memory Mapping

Scanning thousands of plain text lines on every keystroke or card draw would chew through RAM and battery. Instead, every compiled pack compiles normalized keys into an immutable **Finite-State Transducer (FST)**: a compact, deterministic automaton that shares both common prefixes and suffixes across thousands of entries.

Once verified on the device, the app never parses JSON lists into giant heap hash tables on startup. It simply memory-maps the binary store straight off flash, leaving the operating system to page in only the bytes actually touched during play. That separation made expanding Categrove's library feel lightweight while handing Word Tray and Couch Spy a battle-tested word brain out of the box.

If you read all the way down here looking for a repo link, you curious [cat](/categrove/), the word lists stay private for now, though you can always poke the actual engine running live inside the game (&lt;3).

## References &amp; Further Reading

- J. Daciuk, S. Mihov, B. W. Watson &amp; R. E. Watson (2000), [*Incremental Construction of Minimal Acyclic Finite-State Automata*](https://aclanthology.org/J00-1002/), Computational Linguistics, 26(1), pp. 3–16 (compact prefix/suffix sharing for fast dictionary lookup).
- M. Mohri (1997), [*Finite-State Transducers in Language and Speech Processing*](https://aclanthology.org/J97-2003/), Computational Linguistics, 23(2), pp. 269–311 (weighted/indexed string-to-output mapping via finite-state transducers).
