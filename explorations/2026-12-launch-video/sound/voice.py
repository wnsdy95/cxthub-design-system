#!/usr/bin/env python3
"""Speaks the lines of sound/script.json into out/sound/<film>-voice.wav and writes the captions of what is said.

    python3 sound/voice.py <folder with kokoro-v1.0.onnx and voices-v1.0.bin> launch handoff research

The voice is computed by Kokoro (Apache-2.0), not a recording of a person. See README.md."""
import json, sys
from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import butter, resample_poly, sosfilt

HERE = Path(__file__).parent
RATE = 48000
SAY = {'CXTHub': 'C X T hub', 'Git ': 'git '}


def trim(a, floor=0.004):
    on = np.flatnonzero(np.abs(a) > floor)
    a = a[max(0, on[0] - 240):on[-1] + 1200].copy()
    a[-600:] *= np.linspace(1, 0, 600)
    return a


def beat(a):
    """When the first syllable is heard, in seconds: the vowel, not the breath or the s before it."""
    low = np.abs(sosfilt(butter(2, [150, 1500], 'bandpass', fs=RATE, output='sos'), a[:RATE // 2])); level = np.convolve(low, np.ones(480) / 480, 'same')
    return np.argmax(level > 0.45 * level.max()) / RATE


def on_beat(a, start, end, before, beats):
    """The start of a line, so that its first syllable falls on a beat or halfway between two. The nearest one that fits is taken."""
    half = np.interp(np.arange(0, len(beats) - 0.5, 0.5), np.arange(len(beats)), beats); lead, long = beat(a), len(a) / RATE
    fits = [t - lead for t in half if before <= t - lead and t - lead + long <= end + 0.02 and abs(t - lead - start) < 0.36]
    return min(fits, key=lambda t: abs(t - start)) if fits else max(start, before)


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
        lines, track, captions, before, begins = script[film], np.zeros(0), [], 0, []
        beats = json.loads((out / f'{film}-beats.json').read_text())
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
            planned, start = start, on_beat(a, start, end, before, beats)
            at, length = round(start * RATE), len(a) / RATE; before = start + length + 0.06; begins.append((start, length))
            if len(track) < at + len(a):
                track = np.concatenate([track, np.zeros(at + len(a) - len(track))])
            track[at:at + len(a)] += a
            over = start + length > end + 0.02
            late += over
            print(f'{film:9}{start:6.2f} ({start - planned:+.2f}) {length:5.2f} of {end - start:4.2f} s  x{speed:.2f}{"  TOO LONG" if over else ""}  {words}')
        for n, (start, length) in enumerate(begins):
            captions.append(f'{n + 1}\n{stamp(start)} --> {stamp(min([start + length + 0.25] + [s for s, _ in begins[n + 1:n + 2]]))}\n{lines[n][2]}\n')
        sf.write(out / f'{film}-voice.wav', track, RATE, subtype='FLOAT')
        (out.parent / f'cxthub-{film}-spoken.srt').write_text('\n'.join(captions))
    sys.exit(1 if late else 0)


main(sys.argv[1], sys.argv[2:])
