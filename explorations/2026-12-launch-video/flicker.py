#!/usr/bin/env python3
"""Counts flashes in a rendered film. A flash is a pair of opposite changes in relative luminance of 10% or more where
the darker state is below 0.80 (WCAG 2.3.1). Fails when more than a quarter of any screen third flashes over three times
in one second.   python3 flicker.py out/cxthub-launch-rough.mp4 [frames per second]"""
import subprocess, sys
import numpy as np
W, H, FPS = 96, 54, int(sys.argv[2]) if len(sys.argv) > 2 else 30
raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', sys.argv[1], '-vf', f'scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
v = np.frombuffer(raw, np.uint8).reshape(-1, H, W) / 255.0
lum = np.where(v <= 0.04045, v / 12.92, ((v + 0.055) / 1.055) ** 2.4)
turn = np.zeros(lum.shape, bool)          # a completed swing of 10% at this frame
ref, way = lum[0].copy(), np.zeros((H, W), int)
for n in range(1, len(lum)):
    d = lum[n] - ref
    swing = (np.abs(d) >= 0.1) & (np.minimum(lum[n], ref) < 0.8) & (np.sign(d) != way)
    turn[n] = swing
    way = np.where(swing, np.sign(d), way).astype(int)
    ref = np.where(swing | (way * d > 0), lum[n], ref)
worst, bad = (0, 0), set()
for n in range(0, len(lum) - FPS, FPS // 6):
    flashes = turn[n:n + FPS].sum(0) / 2
    over = flashes > 3
    for y in range(0, H - H // 3 + 1, H // 6):
        for x in range(0, W - W // 3 + 1, W // 6):
            area = over[y:y + H // 3, x:x + W // 3].mean()
            worst = max(worst, (area, n / FPS))
            if area > 0.25: bad.add(round(n / FPS, 1))
print(f'worst area over 3 flashes a second: {worst[0]:.1%} of a screen third, at {worst[1]:.1f} s (limit 25%)')
if bad: print('over the limit at', *sorted(bad))
sys.exit(1 if worst[0] > 0.25 else 0)
