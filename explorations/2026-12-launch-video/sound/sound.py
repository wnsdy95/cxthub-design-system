#!/usr/bin/env python3
"""Mixes a film's music, sound effects and voice, and puts them under the picture.

    python3 sound/sound.py launch handoff research

Reads out/sound/<film>-voice.wav (from voice.py), out/sound/<film>-track.wav (from fit.py) and out/cxthub-<film>-master.mp4,
writes out/cxthub-<film>-sound.mp4."""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter, fftconvolve, istft, sosfilt, sosfiltfilt, stft

HERE = Path(__file__).parent
OUT, RATE = HERE.parent / 'out', 48000
db = lambda d: 10 ** (d / 20)
clock = lambda s: np.arange(int(s * RATE)) / RATE
cut = lambda a, lo=None, hi=None: sosfilt(butter(2, [lo, hi] if lo and hi else (lo or hi), 'bandpass' if lo and hi else 'highpass' if lo else 'lowpass', fs=RATE, output='sos'), a, axis=-1)


def pan(a, where):
    x = (where + 1) * np.pi / 4
    return np.stack([a * np.cos(x), a * np.sin(x)]) * np.sqrt(2)


def shaped(a, gain):
    """Noise through a filter that moves: `gain(f, t)` is the filter, with t from 0 to 1."""
    f, t, z = stft(a, RATE, nperseg=1024)
    return istft(z * gain(f[:, None] + 1, t[None, :] / t[-1]), RATE, nperseg=1024)[1][:len(a)]


# ---------------------------------------------------------------- the sound effects, all computed here
def effect(kind, more, rng, key=0):
    if kind == 'keys':
        return typing(more, rng)
    if kind == 'whoosh':  # air: a band of noise that goes up and comes down again
        n = rng.normal(size=int(more * RATE)); w = shaped(n, lambda f, t: np.exp(-(np.log2(f / (260 + 1500 * np.sin(np.pi * t) ** 1.5)) / 0.8) ** 2))
        return 0.32 * w * np.sin(np.pi * np.linspace(0, 1, len(w))) ** 2
    if kind == 'pop':
        t = clock(0.16); f = 440 * 2 ** ((more - 69) / 12)
        return 0.32 * np.sin(2 * np.pi * (f * t - f * 0.35 * 0.012 * np.exp(-t / 0.012))) * np.exp(-t / 0.035) * np.minimum(1, t / 0.002)
    if kind == 'tick':
        t = clock(0.06)
        return 0.22 * (np.sin(2 * np.pi * 1850 * t) + 0.6 * np.sin(2 * np.pi * 2930 * t)) * np.exp(-t / 0.007) + 0.05 * rng.normal(size=len(t)) * np.exp(-t / 0.002)
    if kind == 'stamp':  # a commit: something is put down and stays
        t = clock(0.35)
        return 0.6 * np.sin(2 * np.pi * (82 * t - 1.1 * np.exp(-t / 0.02))) * np.exp(-t / 0.07) + 0.3 * cut(rng.normal(size=len(t)), 700, 2600) * np.exp(-t / 0.006)
    if kind == 'wrong':
        t = clock(0.5); one = lambda f, at: np.where(t >= at, np.sin(2 * np.pi * f * (t - at)) + 0.35 * np.sin(4 * np.pi * f * (t - at)), 0) * np.exp(-np.maximum(0, t - at) / 0.075)
        return 0.34 * (one(196, 0) + one(185, 0.11))
    if kind in ('chime', 'bells', 'plink'):
        scale = [64, 67, 69, 71, 74, 76, 79, 81, 83, 86, 88, 91, 93, 95]
        if kind == 'bells':  # as many notes as the new square has dots along one side: 1, 3, 5, 7
            notes = [(i * 0.07, 64 + n) for i, n in enumerate([0, 7, 10, 15, 19, 22, 27][:2 * int(more) + 1])]
        else:
            notes = [(0, 79), (0.09, 86)] if kind == 'chime' else [(0, scale[int(more) % len(scale)])]
        t = clock(1.6 + notes[-1][0]); a = np.zeros(len(t))
        for at, n in notes:
            f, x = 440 * 2 ** ((n + key - 69) / 12), np.maximum(0, t - at)
            a += (t >= at) * (np.sin(2 * np.pi * f * x) * np.exp(-x / 0.38) + 0.28 * np.sin(2 * np.pi * 2.76 * f * x) * np.exp(-x / 0.09) + 0.10 * np.sin(2 * np.pi * 5.4 * f * x) * np.exp(-x / 0.03)) * np.minimum(1, x / 0.001 + 0.02)
        return 0.16 * a
    if kind == 'slice':
        t = clock(0.22)
        return 0.45 * cut(rng.normal(size=len(t)), 2500, 9000) * np.exp(-t / 0.03)
    if kind == 'boom':
        t = clock(2.2)
        return 0.8 * np.sin(2 * np.pi * (44 * t - 1.6 * np.exp(-t / 0.05))) * np.exp(-t / 0.55) * np.minimum(1, t / 0.004)
    raise ValueError(kind)


TYPED = []


def typing(seconds, rng, far=0.0):
    """Someone typing for so long: a passage of a recording (see README.md), its hard clicks softened so that it stays in the
    background. `far` from 0 to 1 is how far away the desk stands."""
    if not TYPED:
        for name in ('typing-1.wav', 'typing-2.wav'):
            a, rate = sf.read(OUT / 'sound' / name); assert rate == RATE
            a = cut(a.mean(1), 120, 7000); level = follow(a, 0.0005, 0.03); a = a * np.minimum(1, (np.maximum(level, 1e-5) / 0.05) ** -0.65)
            starts = [n for n in range(RATE // 20, len(a) - RATE // 4, 240) if np.abs(a[n:n + 240]).max() > 4 * np.abs(a[n - 480:n]).max() and np.abs(a[n:n + 240]).max() > 0.03]
            TYPED.append((a / np.sqrt(np.mean(a ** 2)), starts))
    out, at, total = np.zeros(int(seconds * RATE) + RATE // 10), 0, int(seconds * RATE)
    while at < total:
        a, starts = TYPED[rng.integers(2)]; n = starts[rng.integers(max(1, len(starts) // 2))] - 96; piece = a[n:n + total - at + RATE // 12].copy()
        piece[-RATE // 25:] *= np.linspace(1, 0, RATE // 25); piece[:96] *= np.linspace(0, 1, 96); out[at:at + len(piece)] += piece[:len(out) - at]; at += len(piece) - RATE // 25
    return db(-30) * (cut(out, None, 7000 - 5200 * far) if far else out)


def office(start, end, rng):
    """One person typing, then more and more of them, farther and farther away. All of them stop at `end`."""
    a, joined = np.zeros((2, int((end + 0.1) * RATE))), [start, 7.75, 10.9, 12.55, 13.9, 15.95, 17.5, 18.7, 19.4, 20.1, 21.5, 23.5]
    for i, at in enumerate(joined):
        far = i / len(joined); one = pan(typing(end - at, rng, 0.8 * far), 0.9 * far * (-1) ** i) * db(-4 * far); n = int(at * RATE); one = one[:, :a.shape[1] - n]; a[:, n:n + one.shape[1]] += one * np.minimum(1, np.arange(one.shape[1]) / (0.4 * RATE) + (i == 0))
    t = np.arange(a.shape[1]) / RATE; a *= db(-3 * np.log2(np.interp(t, joined, np.arange(1, len(joined) + 1))) + np.interp(t, [15.5, 16.5], [0, -2])); a[:, int(end * RATE):] = 0
    return a


# ---------------------------------------------------------------- the room and the mix
def room(seconds, rng):
    n = int(seconds * 1.3 * RATE)
    ir = np.stack([shaped(rng.normal(size=n), lambda f, t: np.exp(-6.9 * t * 1.3 * (0.75 + (f / 5000) ** 1.1)) * (f > 180) / (1 + (f / 7000) ** 2)) for _ in range(2)])
    ir = np.concatenate([np.zeros((2, int(0.018 * RATE))), ir], 1)
    return ir / np.sqrt((ir ** 2).sum(1, keepdims=True))


def follow(a, up, down):
    """How loud a track is, rising within `up` seconds and falling within `down`."""
    step = 240; e = np.abs(a[:len(a) // step * step]).reshape(-1, step).max(1); out, y = np.zeros(len(e)), 0
    for i, v in enumerate(e):
        k = np.exp(-step / RATE / (up if v > y else down)); y = v + (y - v) * k; out[i] = y
    return np.interp(np.arange(len(a)), np.arange(len(e)) * step, out)


# How loud each kind is, in dB. The music leads: only a commit, a refusal and the cut in the launch film may stand out.
LEVEL = {'keys': -9, 'office': -9, 'stamp': -5, 'wrong': -6, 'boom': -2, 'slice': -4, 'whoosh': -10, 'chime': -7}


def mix(film, plan):
    rng, master = np.random.default_rng(7), OUT / f'cxthub-{film}-master.mp4'
    seconds = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(master)], capture_output=True, text=True, check=True).stdout)
    length = int(seconds * RATE)
    music, a = np.zeros((2, length)), sf.read(OUT / 'sound' / f'{film}-track.wav')[0].T[:, :length]
    music[:, :a.shape[1]] = a * db(-20.5) / np.sqrt(np.mean(a[:, np.abs(a).max(0) > 0.01] ** 2))
    effects, far = np.zeros((2, length)), np.zeros((2, length))
    for kind, at, gain, where, more in json.loads(subprocess.run(['node', str(HERE / 'cues.mjs'), film], capture_output=True, text=True, check=True).stdout):
        i = int(at * RATE); a = (office(at, more, rng)[:, i:] if kind == 'office' else pan(effect(kind, more, rng, plan['key']), where)) * db(gain + LEVEL.get(kind, -8)); a = a[:, :length - i]
        effects[:, i:i + a.shape[1]] += a; far[:, i:i + a.shape[1]] += a * (0.1 if kind in ('office', 'keys', 'tick') else 0.35)
    voice = sf.read(OUT / 'sound' / f'{film}-voice.wav')[0]; voice = np.pad(voice, (0, max(0, length - len(voice))))[:length]
    voice = cut(voice, 75); voice = voice + 0.2 * cut(voice, 2500, 5000)
    hiss = sosfiltfilt(butter(2, 5000, 'highpass', fs=RATE, output='sos'), voice); voice = voice - hiss * (1 - np.minimum(1, (np.maximum(follow(hiss, 0.001, 0.02), 1e-4) / 0.02) ** -0.7))  # a sharp s is held back; the filter must not shift the phase
    level = follow(voice, 0.004, 0.12); voice = voice * np.minimum(1, (np.maximum(level, 1e-4) / 0.16) ** -0.4)  # evens out the loud words
    ir = room(1.7, rng)
    echo = lambda a: np.stack([fftconvolve(a[c], ir[c])[:length] for c in range(2)])
    effects = effects + 0.7 * echo(far)
    for part in plan['parts']:  # where a part is cut off, its echo stays in the room for a moment
        if 'until' in part and 'fade' not in part:
            i = int(part['until'] * RATE); cutoff = np.zeros((2, length)); cutoff[:, i - RATE // 3:i] = music[:, i - RATE // 3:i]; late = echo(cutoff); late[:, :i] = 0; music += 0.5 * late
    # The music makes room before a word starts and comes back in every pause of a second. The notes a voice is understood by
    # (1 to 4 kHz) step back further than the drums. A beat that carries a turn of the story keeps some of its force.
    said = follow(voice, 0.004, 0.05)[::480] > 0.02; said = np.convolve(said, np.ones(61), 'same') > 0; soft = np.hanning(41)
    talk = np.interp(np.arange(length), np.arange(len(said)) * 480, np.convolve(np.pad(said.astype(float), 20, 'edge'), soft / soft.sum(), 'valid'))
    turns, t = np.zeros(length), np.arange(length) / RATE
    for part in plan['parts']:
        for m in part['moments']:
            if len(m) > 2:
                turns = np.maximum(turns, np.where(t >= m[0] - 0.01, np.exp(-np.maximum(0, t - m[0]) / 0.22), 0))
    middle = sosfiltfilt(butter(1, [1000, 4000], 'bandpass', fs=RATE, output='sos'), music)
    around = np.sqrt(np.maximum(0, fftconvolve((music ** 2).mean(0), np.hanning(RATE) / np.hanning(RATE).sum(), 'same')))
    room_for = np.clip(20 * np.log10(around + 1e-6) + 32, 3, 13)  # a loud passage steps back further than a calm one
    music = (music - 0.4 * talk * middle) * db(-room_for * talk * (1 - 0.6 * turns))
    parts = {'music': music, 'effects': effects * db(-4 * talk), 'voice': pan(voice, 0) * db(4) / np.sqrt(2) + 0.05 * echo(pan(voice, 0) / np.sqrt(2))}
    ends = np.minimum(1, (length - np.arange(length)) / (0.6 * RATE)) * np.minimum(1, np.arange(length) / (0.02 * RATE))
    parts['music'] *= ends; parts['effects'] *= ends; total = sum(parts.values())
    raw = OUT / 'sound' / f'{film}-mix.wav'; sf.write(raw, total.T, RATE, subtype='FLOAT')
    for name, a in parts.items():
        sf.write(OUT / 'sound' / f'{film}-only-{name}.wav', a.T, RATE, subtype='FLOAT')
    report = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(raw), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    gain = -15 - float(report.rsplit('I:', 1)[1].split('LUFS')[0])
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(master), '-i', str(raw), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', f'volume={gain:.2f}dB,alimiter=limit=0.76:attack=4:release=80:level=0,aresample=48000', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', str(OUT / f'cxthub-{film}-sound.mp4')], check=True)
    on = talk > 0.6; rms = lambda a, w: 10 * np.log10(np.mean(a[:, w] ** 2) + 1e-12)
    print(f'{film}: {seconds:.1f} s, gain {gain:+.1f} dB; under the voice: voice {rms(parts["voice"], on):.1f}, music {rms(parts["music"], on):.1f}, effects {rms(parts["effects"], on):.1f} dB; elsewhere: music {rms(parts["music"], ~on):.1f}, effects {rms(parts["effects"], ~on):.1f} dB')


plans = json.loads((HERE / 'tracks.json').read_text())
for name in sys.argv[1:]:
    mix(name, plans[name])
