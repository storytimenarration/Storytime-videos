#!/usr/bin/env bash
# Build one finished video: ./build.sh <story> <output.mp4>
# Needs: stories.json entry, scenes_<story>.js, <story>/music.json (written after tts).
set -e
n=$1; out=$2
node render.js $n > $n/render.log 2>&1
python3 music2.py $n
ffmpeg -v error -y -i $n/narration.wav -i $n/music.wav -filter_complex "[1:a]aresample=48000,loudnorm=I=-25:TP=-3,aformat=channel_layouts=stereo[m];[0:a]aformat=channel_layouts=stereo,asplit=2[v][sc];[m][sc]sidechaincompress=threshold=0.03:ratio=4:attack=60:release=500:makeup=1[md];[v][md]amix=inputs=2:normalize=0,alimiter=limit=0.89[out]" -map "[out]" -ar 48000 $n/mix.wav
ffmpeg -v error -y -i $n/video.mp4 -i $n/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$out"
echo "built $out"
