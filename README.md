# SceneVoice

**From one scene idea to a voiced light-novel script.**

SceneVoice is a creator tool for indie light-novel and visual-novel writers. Define a cast and a scene premise, generate a dialogue-driven script with Grok, hear every line read in a per-character voice, check the dialogue balance, and export the result as Markdown or JSON for production.

**Live demo:** https://jajkasama114.github.io/scenevoice/ — no API key needed, demo mode runs the full workflow.

![Status](https://img.shields.io/badge/status-prototype-orange)
![Grok](https://img.shields.io/badge/built%20for-Grok%20API-black)
![License](https://img.shields.io/badge/license-MIT-blue)

## Why

Light novels live in spoken rhythm: short paragraphs, one speaker per beat, inner monologue as live consciousness rather than authorial summary. Most AI writing tools return prose paragraphs that still need heavy restructuring before they can be voiced or staged. SceneVoice prompts Grok for **structured dialogue lines** from the start, then gives writers immediate feedback:

- **Dialogue ratio** — what share of the scene is actually spoken
- **Average line length** — a quick check on light-novel pacing
- **Speaker count** — whether the cast balance works
- **Voice preview** — pitch, rate, and language per character, played line by line with highlighting

## Features

- Cast editor (up to 5 characters) with personality notes and voice settings
- Scene controls: premise, genre, tone (including tsukkomi-style comedy), output language (English / Japanese / Chinese), line count
- **Grok mode:** bring your own xAI API key; the app calls `https://api.x.ai/v1/chat/completions` directly from the browser and parses strict JSON lines. The key is kept in memory only and never stored.
- **Demo mode:** no key needed — a local generator runs the full workflow so anyone can evaluate the tool
- Text-to-speech playback with per-character pitch/rate/language
- Export to Markdown (for writing tools) or JSON (for game engines / voice pipelines)

## Run it

No build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

To generate with Grok, paste an xAI API key into the studio panel. The model field defaults to `grok-4.7` and can be changed to any model your key can access.

## Roadmap

- [ ] Grok Voice integration for real character voices instead of browser TTS
- [ ] Scene keyframe generation with Grok image models
- [ ] Chapter continuity: carry cast state and callbacks across scenes with long context
- [ ] Voice-direction tags per line (whisper, shout, trembling) exported to TTS pipelines
- [ ] Shareable scene links and a public gallery of sample scenes

## Built for Grok for Builders

SceneVoice is being developed as part of an application to [Grok for Builders](https://grok.com/builders). Ultra access would be used to test Grok Voice casting, image keyframes, and long-context chapter continuity, and to report structured feedback on dialogue generation quality in English, Japanese, and Chinese.

## License

MIT — see [LICENSE](LICENSE).
