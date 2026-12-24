# Project Assets (`assets/`)

All character figures, transparent cutouts, portraits, backgrounds, audio tracks, sound effects, and animation rigs used in **Rank F → ∞: Unlimited Healing** are organized here.

## Folder Structure

- **`characters/figures/`** — Standalone full-body transparent PNG character figures (matching the final rendered video):
  - `sora_figure.png` — Sora (Academy uniform, glowing emerald `∞` wrist cuff)
  - `sora_village_figure.png` — Sora (Oakhaven humble village outfit)
  - `sora_awake_figure.png` — Sora (Awakened `∞` form with emerald glow)
  - `cade_figure.png` — Cade (Crimson battle armor & cape, blazing fire fist)
  - `cade_noble_figure.png` — Cade (Ashford noble royal outfit with golden crown & cape)
  - `yuna_figure.png` — Yuna (Rank-S lightning academy uniform)
  - `grand_arbiter_figure.png` — Grand Arbiter (Academy judge holding floating Rank Scroll)
- **`characters/cutouts/`** — Transparent PNG upper-body cutouts (plus Grand Arbiter SVG/PNG) for custom rigging & compositing:
  - `cut_sora.png`, `cut_sora_village.png`, `cut_sora_awake.png`
  - `cut_cade.png`, `cut_cade_noble.png`
  - `cut_yuna.png`, `cut_yuna_clean.png`
  - `grand_arbiter.svg`, `grand_arbiter.png`
- **`characters/originals/`** — Source 3D Roblox-anime portrait renders:
  - `sora.jpg`, `cade.jpg`, `infirmary_yuna.jpg`
- **`backgrounds/`** — 16:9 widescreen 3D fantasy environments:
  - `bg_village.jpg` — Oakhaven simple village at sunrise
  - `bg_mansion.jpg` — Ashford golden royal palace courtyard
  - `bg_academy_gate.jpg` — Royal Academy entrance bridge
  - `bg_hall_day.jpg` — Great Awakening Hall (daytime, 6 closed eyes)
  - `statue_night.jpg` — Great Awakening Hall (midnight, 6 glowing cyan eyes)
  - `bg_infirmary_empty.jpg` — Academy infirmary room (empty interior)
  - `arena.jpg` — Grand colosseum arena
  - `wrist_macro.jpg` — Macro wrist `∞` reveal backdrop
- **`rigs/`** — Deterministic animation & VFX JavaScript engines:
  - `engine.js` — 2.5D hybrid actor rig, lip-sync, eye blinks, capes, and Canvas VFX suite
  - `characters.js` — Legacy SVG character rig helper
- **`audio/`**:
  - `v2/` — Final 4m 18s multi-voice narration (`s1_01.mp3`–`s10_04.mp3`), `bgm_epic.mp3`, `manifest.json`, and `timeline.json`
  - `legacy/` — Earlier v1 voiceover (`vo1.mp3`–`vo5.mp3`) and `bgm.mp3`
- **`sfx/`** — All 23 sound effects (`fire_blast.mp3`, `explosion.mp3`, `lightning_zap.mp3`, `heal_aura.mp3`, impacts, whooshes, chimes, sparkles, etc.)
