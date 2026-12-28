# 🌹 RoseMemoire



### Where words bloom, and memories take root.

🌐 **Live here:** [RoseMemoire](https://rosememorie.vercel.app/)

**RoseMemoire** is an interactive botanical art experience that transforms typed words into a living digital garden. As you type, roses bloom, vines weave around your text, and delicate botanical elements grow across a dark, cinematic canvas.

Combining creative coding, interactive typography, and generative botanical art, RoseMemoire turns a simple typing experience into something personal, expressive, and beautiful.

> *Every word leaves a trace. Every garden tells a story.*

---

## ✨ Features

### 🌱 1. Type to Grow
- Type words and watch a botanical garden grow around your text.
- Experience progressive vine growth and unfolding roses.
- Enjoy organic arrangements shaped by deterministic botanical geometry.
- Use Backspace to remove characters and trigger botanical withering.
- Keep typography at the center of the composition.

### 🌿 2. A Living Garden
- Gentle idle breathing brings stems and leaves to life.
- Subtle cursor interaction makes nearby vines respond to movement.
- Sparse falling petals add a delicate sense of motion.
- A soft atmospheric vignette creates cinematic depth.
- Flower placement protects the readability of important text.

### 🎨 3. Creative Modes
- **Type Mode:** Create a garden by typing.
- **Poster Mode:** Animate a poster in any of seven ratios (1:1, 4:5, 3:4, 2:3, 9:16, 4:3, 16:9) from your words and export it as a video or PNG frames.
- **Freeze:** Hold the exact current frame, export it as artwork, and resume where the animation stopped.
- **Save & Restore:** Keep a garden in browser storage and bring it back later.

### 🖼️ 4. Artwork Export
- Export the live garden as PNG or SVG from the bottom bar.
- Export posters at any of the seven poster sizes as video or PNG frame sequences from Poster mode.
- Every letter keeps its whole garden — no capped subset of decorations — in Type mode and in exports alike.

### ⌨️ 5. Live Typing Replay
- Press **Replay** and watch your words grow again character by character, through the garden's own bloom.
- Press **Ctrl + Enter** (⌘ + Enter on Mac) to start or stop a replay from the keyboard, or **Esc** to stop one mid-bloom.
- Pick **Slow**, **Normal**, or **Fast** pacing; commas and periods pause the way a person would.
- Start typing, or press Backspace or Enter, to stop the replay and keep your full text.
- **Copy link** shares a URL that replays your words when it opens (carrying the active style as `&style=`); **Live HTML** downloads a standalone page that replays itself with the same style and signature settings.
- On an empty garden, **Replay**, **Copy link**, and **Live HTML** fall back to the words from your last **Save**d garden.

### 🎵 6. Ambient Music
- Integrated music player with a 16-track playlist.
- Playback controls and automatic track advancement.
- A listening experience designed to complement the garden's quiet, romantic atmosphere.

Music availability depends on the audio files included in the deployment and the rights to use them.

### 🌹 7. Signature Visual Identity
- Four paired **Style** presets — **Midnight Rose** (default, the original crimson-on-black look), **Monsoon Slate**, **Candlelight Umber**, and **Moonlit Ivory** — each syncing background, vignette, vine ink, bloom tones, bloom-ripple mist, toolbar accents, and serif typography.
- Switching style live re-wraps the poem and refreshes poster, PNG, SVG, share links, and standalone replays with the active palette and font.
- An optional **Signature** colophon (`charan sishta` by default, editable, with today's date) signs the poem beneath its final line; it stays out of the way during replay and fades in once the last character lands.
- **Focus** mode gently dims non-active stanzas in multi-stanza poems while keeping short single-stanza notes at full strength (reduced-motion aware, and never applied to exports).
- A custom floral monogram and a minimalist rose loading screen.

---

## 🛠️ Built With

- **Next.js 16 + React 19** — app shell, routing, and `?text=` replay links.
- **HTML5 Canvas** — botanical rendering and interactive visuals.
- **CSS** — layout, styling, and responsive presentation.
- **JavaScript** — typing interactions, growth logic, animation, and application behavior.
- **SVG** — scalable vector artwork where used.
- **Browser APIs** — local storage, audio, and image export where supported.

The botanical engine uses deterministic geometry and a shared animation loop to support consistent visual results and smooth movement.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20 or newer.
- pnpm (the exact version is pinned in `package.json`).

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/charan-1i2c/rosememorie.git
```

**2. Navigate to the project directory**

```bash
cd rosememorie
```

**3. Install dependencies and start the dev server**

```bash
pnpm install
pnpm dev
```

Then open `http://localhost:3000`.

Other scripts:

```bash
pnpm typecheck   # TypeScript, no emit
pnpm build       # production build
pnpm start       # serve the production build
```

---

## 🎮 How to Use

1. Open RoseMemoire in your browser.
2. Select **Type** mode.
3. Start typing to grow your garden.
4. Use Backspace to remove characters and observe the withering effect.
5. Pause typing to see the subtle idle animation.
6. Move your cursor near the botanical elements to explore their response.
7. Open **Style** to try the four paired presets, **Focus** to dim non-active stanzas, and **Signature** to edit the author colophon and date.
8. Press **Replay** (or **Ctrl/⌘ + Enter**) to watch your words bloom again; choose **Slow**, **Normal**, or **Fast**, and type or press **Esc** at any moment to take over.
9. Use **Copy link** for a URL that replays your text, or **Live HTML** for a standalone copy that replays itself when opened.
10. Open **Poster** mode to animate and export a square poster.
11. Use **Freeze**, **Save**, and **Restore** to hold a frame or keep a garden for later.
12. Enjoy the ambient music while creating your garden.

---

## 🌸 Design Philosophy

RoseMemoire explores the relationship between **words, nature, and memory**.

A typed character becomes more than a letter. It becomes part of a visual ecosystem where stems grow, roses unfold, and vines weave around typography.

The experience is intentionally dark, romantic, and minimal. Rather than overwhelming the user with effects, RoseMemoire uses restrained motion and delicate botanical details to create a sense of life.

Its central idea is simple:

**Words can disappear from a screen, but the feelings behind them can remain.**

---

## 🧠 How It Works

RoseMemoire combines text layout with procedural botanical artwork.

- **Text rendering:** Characters are arranged using the existing typography and layout logic.
- **Deterministic growth:** Seeds and botanical parameters help generate repeatable arrangements.
- **Animation:** A shared animation loop updates growth, blooming, withering, and ambient movement.
- **Interaction:** Typing, deletion, and pointer movement influence the garden.
- **Chunked rendering:** Long poems split their document into stanza-aligned tiles in world space. Settled gardens are baked into those tiles once they stop growing, so scrolling and typing stay smooth; only what is still moving (unfolding letters, the line being written, petals, mist pulses and the replay caret) is drawn live each frame. Tiles are cached with a bounded memory budget, evicted cleanly when scrolled away, and re-baked when text, focus, style or fonts change. Exports always render the complete garden directly, never from the cache.
- **Persistence:** Browser-local storage can preserve saved garden state when Garden Memory is enabled.
- **Export:** Available canvas and vector export features allow users to preserve their creations.

Implementation details may evolve as the project develops.

---

## 🔒 Privacy

- No user account is required for the local garden experience.
- Saved garden data, when enabled, can be stored in the browser.
- Browser-local data may be lost if site data is cleared or the storage environment changes.
- Music playback depends on the locally available audio assets.
- This README does not claim that the application has been independently audited for privacy or security.

---

## 📁 Project Structure

The garden engine lives in `public/type-garden.html`; the Next.js page embeds it and forwards `?text=` and `?style=`.

```text
rosememorie/
├── app/
│   ├── page.tsx               # server page: reads ?text= and ?style= and renders the shell
│   ├── layout.tsx
│   └── globals.css
├── components/
│   └── garden-shell.tsx       # client shell: iframe + rose loading screen
├── public/
│   ├── type-garden.html       # canvas engine, poster mode, replay, exports
│   ├── audio/                 # background music tracks
│   └── rose-loading.png
├── next.config.mjs
├── package.json
└── README.md
```

---

## 🌐 Deployment

RoseMemoire can be deployed to a static hosting platform or through the project's existing deployment configuration.

For a Vercel deployment:

1. Connect the GitHub repository to Vercel.
2. Configure the appropriate framework preset and build settings.
3. Confirm that the entry point and public assets are served correctly.
4. Deploy the project.
5. Test typing, animations, audio, exports, and saved-state restoration on the deployed website.

Ensure that all required assets are included in the deployment.

---

## 🗺️ Roadmap

Potential future improvements include:

- More botanical varieties and flower styles.
- Additional artistic palettes.
- Refined poster composition and export options.
- Improved garden preservation and restoration.
- More ambient soundscapes.
- Accessibility and performance refinements.
- Further visual polish for mobile devices.

The roadmap may change as RoseMemoire evolves.

---

## 📜 License

RoseMemoire is currently published without an open-source license.

All rights are reserved by the respective copyright holders. No permission is granted to copy, modify, distribute, or reuse this project's code or artwork beyond what applicable law permits.

A license may be added in the future if the project is intentionally released under specific terms.

Third-party assets, including music, images, fonts, and libraries, remain subject to their respective licenses and permissions.

---

## 🌹 The Story Behind RoseMemoire

RoseMemoire is an experiment in turning a familiar interaction—typing—into a living visual experience.

It brings together code and art, structure and spontaneity, fleeting words and lasting memories.

Every garden begins with a single character.

**RoseMemoire — Where words bloom, and memories take root.**

*Made with code, patience, and a little imagination.* 🖋️
