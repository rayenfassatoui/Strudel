Strudel — Next.js + Strudel live-coding demo
===========================================

This repository started from the Next.js app router template and includes an in-browser live-coding editor powered by Strudel (a small live-coding music library).

What this project includes
--------------------------
- A minimalist artistic landing (hero) at `app/components/HeroSection.tsx`.
- A live Strudel editor at `app/components/StrudelEditor.tsx` you can open from the homepage.
- TypeScript + Tailwind CSS setup, and several Strudel packages added for in-browser evaluation and playback.

Quick start (install & run)
---------------------------
Prefer bun? use:

```powershell
bun install
bun run dev # if you prefer bun for running scripts (otherwise use the npm scripts below)
```

Using npm (works in all environments):

```powershell
npm install
npm run dev
# open http://localhost:3000
```

Where to look
-------------
- `app/page.tsx` — main page that renders the `HeroSection` and the `StrudelEditor` component.
- `app/components/HeroSection.tsx` — the minimal/artist landing hero.
- `app/components/StrudelEditor.tsx` — the live editor: write Strudel code, press Play.
- `types/strudel.d.ts` — local TypeScript module declarations for the Strudel packages we imported.

Installed Strudel-related dependencies (added during development)
---------------------------------------------------------------
- `@strudel/core`
- `@strudel/webaudio`
- `@strudel/mini`
- `@strudel/transpiler`
- `@strudel/tonal`
- `@strudel/soundfonts`

Quick Strudel examples (copy into the editor and press Play)
-----------------------------------------------------------
- Drums: `sound("bd sd bd sd")`
- Hi-hats: `sound("hh*8").fast(2)`
- Melody: `note("c3 e3 g3 c4").s("triangle")`
- Piano-ish: `note("c e g, eb g bb").s("piano")`
- Bass: `note("c2 c2 g1 g1").s("sawtooth").lpf(400)`
- Arpeggio: `note("<c3 e3 g3 b3>").fast(4).s("square")`

Troubleshooting audio
---------------------
- Browsers require user interaction to start audio. If you don't hear sound, try clicking on the page (or press Play) to initialize audio.
- Check browser site volume / system volume and disable any tab muting.
- Open the browser console (F12) and look for messages printed by the editor; it logs pattern creation and triggers.
- If a pattern is created but you don't hear anything, check the console for scheduler or audio-context related errors.

Notes and next steps
--------------------
- The Strudel integration in `StrudelEditor.tsx` evaluates code at runtime and attempts to play patterns using WebAudio. The implementation uses dynamic imports — this makes editing and iterative testing fast but relies on properly available Strudel package APIs (they vary between versions).
- If you see `sound is not defined` or similar errors, the editor code will need to ensure the correct Strudel functions are available in the evaluation scope; the project contains local type shims in `types/strudel.d.ts` to reduce TypeScript noise.

Want help?
----------
If you want, I can:
- polish the editor UI (syntax highlighting, keybindings)
- wire a proper audio output path using the official Strudel REPL APIs
- add example presets and save/load for users

Open an issue or tell me what you want next and I can implement it.

License
-------
This is a demo project created for development and experimentation.
