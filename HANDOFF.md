# Charlie's Wellness: handoff brief for review

This is a single-user fitness and habits app that Charlie uses every day on his iPhone, added to the home screen as a web app. This brief explains what the app does, how the code is laid out, what must not change, and where it has known gaps, so another reviewer or LLM can review it and propose updates.

- **Live app:** https://charliepike1.github.io/charlie-wellness/
- **Code:** https://github.com/CharliePike1/charlie-wellness (public; `main` is the source, the `gh-pages` branch is the built site)
- **State as of:** December 2026, commit `afbf221`

## Update, December 23 2026 (read this first; it supersedes parts below)

- **Today is now one editable list.** It starts from the schedule; any swap, add, remove or reorder (arrows or drag) saves it for the day (`plan`, `planDone`). "Change workout" holds the routines, the body-part builder and the schedule presets. A Home / Gym toggle picks the exercise variant.
- **My week** (`cw-week`): a strip on Today shows each weekday; any day can be reassigned or run today. Defaults are the original schedule.
- **Routines** are data in `routines.js`: Full Body A/B/C (rotating "best for today"), V-Taper, Heavy Strength, Arms First, 20-Min Circuit, Bone Strength, Tendon Care, Yoga Flow and the flex sets. Saved routines live in `cw-my-routines`.
- **Demos:** 35 exercises now have real videos (`exercise-videos.js`, `public/vid/`, wger.de, CC BY-SA 4.0, see `CREDITS.md`); the rest use photos or drawn figures. Each exercise also links to a YouTube search.
- **Set logging** (`cw-log`: date, weight, reps) feeds "last time" hints, records and backups. Guided mode counts sets and runs a rest timer.
- **Progress** shows hard sets per muscle for the week against a target of 10.
- Known gap 7 and the Wednesday yoga gap below are now addressed. The HIIT fullscreen timer bug is still open.

## What the app does

There are five tabs along the bottom.

| Tab | What's on it |
|---|---|
| **Today** | The day's lift: 5 to 8 exercise cards. Tap a card to swap it, either for another option in the same category or for anything in the library. Below the cards: add-ons (anything added to today), a rail of 4 suggested "extras" for the day, a guided workout mode, shoulder rehab, and on flex days the flex sets. A session picker sits at the top. |
| **HIIT** | Three one-minute "snack" timers per day, each with 3 moves, plus a High / Low / Mixed impact picker. Each snack has a countdown ring, audio ticks, vibration, a screen wake lock, and a fullscreen mode. Any move can be swapped. |
| **Library** | All 169 built-in exercises plus Charlie's own. Search, body-part filter chips, and 21 "collections" (the original pools). Tap an exercise to see its demo, add it to today, hear its cues read aloud, log a best weight, or replace the demo with a clip he filmed. There is also a **+ New exercise** form. |
| **Progress** | A 12-week activity chart, this week's stats, personal records (best weight per exercise), and a backup/restore of his own exercises and clips to a JSON file. |
| **Habits** | A daily quote, a daily habit log (sauna, yoga, HIIT x3, greens, protein), and a supplement checklist. |

### The day's plan
- **Schedule:** `getDayPlan()` gives Mon/Thu = Legs/Back (`B`), Tue/Fri = Arms/Chest (`A`), Wed = Yoga + core (flex), Sat/Sun = choose-your-day flex.
- **Session picker:** AUTO, ARMS/CHEST, LEGS/BACK, or FLEX, to override the schedule for today.
- **Build your own day:** tap any mix of Chest / Back / Shoulders / Arms / Legs / Core.
  - Each body part maps to lift categories (`LIFT_GROUPS`).
  - Slots are spread across the parts: 5 for one part, 3 each for two parts, 2 each for three or four, 1 each for five or six.
  - No exercise repeats within a day (`customLift()`).
- **Daily picks** come from a date-seeded RNG (`getDaySeed`, `seededShuffle`), so they stay the same all day.
- **Midnight reset:** everything on Today resets at midnight.

### Exercise demos
- **Photos:** about 95 exercises use two still photos (start and end position) from free-exercise-db, which is public domain (Unlicense). The photos are stored in `public/ex/<Folder>/0.jpg` and `1.jpg`. The name-to-folder map is `exercise-images.js`.
  - Some mappings are close substitutes rather than exact matches, for example cable photos standing in for band moves.
- **Animated figures:** about 72 exercises with no photo use neon figures drawn in code, in `exercise-figures.js`.
  - Each figure is two poses made from joint angles, animated with SVG SMIL and tinted to the exercise's color.
- **His own clips:** Charlie can attach his own photo or clip to any exercise. These are stored in IndexedDB and override the built-in demo.
- **No demo:** only 2 flex cardio items, "Low-Impact Freestyle" and "Extended HIIT Snack".

## Code layout

| File | Purpose |
|---|---|
| `charlie-wellness.jsx` | **The whole app** (about 2,280 lines): data, components, and the root `App`. This is the only source file. |
| `src/main.jsx` | Entry point. It imports `../charlie-wellness.jsx`. |
| `src/index.css` | A minimal reset. The old Vite template CSS was removed because it caused sideways scrolling. |
| `exercise-images.js` | Maps exercise name to photo folder, plus `exPhotos(name)`. |
| `exercise-figures.js` | The pose data (`FIGS`), name aliases (`ALIAS`), and `figureSVG`, `hasFigure`, `figureCue`. |
| `public/ex/` | 77 photo folders, 2 JPGs each, resized to 520px. |
| `public/manifest.json` | The PWA manifest. `start_url` is `/charlie-wellness/`. |
| `vite.config.js` | `server.host: true`, so a phone on the same network can reach the dev server. |

Inside `charlie-wellness.jsx`, roughly from top to bottom:

- **Exercise data:**
  - `LIFTING_A` and `LIFTING_B`: lift pools with categories such as `chest_press`, `bicep`, `hinge`, `back_pull` and `core_acc`, 5 to 7 options each.
  - `REHAB`, `EXTRAS_POOLS` (8 under-trained areas), `BONUS_POOLS` (5 curated sets), `FLEX_POOLS`, `AEROBIC_POOL` / `LOW_IMPACT_POOL` (the HIIT moves), `SUPPLEMENTS` and `DAILY_ITEMS`.
  - An exercise looks like `{ name, sets, note, muscles?, cat? }`.
- **Helpers:**
  - The seeded RNG and `dealHiit`.
  - The countdown effects: Web Audio ticks, vibration and the wake lock.
  - The demo components `DemoFrames`, `DemoThumb` and `DemoViewer`. The viewer is the exercise sheet.
  - `ActiveMode` (fullscreen HIIT) and `LiftWorkoutMode` (guided lift mode).
- **The redesign section:**
  - `LIBRARY` is built from all the pools, with body-part and equipment tags.
  - It also holds the `COLLECTIONS`, the suggestions, the custom-day builder, IndexedDB media storage, and the UI components (`ExCard`, `PickerSheet`, `LibraryView`, `NewExerciseSheet`, `BackupCard`, `TabBar`, and others).
- **`App`:** all state, the day logic, swaps and add-ons, and the tab views.

Styling is all inline style objects. The palette is near-black with neon colors, and each body part or slot has its own color (`BODY_COLOR`, `SLOT_COLOR`). The fonts are Barlow Condensed, Barlow and DM Mono, loaded from Google Fonts.

## Data storage (on the phone only; no backend)

**Day-keyed `localStorage`** (via `usePersisted`): the key is `cw-YYYY-M-D-<name>`, so it resets naturally each day. Names in use:
- `daily`, `rehab`, `stack`, `lift`, `flex`
- `timers`, `impactMode`, `hiitSwaps`
- `dayOverride`, `buildParts`, `liftSwaps`, `flexSwaps`
- `addons`, `addonChecked`

Lift checks and swaps are keyed per split: `A`, `B`, or `custom:Part+Part`.

**Persistent `localStorage`:**
- `cw-pr`: best weight per exercise, in pounds
- `cw-theme`
- `cw-custom-exercises`: his own exercises
- `cw-demo-overrides`: which exercises use his own clip
- `cw-rpe-<date>`: the effort rating after a session
- `cw-coach-<date>`: dismissal of the Monday brief

**IndexedDB:** database `cw-media`, store `files`, holds the photo and clip blobs for his own exercises and demo overrides.

Older keys from previous versions are still read where it matters. For example, number-based lift swaps are still honored alongside the newer name-based ones.

## Build and deploy

```
npm install
npm run dev                                  # http://localhost:5173
npx vite build --base=/charlie-wellness/     # the base path is required for GitHub Pages
npx gh-pages -d dist -t                      # publishes dist/ to the gh-pages branch
```

Commit source changes to `main` as well. Vercel was used originally, but deployments there were blocked; ignore the leftover `.vercel/` folder.

## Constraints from Charlie (please respect these)

- **Leave HIIT as it is.** Keep the three snacks, the impact picker, the countdown and the fullscreen mode. Small changes to HIIT moves are fine; merging HIIT into the rest of the app is not.
- **He wants it colorful,** not muted. Keep the per-category neon color coding and the glow.
- **He must be able to swap any exercise on the fly,** with the full set of options, not one at a time.
- **No paid services or APIs.** He has a ChatGPT subscription but no API budget.
- **Phone first.** It is used as an iPhone home-screen web app (375px width and up), so it must respect the notch and safe areas and must never scroll sideways.
- **Never wipe his history.** Changes to storage keys need a migration or a fallback.
- **Keep one source file** unless there is a good reason to split it. If you split it, update `src/main.jsx`.

## Known gaps and ideas worth reviewing

1. **The fullscreen HIIT timer is separate from the card timer.** `ActiveMode` runs its own `useTimer`, so going fullscreen starts again at 1:00, and finishing there does not mark the card done. It should share the card's timer state.
2. **The app doesn't work offline.** There is no service worker, and the manifest has an empty `icons` array and no `apple-touch-icon`, so the home-screen icon is just a page snapshot.
3. **Wednesday "Yoga" has no yoga content.** The screen says "Yoga today" and shows only the core set.
4. **The code is one 2,280-line file** full of large inline style objects. It works, but it is hard to change safely. Splitting data from components and adding shared style tokens would help.
5. **No tests, and lint is not run before deploying.** ESLint is configured in `eslint.config.js`.
6. **Old day-keyed `localStorage` entries are never cleaned up,** at roughly 15 small keys per day. This is fine for years, but pruning entries older than 90 days would be tidy. Keep anything the 12-week chart reads.
7. **Personal records are a single best weight per exercise,** with no history of sets, reps or dates.
8. **Some demos only approximate the real movement.** Band moves are shown with cable photos, and the drawn figures are stylized.
9. **Data lives only on the phone.** Backup is a manual JSON export or import, and there is no sync.
10. **"Theme" only switches the background color,** between black and midnight blue.

## Good review questions

- Is the custom-day slot rule (5 / 3 / 2 / 2 / 1 per part) sensible from a training standpoint, and is the category mapping in `LIFT_GROUPS` right?
- Are any of the exercise cues or programming notes wrong or unsafe? Charlie has a past AC-joint shoulder issue, which is why there is a daily shoulder rehab section.
- What is the safest way to add offline support and real icons without breaking how the GitHub Pages subpath works?
- Where should the code be split first to make future changes less risky?

- Real footage for 13 of 18 HIIT moves (plus Banded Bridge and Lateral Lunge) from Pexels: `public/vid/px-*`, mapped in `exercise-videos.js`. Still drawn: Side Skaters, Low-Impact Skater Steps, Butt Kicks, Squat to Calf Raise, Glute Bridge Marches.
