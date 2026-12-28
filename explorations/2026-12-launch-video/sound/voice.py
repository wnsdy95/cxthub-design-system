#!/usr/bin/env python3
"""Speaks the lines of sound/script.json into out/sound/<film>-voice.wav and writes the captions of what is said.

    python3 sound/voice.py <folder with kokoro-v1.0.onnx and voices-v1.0.bin> launch handoff research

The voice is computed by Kokoro (Apache-2.0), not a recording of a person. See README.md."""
import json, re, sys
from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly

HERE = Path(__file__).parent
RATE = 48000
SAY = {'CXTHub': 'C X T hub', 'Git ': 'git '}


def trim(a, floor=0.004):
    on = np.flatnonzero(np.abs(a) > floor)
    a = a[max(0, on[0] - 240):on[-1] + 1200].copy()
    a[-600:] *= np.linspace(1, 0, 600)
    return a


def stamp(s):
    ms = round(s * 1000)
    return f'{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}'


def main(models, films):
    script = json.loads((HERE / 'script.json').read_text())
    kokoro = Kokoro(f'{models}/kokoro-v1.0.onnx', f'{models}/voices-v1.0.bin')
    out = HERE.parent / 'out' / 'sound'
    out.mkdir(parents=True, exist_ok=True)
    late = 0
    for film in films:
        lines, track, captions = script[film], np.zeros(0), []
        for n, (start, end, words) in enumerate(lines):
            spoken = words
            for a, b in SAY.items():
                spoken = spoken.replace(a, b)
            speed = 0.94
            for _ in range(3):  # a line that does not fit is spoken a little faster, up to 1.15
                a, rate = kokoro.create(spoken, voice=script['voice'], speed=speed, lang='en-us')
                a = trim(np.asarray(a, dtype=float))
                if len(a) / rate <= end - start or speed >= 1.15:
                    break
                speed = min(1.15, speed * len(a) / rate / (end - start) * 1.02)
            a = resample_poly(a, RATE, rate)
            a *= 0.1 / np.sqrt(np.mean(a[np.abs(a) > 0.01] ** 2))
            at, length = round(start * RATE), len(a) / RATE
            if len(track) < at + len(a):
                track = np.concatenate([track, np.zeros(at + len(a) - len(track))])
            track[at:at + len(a)] += a
            captions.append(f'{n + 1}\n{stamp(start)} --> {stamp(min([start + length + 0.25] + [following[0] for following in lines[n + 1:n + 2]]))}\n{words}\n')
            over = start + length > end + 0.02
            late += over
            print(f'{film:9}{start:6.2f} {length:5.2f} of {end - start:4.2f} s  x{speed:.2f}{"  TOO LONG" if over else ""}  {words}')
        sf.write(out / f'{film}-voice.wav', track, RATE, subtype='FLOAT')
        (out.parent / f'cxthub-{film}-spoken.srt').write_text('\n'.join(captions))
    sys.exit(1 if late else 0)


main(sys.argv[1], sys.argv[2:])
