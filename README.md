# Shorts maker
Makes narrated 1080x1920 shorts from small JSON scripts in `content/`.

1. Voice setup: `python3 -m venv voice/venv && voice/venv/bin/pip install kokoro-onnx soundfile`, then download `kokoro-v1.0.onnx` (as `voice/kokoro.onnx`) and `voices-v1.0.bin` (as `voice/voices.bin`) from the kokoro-onnx `model-files-v1.0` GitHub release.
2. `voice/venv/bin/python voice.py content/<name>.json`
3. `node render.js content/<name>.json` writes `out/<name>.mp4` (needs Playwright and ffmpeg)

`bg.js` holds the animated scenes: gaming, music, sports, anime.
