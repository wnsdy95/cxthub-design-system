#!/usr/bin/env python3
"""Mixes a film's music, sound effects and voice, and puts them under the picture.

    python3 sound/sound.py launch handoff research

Reads out/sound/<film>-voice.wav (from voice.py), out/sound/<film>-track.wav and -beats.json (from fit.py) and out/cxthub-<film>-master.mp4,
writes out/cxthub-<film>-sound.mp4."""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter, fftconvolve, firwin2, istft, sosfilt, sosfiltfilt, stft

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
def mallet(note, hard=1.0):
    """A soft wooden bar with a felt mallet: the only tuned sound, so that it can pass for one more player of the music."""
    f, t = 440 * 2 ** ((note - 69) / 12), clock(1.1)
    a = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.26) + 0.16 * hard * np.sin(2 * np.pi * 3.93 * f * t) * np.exp(-t / 0.045)
    return 0.2 * a * np.minimum(1, t / 0.004) * np.minimum(1, (t[-1] - t) / 0.1)


def effect(kind, more, rng, notes):
    tune = lambda n: notes[int(n) % len(notes)] + 12 * (int(n) // len(notes))  # the notes are those of the music, see tracks.json
    if kind == 'keys':
        return typing(more, rng)
    if kind == 'whoosh':  # air: a soft band of noise that goes up and comes down again
        n = rng.normal(size=int(more * RATE)); w = shaped(n, lambda f, t: np.exp(-(np.log2(f / (220 + 700 * np.sin(np.pi * t) ** 1.5)) / 0.8) ** 2))
        return 0.32 * w * np.sin(np.pi * np.linspace(0, 1, len(w))) ** 2
    if kind == 'note':
        return mallet(tune(more))
    if kind in ('pair', 'chime'):  # two notes at once, or one after the other
        a, b = mallet(tune(more)), mallet(tune(more + 3)); gap = 0 if kind == 'pair' else int(0.14 * RATE); out = np.zeros(len(a) + gap)
        out[:len(a)] += 0.75 * a; out[gap:] += 0.75 * b
        return out
    if kind == 'tick':  # a finger on wood
        t = clock(0.09)
        return 0.3 * np.sin(2 * np.pi * (620 * t - 1.5 * np.exp(-t / 0.006))) * np.exp(-t / 0.014)
    if kind == 'stamp':  # a commit: something is put down and stays
        t = clock(0.35)
        return 0.6 * np.sin(2 * np.pi * (82 * t - 1.1 * np.exp(-t / 0.02))) * np.exp(-t / 0.07) + 0.16 * cut(rng.normal(size=len(t)), 500, 1500) * np.exp(-t / 0.008)
    if kind == 'wrong':  # a step down, low and short
        t = clock(0.5); one = lambda n, at: np.where(t >= at, np.sin(2 * np.pi * 440 * 2 ** ((n - 69) / 12) * (t - at)), 0) * np.exp(-np.maximum(0, t - at) / 0.09) * np.minimum(1, np.maximum(0, t - at) / 0.004)
        return 0.34 * (one(notes[0] - 1, 0) + one(notes[0] - 5, 0.14))
    if kind == 'slice':
        t = clock(0.22)
        return 0.4 * cut(rng.normal(size=len(t)), 900, 4000) * np.exp(-t / 0.03)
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


def loud(a, name):
    """Loudness in LUFS."""
    raw = OUT / 'sound' / f'measure-{name}.wav'; sf.write(raw, a.T, RATE, subtype='FLOAT')
    report = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(raw), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    raw.unlink(); return float(report.rsplit('I:', 1)[1].split('LUFS')[0])


# How loud each octave of a piece should be, from 60 Hz up: a warm balance that falls away toward the top. A voice has most of
# its words between 1 and 4 kHz, so the music holds back there all the time, not only while someone speaks.
OCTAVES, WARM = [60, 120, 240, 480, 960, 1920, 3840, 7680, 15360], [0, -2.5, -5, -7.5, -12.5, -18, -22, -29]


def warm(a, amount=0.85):
    """Turns a bright, hard piece into a softer one: first its lasting balance, then each hard attack in the upper middle."""
    f, _, z = stft(a.mean(0), RATE, nperseg=4096); power = (np.abs(z) ** 2).mean(1)
    has = np.array([10 * np.log10(power[(f >= lo) & (f < hi)].sum() + 1e-15) for lo, hi in zip(OCTAVES, OCTAVES[1:])]); want = np.array(WARM, float)
    change = want - has; change = np.clip(amount * (change - change[1:5].mean()), -11, 4); middle = np.sqrt(np.array(OCTAVES[:-1]) * np.array(OCTAVES[1:]))
    curve = np.interp(np.log2(f + 1), np.log2(middle), change); kernel = firwin2(4097, f / f[-1], db(curve)); a = np.stack([fftconvolve(c, kernel, 'same') for c in a])
    band = sosfiltfilt(butter(1, [2000, 7000], 'bandpass', fs=RATE, output='sos'), a); level = follow(np.abs(band).max(0), 0.001, 0.06)
    calm = np.percentile(level[level > 1e-4], 50); return a + band * (np.minimum(1, (np.maximum(level, 1e-5) / calm) ** -0.6) - 1), change


# How loud each kind is, in dB. The music leads: only a commit, a refusal and the cut in the launch film may stand out.
LEVEL = {'keys': -9, 'office': -9, 'stamp': -5, 'wrong': -6, 'boom': -2, 'slice': -5, 'whoosh': -10, 'chime': -6, 'pair': -6, 'note': -7, 'tick': -6}
UNDER = 6.5  # the music lies this many LU below the voice, from the first second to the last


def mix(film, plan):
    rng, master = np.random.default_rng(7), OUT / f'cxthub-{film}-master.mp4'
    seconds = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(master)], capture_output=True, text=True, check=True).stdout)
    length = int(seconds * RATE)
    music, a = np.zeros((2, length)), sf.read(OUT / 'sound' / f'{film}-track.wav')[0].T[:, :length]
    music[:, :a.shape[1]] = a; music, change = warm(music)
    voice = sf.read(OUT / 'sound' / f'{film}-voice.wav')[0]; voice = np.pad(voice, (0, max(0, length - len(voice))))[:length]
    voice = cut(voice, 75); voice = voice + 0.12 * cut(voice, 2500, 5000)
    hiss = sosfiltfilt(butter(2, 5000, 'highpass', fs=RATE, output='sos'), voice); voice = voice - hiss * (1 - np.minimum(1, (np.maximum(follow(hiss, 0.001, 0.02), 1e-4) / 0.02) ** -0.7))  # a sharp s is held back; the filter must not shift the phase
    level = follow(voice, 0.004, 0.12); voice = pan(voice * np.minimum(1, (np.maximum(level, 1e-4) / 0.16) ** -0.4), 0) / np.sqrt(2)  # evens out the loud words
    voice *= db(-16 - loud(voice, film)); music *= db(-16 - UNDER - loud(music, film))
    # The effects are played, not dropped in: each falls on a sixteenth note of the music, and a whoosh is loudest on an eighth.
    beats = np.array(json.loads((OUT / 'sound' / f'{film}-beats.json').read_text())); beats = np.append(beats, beats[-1] + (beats[-1] - beats[-2]) * np.arange(1, 9)); shifts = []
    def play(t, parts, late=0.0):
        n = np.arange(0, len(beats) - 1, 1 / parts); grid = np.interp(n, np.arange(len(beats)), beats); return grid[np.argmin(np.abs(grid - t - late))]
    effects = np.zeros((2, length))
    for kind, at, gain, where, more in json.loads(subprocess.run(['node', str(HERE / 'cues.mjs'), film], capture_output=True, text=True, check=True).stdout):
        if kind == 'whoosh':
            at = max(0, play(at + more / 2, 2) - more / 2)
        elif kind not in ('office', 'keys'):
            now = play(at, 4, 0.01); shifts.append(now - at); at = now
        i = int(at * RATE); a = (office(at, more, rng)[:, i:] if kind == 'office' else pan(effect(kind, more, rng, plan['notes']), where)) * db(gain + LEVEL[kind] - 4.5); a = a[:, :length - i]
        effects[:, i:i + a.shape[1]] += a
    effects = cut(effects, None, 6500)
    # One room for all three. Without it the voice and the effects sit in front of the music like stickers.
    ir = room(0.9, rng); echo = lambda a: np.stack([fftconvolve(a[c], ir[c])[:length] for c in range(2)])
    late = np.zeros((2, length))
    for part in plan['parts']:  # where a part is cut off, its echo stays in the room for a moment
        if 'until' in part and 'fade' not in part:
            i = int(part['until'] * RATE); cutoff = np.zeros((2, length)); cutoff[:, i - RATE // 3:i] = music[:, i - RATE // 3:i]; tail = echo(cutoff); tail[:, :i] = 0; late += 0.4 * tail
    parts = {'music': music + 0.10 * echo(music) + late, 'effects': effects + 0.30 * echo(effects), 'voice': voice + 0.075 * echo(voice)}
    ends = np.minimum(1, (length - np.arange(length)) / (0.6 * RATE)) * np.minimum(1, np.arange(length) / (0.02 * RATE))
    parts['music'] *= ends; parts['effects'] *= ends; total = sum(parts.values())
    raw = OUT / 'sound' / f'{film}-mix.wav'; sf.write(raw, total.T, RATE, subtype='FLOAT')
    for name, a in parts.items():
        sf.write(OUT / 'sound' / f'{film}-only-{name}.wav', a.T, RATE, subtype='FLOAT')
    gain = -15 - loud(total, film)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(master), '-i', str(raw), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', f'volume={gain:.2f}dB,alimiter=limit=0.76:attack=4:release=80:level=0,aresample=48000', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', str(OUT / f'cxthub-{film}-sound.mp4')], check=True)
    said = follow(voice[0], 0.004, 0.3) > 0.01; inside = np.abs(music).max(0) > 1e-3; rms = lambda a, w: 10 * np.log10(np.mean(a[:, w] ** 2) + 1e-12)
    print(f'{film}: {seconds:.1f} s, gain {gain:+.1f} dB; music, each octave from 60 Hz: {" ".join(f"{c:+.0f}" for c in change)} dB; music while someone speaks {rms(music, said & inside):.1f} dB, else {rms(music, ~said & inside):.1f} dB; effects moved by {1000 * min(shifts):+.0f} to {1000 * max(shifts):+.0f} ms')


plans = json.loads((HERE / 'tracks.json').read_text())
for name in sys.argv[1:]:
    mix(name, plans[name])
