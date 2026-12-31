# Ambient music: how to enable it

No audio file is included on purpose. Until a valid file exists, the music control shows as disabled ("Ambient music unavailable") and the site makes no request for it.

1. Get an **original or properly licensed** royalty-free instrumental (soft piano, subtle atmosphere, no vocals, no beat). Check the licence allows use on a public website. Do not use commercial music.
2. Save it as `public/audio/ambient-placeholder.mp3` (or use another name and change `music.src` in `src/data/site.ts`).
3. If the licence requires attribution, set `music.credit` in `src/data/site.ts`.
4. Keep it small (about 2-4 MB). A seamless loop works best because it repeats.
5. Restart `npm run dev`, or rebuild (`npm run build`). The build checks whether the file exists, so on Vercel you must push the file and let it rebuild.

It never autoplays: a visitor has to click the speaker icon, and the choice is remembered.

To remove the control completely: set `music.enabled` to `false` in `src/data/site.ts`.
