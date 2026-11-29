#!/usr/bin/env bash
# The homepage's hotel reel (28 Nov 2026): the hotel film played as an ordinary video (no longer scrubbed by scroll),
# with a livelier, more natural grade than the scroll version: a little more contrast, colour and warmth in the
# highlights, cooler shadows and a light sharpen. The fine grain that makes it read as filmed is drawn by the page over
# the video (grain in the file would triple its size). Run from the repo root.
# In:  assets/video/master-16x9-4k.mp4 (the graded 4K master) and assets/video/master-9x16.mp4 (the upright cut)
# Out: public/media/reel/reel-desk.mp4 (1600 x 900), reel-phone.mp4 (720 x 1280), and a poster of each (first frame)
set -e
FF=node_modules/ffmpeg-static/ffmpeg
OUT=public/media/reel
mkdir -p $OUT
GRADE="hqdn3d=2:2:8:8,eq=contrast=1.07:gamma=0.97:saturation=1.12,vibrance=intensity=0.28,colorbalance=bs=0.035:bm=0.01:rh=0.03:gh=0.01,unsharp=5:5:0.3"
$FF -v error -y -i assets/video/master-16x9-4k.mp4 -vf "scale=1600:900:flags=lanczos,$GRADE" -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -an -movflags +faststart $OUT/reel-desk.mp4
$FF -v error -y -i assets/video/master-9x16.mp4 -vf "scale=720:1280:flags=lanczos,$GRADE" -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -an -movflags +faststart $OUT/reel-phone.mp4
$FF -v error -y -i $OUT/reel-desk.mp4 -frames:v 1 -q:v 3 $OUT/reel-desk.jpg
$FF -v error -y -i $OUT/reel-phone.mp4 -frames:v 1 -q:v 3 $OUT/reel-phone.jpg
ls -la $OUT
