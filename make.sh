#!/bin/bash
# usage: ./make.sh content/<name>.json [youtube]   "youtube" makes out/<name>-yt.mp4 with the Subscribe ending. Installs the voice if missing, then writes out/<name>.mp4
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p voice build out
[ -x voice/venv/bin/python ] || python3 -m venv voice/venv
voice/venv/bin/python -c 'import kokoro_onnx,soundfile' 2>/dev/null || voice/venv/bin/pip install -q kokoro-onnx soundfile
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
get(){ [ -s "$2" ] || { curl -fsSL --retry 3 -o "$2.tmp" "$B/$1"; mv "$2.tmp" "$2"; }; }
get kokoro-v1.0.onnx voice/kokoro.onnx & a=$!; get voices-v1.0.bin voice/voices.bin & b=$!; wait $a; wait $b
if [ "${2:-}" = youtube ]; then y="build/$(basename "$1" .json)-yt.json"; python3 -c 'import json,sys;d=json.load(open(sys.argv[1]));d["platform"]="youtube";json.dump(d,open(sys.argv[2],"w"))' "$1" "$y"; set -- "$y"; fi
voice/venv/bin/python voice.py "$1"
node render.js "$1"
n=$(basename "$1" .json); d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$n.mp4")
ffmpeg -nostdin -y -loglevel error -i "out/$n.mp4" -vf "fps=10/$d,scale=300:-1,tile=5x2" -frames:v 1 "build/$n.check.png"
echo "duration ${d}s, check frames: build/$n.check.png"
