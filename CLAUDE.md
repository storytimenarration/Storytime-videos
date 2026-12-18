# Storytime videos: how to make and post the daily video

The owner wants one video posted every day, fully automatically, with no review step. Follow this file exactly.

## Format (owner's rules)
- Vertical 1080×1920, 30 fps, about 38–45 s. Flat 2D cartoon: round white heads with black outlines, dot eyes, hats, small colored jackets, stick limbs. Burned-in captions, 1–2 words at a time, Montserrat ExtraBold, white with black outline, at y≈1150 (keep faces out of that band).
- Narration voice: Brian (`en-US-BrianNeural`, rate about +4% to +6%) for everything. Never ask which voice.
- Engaging start is required (owner's rule): the first line must be catchy and intriguing on its own, a strange fact stated plainly (model: "This elevator has a button for a floor that doesn't exist."), shown with a striking first image. Write 3 candidate first lines and pick the strongest before generating narration.
- Eye-catching thumbnail is required: 2–4 big words that tease the mystery (model: "NEVER PRESS **FLOOR 4**"), one yellow word, the single most intriguing image from the story, high contrast, PART badge. Check it at small size before posting.
- Hook in the first 1–2 seconds: open on the strangest line and image. Never open with "Last time…". Every video must make sense to a first-time viewer.
- Story shape: strange place + quirky character with a long ritual → people mock them → they never miss → "Until…" with an exact time → impossible event → cliffhanger → "Follow for part N."
- Original background music under the voice (`music2.py`), ducked when Brian speaks.
- Stories, characters and art must be original, never a recreation of an existing show, game or film.

## What to make each day
Read `series.json`. Alternate: if the last posted video was a new Part 1, continue an open series (the one whose last part is oldest); otherwise start a brand-new story (Part 1). Keep at most 4 series open; if 4 are open, continue one instead of starting a new one. When a series reaches Part 3 or 4, it may end on a satisfying resolution (status "done").

## Pipeline (run from `code/`, after `../setup.sh`)
1. Add the story to `stories.json`: `{"voice":"en-US-BrianNeural","rate":"+5%","sentences":[[scene_id, sentence], ...]}`. Keep about 14–18 sentences.
2. `python3 tts.py <story>`: writes `<story>/narration.wav` and `<story>/timeline.json` (word timings). Aim for 38–45 s.
3. Write `scenes_<story>.js`. Reuse helpers in `engine.js` / `helpers2.js` (person, mailbox, boat, sea, tower, ship, dunes, windowFrame, paw, yeti, rain, lightning, clockCard, letterShow, …). For a continuing series, `render.js` also loads `scenes_<base>.js` when the story id ends in a digit; follow `scenes_mailbox2.js` (it starts with `const P1 = Object.assign({}, SCENES);` and then `Object.assign(SCENES, {...})`).
4. Check stills before rendering: `node render.js <story> --stills t1,t2,...` then look at `<story>/stills/*.jpg` (tile them with ffmpeg). Fix faces under captions, clipped props, empty frames.
5. Write `<story>/music.json`: `{"tension": <start of the "Until…" sentence - 0.2>, "hit": <time of the reveal word>, "hits2": [optional], "resolve": <start of the follow sentence - 0.1>, "seed": <int>}` using times from `timeline.json`.
6. `./build.sh <story> ../videos/NN_<name>.mp4`: renders, makes music, mixes, writes the final mp4. Sample a few frames of the result to check it.
7. Thumbnail (vertical 1080×1920, big title with one yellow word, "PART N" badge): adapt `thumb2v.js` and save to `../thumbnails/NN_<name>.png`.
8. Update `series.json`, then commit and push to `main` (`git push -u origin main`).
9. Schedule with the Metricool connector (`createScheduledPost`, blogId `9021071`, timezone America/Los_Angeles) for 16:00 on the first day after the last scheduled post (check `getScheduledPosts`). Providers youtube + tiktok. media = `https://raw.githubusercontent.com/storytimenarration/storytime-videos/main/videos/NN_<name>.mp4` (check it returns HTTP 200 first). youtubeData: title, type "short", privacy "public", category "FILM_ANIMATION", madeForKids false, isAiGeneratedContent false, tags. tiktokData: title, privacyOption "PUBLIC_TO_EVERYONE", isAigc true. Text: 1–2 teaser sentences that don't spoil the twist, a question or "Follow for Part N", then hashtags (#storytime #animation #mystery #shortstory … #fyp). Do not send videoThumbnailUrl.
10. Add the new file and date to `posted` in `series.json`, commit and push.

If anything fails (render error, Metricool error, push rejected), do not post a broken video. Leave the queue as it is and report what failed.
