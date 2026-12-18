# Storytime videos

Short animated mystery stories, narrated by Brian, posted daily to YouTube Shorts and TikTok through Metricool.

- `videos/`: finished vertical videos (1080×1920), numbered in posting order
- `thumbnails/`: matching vertical cover images
- `captions/`: post titles, captions and hashtags
- `code/`: the scripts that make the videos (cartoon scenes, captions, narration timing, music, thumbnails)

## How a video is made (`code/`)

1. Add a story to `stories.json` (scene id + one sentence each).
2. `python3 tts.py <story>`: narration with word timings (needs `edge-tts`).
3. Write `scenes_<story>.js`: one drawing function per scene id.
4. `node render.js <story>`: renders the frames to video (needs Playwright + ffmpeg).
5. `python3 music2.py <story>`: original background score (needs numpy + scipy).
6. Mix narration over music with ffmpeg and combine with the video.
