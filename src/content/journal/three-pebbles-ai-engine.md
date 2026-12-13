---
title: "Classic AI Before LLMs: From Minimax to Parallel Search"
date: 2026-06-05
summary: "A plain look at how classic pre-LLM search ideas turned a slow Minimax prototype into a sharp offline opponent: what each step added, and what it actually achieved."
tags:
  - Classic AI
  - Algorithms
  - Rust
readTime: "4 min read"
project: "three-pebbles"
published: true
specs:
  - label: "Board Speed"
    detail: "Packing 48 squares into two 64-bit numbers cut scoring to ~70 ns."
  - label: "Smarter Play"
    detail: "Fixing threat scoring + quiescence lifted Fly Anywhere wins from 42.5% to 95.0%."
  - label: "Multi-Core Fix"
    detail: "Staggering helper threads cut repeat work by 68% (0.47× to 1.66× faster)."
  - label: "Human Feel"
    detail: "Easy and Medium look fewer turns ahead and vary among sensible top moves."
---

Long before large language models, game AI meant looking a few turns ahead, trimming away bad moves early, and scoring the board by hand. When I built the computer opponent for [Three Pebbles](/three-pebbles/), I wanted it to run fast [offline with zero cloud APIs](/journal/starting-offline-and-three-pebbles/), so I went straight back to those classic ideas.

I started with basic **Minimax** checking every reply turn by turn. On the 9-square Classic board it worked right away. On the 48-square Advanced board, each extra turn of lookahead multiplied the work by roughly **15×**, and even a shallow search stalled for seconds.

Making it feel snappy and genuinely smart came down to four straightforward steps.

## 1. Skip useless branches and pack the board

Adding **Alpha-Beta pruning** [1] paired with **Iterative Deepening** [2] meant the engine stops exploring a reply the moment it sees an option is already worse than a known alternative, while always keeping a finished move ready before its timer runs out.

Next came a simple representation trick: even 48 squares fit inside a single 64-bit integer. Holding my pieces in one number and yours in another let the engine spot lines of three and open threats with fast bitwise operations instead of slow board arrays, cutting a board check down to roughly **70 nanoseconds**.

## 2. Finish tactical turns and stop hoarding threats

Once the engine searched deeper, test matches revealed an odd habit: I had scored *almost* completing a line almost as highly as actually completing one. So the opponent kept setting up forks and **refusing to cash in open lines**, taking only **33%** of available lines on Standard and **6%** on Fly Anywhere. Turns out teaching a computer to admire its own clever traps instead of actually winning makes it play like a very smug human.

Lowering future-threat weight below real points fixed the greedy hoarding. Adding **Quiescence Search** [3] kept it from stopping blindly mid-exchange, and skipping obviously quiet branches (**Null-Move Pruning** [4], turned off carefully near tight endgames) let it reach deeper on the same clock. Together, test win rates jumped from **75.0% to 82.3%** on Standard and **42.5% to 95.0%** on Fly Anywhere.

## 3. Let multiple cores share work without stalling

Throwing 8 CPU cores at the search initially made it **slower** (`0.47×` the speed of 1 core), because every core walked down the exact same move lines and bumped into one another waiting on memory locks.

Switching to a **lock-free shared transposition table** [5] removed waiting between threads, and starting helper cores on staggered search depths stopped them from copying the exact same work. Repeat nodes dropped by **68%**, flipping 8-core time-to-depth from **0.47× to 1.66×** (and **4.5 to 7.6×** raw search speed).

<figure class="figure-plate">
<svg viewBox="0 0 760 390" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alpha-Beta pruned search tree alongside a 64-bit bitboard line-detection grid and four performance milestones">
  <defs>
    <marker id="diag-ai-vis-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>
  <rect x="16" y="16" width="388" height="250" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="210" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--accent)">ALPHA-BETA PRUNED SEARCH TREE</text>
  <text x="210" y="54" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">Explored winning line vs. branches cut off early</text>
  <line x1="210" y1="86" x2="104" y2="140" stroke="var(--accent)" stroke-width="1.8" />
  <line x1="210" y1="86" x2="210" y2="140" stroke="var(--hairline-strong)" stroke-width="1.3" />
  <line x1="210" y1="86" x2="318" y2="140" stroke="var(--hairline-strong)" stroke-width="1.3" stroke-dasharray="4 3" />
  <line x1="104" y1="140" x2="64" y2="198" stroke="var(--accent)" stroke-width="1.8" />
  <line x1="104" y1="140" x2="144" y2="198" stroke="var(--hairline-strong)" stroke-width="1.2" />
  <line x1="210" y1="140" x2="182" y2="198" stroke="var(--hairline-strong)" stroke-width="1.2" />
  <line x1="210" y1="140" x2="242" y2="198" stroke="var(--hairline-strong)" stroke-width="1.2" stroke-dasharray="3.5 3" />
  <line x1="318" y1="140" x2="288" y2="198" stroke="var(--hairline-strong)" stroke-width="1.2" stroke-dasharray="3.5 3" />
  <line x1="318" y1="140" x2="348" y2="198" stroke="var(--hairline-strong)" stroke-width="1.2" stroke-dasharray="3.5 3" />
  <circle cx="264" cy="113" r="8" fill="var(--inset)" />
  <line x1="259" y1="108" x2="269" y2="118" stroke="var(--accent)" stroke-width="1.8" />
  <line x1="269" y1="108" x2="259" y2="118" stroke="var(--accent)" stroke-width="1.8" />
  <circle cx="226" cy="169" r="7" fill="var(--inset)" />
  <line x1="222" y1="165" x2="230" y2="173" stroke="var(--accent)" stroke-width="1.6" />
  <line x1="230" y1="165" x2="222" y2="173" stroke="var(--accent)" stroke-width="1.6" />
  <circle cx="210" cy="86" r="13" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.5" />
  <text x="210" y="89.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--ink)">P0</text>
  <circle cx="104" cy="140" r="11" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.5" />
  <text x="104" y="143" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--accent)">MAX</text>
  <circle cx="210" cy="140" r="10" fill="var(--bg)" stroke="var(--hairline-strong)" stroke-width="1.2" />
  <circle cx="318" cy="140" r="10" fill="var(--inset)" stroke="var(--hairline-strong)" stroke-dasharray="2.5 2.5" />
  <circle cx="64" cy="198" r="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6" />
  <text x="64" y="201" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--accent)">+14</text>
  <circle cx="144" cy="198" r="10" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="144" y="201" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">-3</text>
  <circle cx="182" cy="198" r="10" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="182" y="201" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">-8</text>
  <circle cx="242" cy="198" r="10" fill="var(--inset)" stroke="var(--hairline-strong)" stroke-dasharray="2.5 2.5" />
  <circle cx="288" cy="198" r="10" fill="var(--inset)" stroke="var(--hairline-strong)" stroke-dasharray="2.5 2.5" />
  <circle cx="348" cy="198" r="10" fill="var(--inset)" stroke="var(--hairline-strong)" stroke-dasharray="2.5 2.5" />
  <rect x="28" y="218" width="74" height="19" rx="9" fill="var(--bg)" stroke="var(--accent)" />
  <text x="65" y="230.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" font-weight="600" fill="var(--accent)">Best +14</text>
  <rect x="242" y="218" width="148" height="19" rx="9" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="316" y="230.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Pruned: never searched</text>
  <text x="210" y="254" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Solid = searched · Dashed × = beta cutoff skipped</text>
  <rect x="420" y="16" width="324" height="250" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="582" y="38" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="10" font-weight="600" fill="var(--accent)">64-BIT BITBOARD EVALUATION</text>
  <text x="582" y="54" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.5" fill="var(--muted)">Two u64 integers replace array loops</text>
  <rect x="444" y="74" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="463" y="74" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="482" y="74" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="501" y="74" width="16" height="16" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
  <rect x="444" y="93" width="16" height="16" rx="2" fill="var(--accent)" stroke="var(--accent)" />
  <rect x="463" y="93" width="16" height="16" rx="2" fill="var(--accent)" stroke="var(--accent)" />
  <rect x="482" y="93" width="16" height="16" rx="2" fill="var(--accent)" stroke="var(--accent)" />
  <rect x="501" y="93" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="444" y="112" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="463" y="112" width="16" height="16" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
  <rect x="482" y="112" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="501" y="112" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="480.5" y="143" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">P1 u64</text>
  <text x="582" y="106" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="16" font-weight="600" fill="var(--accent)">&amp;</text>
  <rect x="646" y="74" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="665" y="74" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="684" y="74" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="703" y="74" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="646" y="93" width="16" height="16" rx="2" fill="var(--accent-soft)" stroke="var(--ink)" stroke-width="1.3" />
  <rect x="665" y="93" width="16" height="16" rx="2" fill="var(--accent-soft)" stroke="var(--ink)" stroke-width="1.3" />
  <rect x="684" y="93" width="16" height="16" rx="2" fill="var(--accent-soft)" stroke="var(--ink)" stroke-width="1.3" />
  <rect x="703" y="93" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="646" y="112" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="665" y="112" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="684" y="112" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <rect x="703" y="112" width="16" height="16" rx="2" fill="var(--bg)" stroke="var(--hairline-strong)" />
  <text x="682.5" y="143" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--ink)">Line Mask u64</text>
  <line x1="582" y1="146" x2="582" y2="165" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#diag-ai-vis-arrow)" />
  <rect x="438" y="169" width="288" height="46" rx="4" fill="var(--bg)" stroke="var(--accent)" />
  <text x="582" y="187" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" fill="var(--ink)">(p1_bits &amp; line_mask) == line_mask</text>
  <text x="582" y="204" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.8" font-weight="600" fill="var(--accent)">3-in-a-row detected in ~70 ns</text>
  <text x="582" y="242" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.3" fill="var(--muted)">0 heap allocations · 1 CPU register per side</text>
  <rect x="16" y="282" width="170" height="90" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="101" y="303" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--muted)">01 · MINIMAX</text>
  <text x="101" y="328" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="11" font-weight="600" fill="var(--ink)">~15× per ply</text>
  <text x="101" y="352" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Stalled past depth 2</text>
  <rect x="202" y="282" width="170" height="90" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="287" y="303" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">02 · PRUNE + BITS</text>
  <text x="287" y="328" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="11" font-weight="600" fill="var(--accent)">~70 ns / board</text>
  <text x="287" y="352" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Alpha-Beta + u64</text>
  <rect x="388" y="282" width="170" height="90" rx="4" fill="var(--inset)" stroke="var(--hairline-strong)" />
  <text x="473" y="303" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">03 · QUIESCENCE</text>
  <text x="473" y="328" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="11" font-weight="600" fill="var(--accent)">42.5% → 95.0%</text>
  <text x="473" y="352" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Calms wild exchanges</text>
  <rect x="574" y="282" width="170" height="90" rx="4" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.4" />
  <text x="659" y="303" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--accent)">04 · PARALLEL</text>
  <text x="659" y="328" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="11" font-weight="600" fill="var(--accent)">0.47× → 1.66×</text>
  <text x="659" y="352" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">-68% repeat nodes</text>
</svg>
<figcaption>Figure 1: Alpha-Beta pruning skips hopeless branches on a 64-bit bitboard representation, pairing with quiescence search and staggered cores to reach real-time tactical play.</figcaption>
</figure>

## 4. Keeping Easy and Medium fun to play

An unbeatable computer gets boring fast, yet making an opponent play randomly feels fake too. Instead of throwing in random blunders, Easy and Medium simply look fewer turns ahead on one thread and mix lightly among their best sensible moves, so they still block obvious traps while giving you room to outplay them. You can also see how this same Rust search engine runs directly inside a browser in [Try Before You Install: Running a 288 KB Rust AI Engine in the Browser](/journal/three-pebbles-browser-wasm-demo/) (or [play it live right now](/three-pebbles/play/)).

## References &amp; Further Reading

1. D. E. Knuth &amp; R. W. Moore (1975), [*An Analysis of Alpha-Beta Pruning*](<https://doi.org/10.1016/0004-3702(75)90019-3>), Artificial Intelligence, 6(4), 293-326.
2. T. A. Marsland (1983), [*Relative Efficiency of Alpha-Beta Implementations*](https://www.ijcai.org/proceedings/1983/184), Proceedings of IJCAI-83, pp. 763-766.
3. D. F. Beal (1990), [*A Generalised Quiescence Search Algorithm*](<https://doi.org/10.1016/0004-3702(90)90072-8>), Artificial Intelligence, 43(1), 85-98.
4. E. A. Heinz (1999), [*Adaptive Null-Move Pruning*](https://doi.org/10.3233/ICG-1999-22302), ICCA Journal, 22(3), 123-132.
5. R. M. Hyatt &amp; T. Mann (2002), [*A Lockless Transposition Table Implementation for Parallel Search*](https://doi.org/10.3233/ICG-2002-25104), ICGA Journal, 25(1), 36-39.
