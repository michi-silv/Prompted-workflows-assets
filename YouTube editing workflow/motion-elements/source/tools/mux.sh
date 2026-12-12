#!/usr/bin/env bash
# Encode frames + audio into an MP4.  Usage: mux.sh <frames_dir> <audio.wav> <out.mp4> [crf=16] [seconds_limit]
set -e
HERE="$(cd "$(dirname "$0")/.." && pwd)"
FF="$HERE/node_modules/ffmpeg-static/ffmpeg"; [ -x "$FF" ] || FF=ffmpeg
LIM=(); [ -n "$5" ] && LIM=(-t "$5")
"$FF" -y -loglevel error -framerate 30 -i "$1/f_%04d.jpg" -i "$2" -c:v libx264 -pix_fmt yuv420p -crf "${4:-16}" -preset slow -c:a aac -b:a 256k -shortest "${LIM[@]}" -movflags +faststart "$3"
echo "wrote $3"
