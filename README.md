# Kanji Trace

A kanji tracing and quiz app for JLPT N5 and N4, with recorded voice clips. It works offline once you've added it to your iPhone home screen.

## Put it online (about 10–15 minutes)

1. Go to github.com → **New repository**. Name it `kanji`, set it to **Public**, and click **Create repository**.
2. On the new repo page, click **uploading an existing file**. Drag in every file from this folder, then click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, set Branch to **main** and **/ (root)**, then click **Save**.
4. Wait 1–2 minutes. The app will be at `https://YOUR-USERNAME.github.io/kanji/`.

## Put it on your iPhone

1. Open that address in Safari.
2. Scroll to the bottom of the home screen and wait until it says **"Saved for offline use. Recorded voice ready."** This is a one-off download of about 4 MB.
3. Tap **Share → Add to Home Screen**.
4. To check it works offline, turn on Airplane Mode and open it from the home screen.

## Updating later

Upload the changed files to the repo the same way. Always include the new `sw.js`: it carries a version number that tells your phone to fetch the new files. Your progress is kept.

## Credits

- Voice: VOICEVOX:No.7
- Stroke order: KanjiVG (CC BY-SA 3.0)
- Kanji and word data: KANJIDIC and JMdict (EDRDG, CC BY-SA)
- Font: Klee One (SIL Open Font License)
