# NEON TRINER — 3×3 VIDEO PRODUCTION MATRIX

This document defines two independent axes. It is not a choice between three mutually exclusive videos.

## Axis A — device/performance profile

| Profile | Intended hardware | Production strategy | Must preserve |
|---|---|---|---|
| MOBILE | Phones/tablets, limited thermals and memory | Proxies, baked effects, reduced particle/volumetric budgets, efficient codecs | Full 20-minute story, all chapters, narration, subtitles |
| BALANCED | Mainstream laptops/desktops/tablets | Adaptive preview resolution, moderate simulations, selective effects, caching | Full story and core cinematic motifs |
| ULTRA | Gaming PC/workstation | Highest practical simulation, particles, volumetrics, denoise and compositing | Full story; scale to actual GPU/VRAM |

## Axis B — render quality

| Tier | Purpose | Typical output approach | Restrictions |
|---|---|---|---|
| PREVIEW | Fast review | Proxy/1080p draft, fast encode | Clearly label PREVIEW; not final master |
| STANDARD | Polished shareable video | 1080p/1440p, good bitrate, finished audio | Do not claim 4K if not rendered at 4K |
| CINEMATIC | Best practical master | Prefer 4K UHD, high-bitrate mezzanine, managed 10-bit/HDR only if verified | Never invent native detail or HDR metadata |

## All nine combinations

| # | Device profile | Render tier | Practical meaning |
|---:|---|---|---|
| 1 | MOBILE | PREVIEW | Lightweight draft for phone-oriented review |
| 2 | MOBILE | STANDARD | Mobile-friendly processing, polished delivery |
| 3 | MOBILE | CINEMATIC | Efficient workflow on constrained hardware; offline master rendering may run elsewhere |
| 4 | BALANCED | PREVIEW | Fast draft on mainstream hardware |
| 5 | BALANCED | STANDARD | Default recommended production target |
| 6 | BALANCED | CINEMATIC | Higher-quality offline render with controlled resource use |
| 7 | ULTRA | PREVIEW | Fast editorial draft; do not waste maximum GPU budget |
| 8 | ULTRA | STANDARD | High-end production with practical delivery settings |
| 9 | ULTRA | CINEMATIC | Maximum quality supported by source footage, tools and workstation |

## Invariants
Every combination must use the same:
- 20:00 runtime target and four exact 05:00 chapters;
- shot order, story, key narration, brand lockup and subtitles;
- visual continuity and factual/scientific guardrails.

Only render strategy, simulation budget, preview quality, effects quality, encoding and delivery settings may change.

## Important distinctions
- Device profile is a resource strategy, not a resolution promise.
- Render tier is output fidelity, not a different story.
- MOBILE + CINEMATIC does not mean a phone can render a 4K master; use proxies and/or remote/offline rendering.
- ULTRA does not guarantee a particular FPS or render time.
- 4K upscaling is not equivalent to native 4K source detail.
- HDR/10-bit should only be advertised if the whole pipeline and output metadata are verified.

## QA per combination
Record hardware, software/tool versions, source resolution, timeline duration, output resolution, frame rate, codec, bitrate, color space, audio sample rate, render time, file size, measured duration, decode/playback check and known limitations. Never reuse one combination's QA report as proof for another.
