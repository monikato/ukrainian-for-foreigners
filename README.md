# Ї: Ukrainian for foreigners

Static site built with [Astro](https://astro.build). Interface in English, Spanish and Chinese
(`/en/`, `/es/`, `/zh/`); Ukrainian content, audio and video are shared by all three.

## Run it

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static site in dist/
npm run check:text   # text rules: en dash, stress marks, apostrophe ʼ
```

## Publish

Any static host works. Netlify or Vercel: connect the GitHub repository, build command
`npm run build`, output folder `dist`. Then set the real domain in `astro.config.mjs` (`site`),
which is used for canonical and hreflang links.

## What is where

| Path | What |
|---|---|
| `src/pages/[lang]/index.astro` | Home page |
| `src/pages/[lang]/a0/alphabet/index.astro` | Lesson A0.1 «Украї́нський алфа́віт» (4 tabs) |
| `src/data/home.ts` | Home page copy, EN/ES/ZH |
| `src/data/a0-alphabet.ts` | Lesson content, exercises, translations, audio list |
| `src/data/alphabet-gen.ts` | 33 letter cards and words by letter |
| `src/scripts/lesson.ts` | Tabs, recording, exercises |
| `src/pages/[lang]/vocabulary/` | Vocabulary: index and lessons `/{lang}/vocabulary/{level}/{slug}/` (3 tabs) |
| `src/data/vocab.ts` | Vocabulary lessons A1 «Дім», A2 «Як ча́сто?», B1 «Емоції»: words, rules, exercises, translations |
| `src/data/vocab-ui.ts` | Interface text of the vocabulary lessons |
| `src/lib/vocab-art.ts` | Illustrations: room and activity symbols, faces, house, floor plan |
| `src/scripts/vocab.ts` | Vocabulary exercises: memory, letters, sorting, plan, order, gap-fill, quiz, writing… |
| `src/components/Ornament.astro` | Our own cross-stitch band |
| `src/styles/` | Brand colours, section colours, self-hosted fonts |

Fonts are self-hosted (no requests to Google). Body text uses Noto Sans because it places the stress
mark (U+0301) correctly on Cyrillic letters; Inter does not.

## Audio and video

Put files in `public/audio/a0-1/` named `<block><nn>.mp3`, e.g. `B15.mp3` = ка́ва. The blocks and their
order are the recording list in the lesson doc (A letter names, B key words, C syllables, D chains,
E words, F hard/soft, G apostrophe, H signs); the same list is `RECORDING_LIST` in
`src/data/a0-alphabet.ts`. A file that is present is picked up at the next build; until then the page
shows the word as text with a note. The main video goes to `public/video/a0-1-alphabet.mp4`.

The learner's own recording stays in the browser and is never uploaded.

### Vocabulary lessons

Audio folders: `public/audio/vocab-a1-house/`, `public/audio/vocab-a2-frequency/`, `public/audio/vocab-b1-emotions/`.
Record one file per block with 2-second pauses (`vocab-a1-house_W.wav`, `…_X.wav` …); fragments are named
`W01.mp3`, `X01.mp3` … in the order of `recordingList()` in `src/data/vocab.ts`. Blocks: W words · X also useful ·
F things at home · S example sentences · P phrases · V verb examples · Q quiz sentences · T text.
Until a file exists, the page shows “Audio is being recorded”.

## Not built yet

Placement test, other lessons, worksheet sales and PRO (payments), newsletter, search,
ads (slots are planned, off for now), cookie banner (only needed once ads or analytics are added).
