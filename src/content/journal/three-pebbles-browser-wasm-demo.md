---
title: "Try Before You Install: Running a 288 KB Rust AI Engine in the Browser"
date: 2026-11-22
summary: "How Three Pebbles ships a real playable browser demo from plain static files: running the Rust Alpha-Beta engine in an isolated 18-line Web Worker with zero server headers, no external CDN, and a 2.92 MB gzipped download."
tags:
  - WebAssembly
  - Rust
  - Flutter
readTime: "5 min read"
project: "three-pebbles"
published: true
specs:
  - label: "Engine Footprint"
    detail: "288 KB raw (~120 KB gzipped) Rust Wasm AI module; 2.92 MB total gzipped Chrome download."
  - label: "Off-Thread Trick"
    detail: "18-line Web Worker with isolated Wasm memory: no SharedArrayBuffer, COOP/COEP, or nightly Rust."
  - label: "Static Hosting"
    detail: "Zero external CDNs (--no-web-resources-cdn), no <base> tag, no backend API or storage."
  - label: "Playable Now"
    detail: "Real GameScreen and real Rust AI live at /three-pebbles/play/ with zero install or sign-up."
---

Convincing someone to install a mobile game from a webpage is a big ask; static screenshots only tell half the story. Letting a visitor play the real board and face the real computer opponent directly in their browser turns a landing page into a live handshake.

You can **[play Three Pebbles right in your browser](/three-pebbles/play/)** with zero install, zero sign-up, and zero cloud servers. It is not a watered-down JavaScript mock: it runs the exact same Flutter board UI and the exact same Rust Alpha-Beta search engine behind **[Three Pebbles](/three-pebbles/)** (covered earlier in [Classic AI Before LLMs](/journal/three-pebbles-ai-engine/)). Getting that native engine running smoothly inside plain static hosting took a few deliberate shortcuts.

## The static-hosting wall

On iOS and Android, Flutter talks to our Rust engine over `flutter_rust_bridge` (FRB) and thinks on background threads without blocking animations. On the web, standard async FRB expects a threaded WebAssembly build backed by `SharedArrayBuffer`, a nightly Rust compiler (`-Z build-std`), and custom `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` HTTP headers from the server.

Plain static hosting on GitHub Pages does not let you attach custom response headers. Yet running an Alpha-Beta search directly on the browser's main UI thread would freeze every stone placement animation while the computer thinks.

## The 18-line workaround: isolated Wasm memory

Instead of sharing one WebAssembly memory pool across threads, I split the work cleanly at the boundary:

1. **Keep fast rule checks synchronous on the main thread:** Legal-move checks and line detection take microseconds, so `WebInlineHandler` lets synchronous calls stay on the UI thread and blocks any threaded async FFI calls.
2. **Give AI search its own tiny Web Worker:** A dedicated **18-line / 922-byte** worker (`engine_worker.js`) loads its own isolated **288 KB** copy of `three_pebbles_engine_bg.wasm`, compiled with stable Rust via `wasm-pack --target no-modules --release`.

Because the worker owns its own linear memory, there is nothing to share, no `SharedArrayBuffer`, and no server headers needed. Dart packs the board state (`TpPosition`: both 64-bit bitboards plus game rules and difficulty flags) into a flat 15-integer `BigInt64Array` via `postMessage`. On the Rust side, a 55-line entry point (`web_search` in `rust/src/web_worker.rs`) unpacks those 15 integers, calls the exact same `run_search` function used on phones, and posts back `[id, bestMove, score, depth, nodes, threadsUsed]`.

<figure class="figure-plate">
<div class="figure-head">
<span class="figure-label">Figure 1 · Isolated Web Worker Architecture</span>
<span class="figure-sub">Zero Server Headers · 288 KB Rust Wasm · Static Hosting</span>
</div>
<svg class="diagram-svg" viewBox="0 0 760 330" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Architecture diagram showing Flutter skwasm on the UI thread sending a 15-int BigInt64Array via postMessage to an 18-line Web Worker running an isolated 288 KB Rust Wasm engine, with a 4-item static hosting budget strip below.">
<defs>
<marker id="diag-wasm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
<path d="M 1 2 L 9 5 L 1 8 z" fill="var(--accent)" />
</marker>
</defs>
<rect x="16" y="16" width="248" height="196" rx="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.4" />
<rect x="16" y="16" width="248" height="28" rx="4" fill="var(--inset)" />
<text x="140" y="34" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--ink)">UI THREAD · FLUTTER SKWASM</text>
<rect x="30" y="58" width="220" height="30" rx="3" fill="var(--inset)" stroke="var(--hairline-strong)" />
<text x="140" y="77" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="10.5" fill="var(--ink)">Real GameScreen (60 fps canvas)</text>
<rect x="30" y="96" width="220" height="30" rx="3" fill="var(--inset)" stroke="var(--hairline-strong)" />
<text x="140" y="115" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="10.5" fill="var(--ink)">Sync rules &amp; legal-move checks</text>
<rect x="30" y="134" width="220" height="30" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
<text x="140" y="153" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.2" font-weight="600" fill="var(--accent)">EngineSearch bridge</text>
<text x="140" y="192" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">Main-thread fallback if worker blocked</text>

<line x1="270" y1="88" x2="474" y2="88" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#diag-wasm-arrow)" />
<rect x="284" y="58" width="178" height="22" rx="11" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.1" />
<text x="373" y="72.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.1" font-weight="600" fill="var(--accent)">postMessage([id, 15×i64])</text>

<line x1="478" y1="146" x2="274" y2="146" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#diag-wasm-arrow)" />
<rect x="284" y="154" width="178" height="22" rx="11" fill="var(--bg)" stroke="var(--hairline-strong)" />
<text x="373" y="168.5" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.1" fill="var(--ink)">[id, bestMove, score, depth]</text>

<rect x="484" y="16" width="260" height="196" rx="5" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.5" />
<rect x="484" y="16" width="260" height="28" rx="4" fill="var(--accent)" />
<text x="614" y="34" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.2" font-weight="600" fill="var(--bg)">WEB WORKER · engine_worker.js (922 B)</text>
<rect x="498" y="58" width="232" height="30" rx="3" fill="var(--inset)" stroke="var(--hairline-strong)" />
<text x="614" y="77" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="10.5" fill="var(--ink)">Isolated 288 KB Rust Wasm instance</text>
<rect x="498" y="96" width="232" height="30" rx="3" fill="var(--inset)" stroke="var(--hairline-strong)" />
<text x="614" y="115" text-anchor="middle" font-family="-apple-system, 'Helvetica Neue', sans-serif" font-size="10.5" fill="var(--ink)">Own linear memory (zero shared RAM)</text>
<rect x="498" y="134" width="232" height="30" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
<text x="614" y="153" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.2" font-weight="600" fill="var(--accent)">web_search Alpha-Beta loop</text>
<text x="614" y="192" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8.2" fill="var(--muted)">100 ms warm-up · terminate() cancels</text>

<rect x="16" y="228" width="728" height="86" rx="5" fill="var(--inset)" stroke="var(--hairline-strong)" />
<text x="380" y="248" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9" font-weight="600" fill="var(--muted)">STATIC HOSTING BUDGET</text>
<rect x="30" y="258" width="164" height="44" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
<text x="112" y="276" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">0 Server Headers</text>
<text x="112" y="292" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">No COOP/COEP or SAB</text>

<rect x="208" y="258" width="164" height="44" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
<text x="290" y="276" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">288 KB Raw Engine</text>
<text x="290" y="292" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">~120 KB gzipped Wasm</text>

<rect x="386" y="258" width="164" height="44" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
<text x="468" y="276" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">2.92 MB Total</text>
<text x="468" y="292" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">Gzipped Chrome load</text>

<rect x="564" y="258" width="166" height="44" rx="4" fill="var(--bg)" stroke="var(--hairline-strong)" />
<text x="647" y="276" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">0 External Requests</text>
<text x="647" y="292" text-anchor="middle" font-family="'SF Mono', Menlo, monospace" font-size="8" fill="var(--muted)">No CDN · No tracking</text>
</svg>
<figcaption class="figure-caption">Figure 1: Isolating the Rust Wasm engine inside an 18-line Web Worker keeps Flutter animations smooth on plain static hosting without COOP/COEP headers.</figcaption>
</figure>

## Warm-up, instant cancellation, and safe fallback

Three small details keep the turn-by-turn experience snappy:

- **Pre-warming on launch:** Right as the start board appears, `EngineSearch` sends a disposable `100 ms` warm-up search (`id: -1`) into the worker. That compiles the Wasm module and allocates its search table before the player places their first stone.
- **Instant cancellation via `terminate()`:** A running Wasm Alpha-Beta search is one tight loop that never checks the message queue mid-turn. If a player hits Undo, Restart, or Leave while the computer is still thinking, `EngineSearch` simply calls `worker.terminate()` and spawns a fresh worker for the next game.
- **Main-thread fallback:** If a browser environment ever refuses to start a Web Worker, `EngineSearch` falls back to running the exact same synchronous Rust search on the main thread right after `SchedulerBinding.instance.endOfFrame`, so the player's own move always paints first.

## Putting the bundle on a diet (2.92 MB gzipped)

A web demo only converts curious visitors if it loads fast and sends zero third-party pings:

- **Zero external CDNs:** Building with `flutter build web --wasm --no-web-resources-cdn` bundles the renderer locally so no request ever leaves for Google's CDN.
- **Trimming every unused byte:** The build script deletes the fallback `dart2js` JS bundle and legacy CanvasKit renderer (keeping only `skwasm` for Chromium and `skwasm_heavy` for Safari), removes debug maps and service-worker boilerplate, and strips licensed sound files, country flags, and unused non-Latin fonts (`Vazirmatn` and `NotoSansDevanagari`, cleaned out of `FontManifest.json`) for the English-only demo. That brought Chrome's total wire transfer down from **3.35 MB** to **2.92 MB** gzipped (with the Rust AI module itself at roughly **120 KB** gzipped), reaching first frame in under 4 seconds on Fast 4G behind a custom HTML loading bar.
- **Relocatable static paths:** Omitting `<base href>` lets the exact same folder run identically at `/` locally and under `/three-pebbles/play/` on `karellostudio.com`.
- **One mobile benchmarking trap:** On iOS Safari, testing over plain LAN `http://` disables JS and Wasm JIT compilation under Enhanced Security (roughly **13 to 23× slower**), so real mobile speed only shows up once served over `https://`.

## An Honest Security Note (Mi Data, Su Data)

Before any security engineer opens DevTools: yes, shipping the real Rust engine to the browser means anyone can download the **288 KB** `.wasm` module and the 18-line worker script, call `web_search` directly from their own console, or run a WebAssembly decompiler to read the bitboard masks and scoring weights (just as anyone can unzip the native `.so` from an Android APK).

I know, and I am completely fine with that. *Mi data, su data* (&lt;3). There are zero accounts, zero API keys, zero private signing keys, and zero personal data inside the bundle (and the build script remaps and guards against local build-machine paths leaking into the compiled `.wasm`). All you will find inside is classic game-tree search math. Hiding a board-game opponent behind a remote server would defeat the whole [zero-server, offline-first point](/journal/starting-offline-and-three-pebbles/) of Three Pebbles in the first place.

## Try it right now

Open **[Three Pebbles in your browser](/three-pebbles/play/)** to play Easy or Medium on the Standard board with no install or account. If you enjoy matching lines against the engine, the full **[Three Pebbles](/three-pebbles/)** release on iOS and Android adds the larger Classic and Advanced boards, [mix-and-match themes](/journal/three-pebbles-themes-and-first-ui/), Hard AI, and [local Bluetooth + Wi-Fi play](/journal/three-pebbles-nearby-multiplayer/) across a table.

## References & Further Reading

1. MDN Web Docs, [*Web Workers API*](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
2. MDN Web Docs, [*Cross-Origin-Opener-Policy & SharedArrayBuffer*](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer#security_requirements)
3. wasm-bindgen Contributors, [*The wasm-bindgen Guide*](https://wasm-bindgen.github.io/wasm-bindgen/)
4. Flutter Documentation, [*Support for WebAssembly (Wasm)*](https://docs.flutter.dev/platform-integration/web/wasm)
