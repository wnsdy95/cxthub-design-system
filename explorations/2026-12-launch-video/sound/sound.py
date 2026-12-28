#!/usr/bin/env python3
"""Mixes a film's music, sound effects and voice, and puts them under the picture.

    python3 sound/sound.py <sound font> launch handoff research

Reads out/sound/<film>-voice.wav (from voice.py) and out/cxthub-<film>-master.mp4, writes out/cxthub-<film>-sound.mp4."""
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import mido
import numpy as np
import soundfile as sf
from scipy.signal import butter, fftconvolve, istft, sosfilt, sosfiltfilt, stft
from music import PARTS, SONGS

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
def effect(kind, more, rng):
    if kind == 'key':  # one key of a keyboard: a click and a little of the board under it
        t = clock(0.05)
        return 0.5 * cut(rng.normal(size=len(t)), 1200, 4200 + 1500 * rng.random()) * np.exp(-t / 0.004) + 0.25 * np.sin(2 * np.pi * (170 + 60 * rng.random()) * t) * np.exp(-t / 0.010)
    if kind == 'keys':
        a, at = np.zeros(int((more + 0.1) * RATE)), 0
        while at < more:
            k = effect('key', 0, rng) * (0.5 + 0.5 * rng.random()); i = int(at * RATE); a[i:i + len(k)] += k[:len(a) - i]; at += 0.045 + 0.035 * rng.random()
        return a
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
            f, x = 440 * 2 ** ((n - 69) / 12), np.maximum(0, t - at)
            a += (t >= at) * (np.sin(2 * np.pi * f * x) * np.exp(-x / 0.38) + 0.28 * np.sin(2 * np.pi * 2.76 * f * x) * np.exp(-x / 0.09) + 0.10 * np.sin(2 * np.pi * 5.4 * f * x) * np.exp(-x / 0.03)) * np.minimum(1, x / 0.001 + 0.02)
        return 0.16 * a
    if kind == 'kick':
        t = clock(0.3)
        return 0.55 * np.sin(2 * np.pi * (52 * t - 1.0 * np.exp(-t / 0.028))) * np.exp(-t / 0.09) * np.minimum(1, t / 0.002)
    if kind == 'shaker':
        t = clock(0.09)
        return 0.10 * cut(rng.normal(size=len(t)), 5000, 11000) * np.minimum(1, t / 0.012) * np.exp(-t / 0.02)
    if kind == 'slice':
        t = clock(0.22)
        return 0.45 * cut(rng.normal(size=len(t)), 2500, 9000) * np.exp(-t / 0.03)
    if kind == 'boom':
        t = clock(2.2)
        return 0.8 * np.sin(2 * np.pi * (44 * t - 1.6 * np.exp(-t / 0.05))) * np.exp(-t / 0.55) * np.minimum(1, t / 0.004)
    raise ValueError(kind)


def swarm(start, end, rng):
    """One keyboard, then as many as there are windows on the screen. All of them stop at `end`."""
    a, bank = np.zeros((2, int((end + 0.1) * RATE))), [effect('key', 0, rng) for _ in range(24)]
    t = start
    while t < end:
        much = np.interp(t, [0, 7.7, 11, 14, 19, 21, 25, end], [7, 9, 16, 30, 55, 90, 150, 190]); wide = np.interp(t, [7, 25], [0.05, 0.95])
        k, i = bank[rng.integers(24)] * (0.4 + 0.6 * rng.random()) * (9 / much) ** 0.42, int(t * RATE); k = k[:a.shape[1] - i]; a[:, i:i + len(k)] += pan(k, wide * (2 * rng.random() - 1)); t += rng.exponential(1 / much)
    a[:, int(end * RATE):] = 0
    return a


# ---------------------------------------------------------------- the instruments and the room
def play(item, font, film, length):
    part, notes = item
    program, level, where, _ = PARTS[part]
    events = sorted([(at, 1, n, v) for at, _, n, v in notes] + [(at + d, 0, n, 0) for at, d, n, _ in notes])
    song, track, last = mido.MidiFile(ticks_per_beat=480), mido.MidiTrack(), 0
    song.tracks.append(track); track.append(mido.Message('program_change', program=program))
    for at, on, n, v in events:
        now = round(at * 960); track.append(mido.Message('note_on' if on else 'note_off', note=n, velocity=v, time=now - last)); last = now
    path = OUT / 'sound' / f'{film}-{part}'
    song.save(f'{path}.mid')
    subprocess.run(['fluidsynth', '-niq', '-R', '0', '-C', '0', '-g', '0.6', '-r', str(RATE), '-O', 'float', '-T', 'wav', '-F', f'{path}.wav', font, f'{path}.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    a = sf.read(f'{path}.wav')[0].T[:, :length]; a = np.pad(a, ((0, 0), (0, length - a.shape[1])))
    loud = np.abs(a).max(0) > 0.003
    a *= db(-24 + level) / (np.sqrt(np.mean(a[:, loud] ** 2)) + 1e-9)
    mono = a.mean(0)
    return part, 0.35 * a + 0.65 * pan(mono, where)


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


def mix(film, font):
    rng, master, song = np.random.default_rng(7), OUT / f'cxthub-{film}-master.mp4', SONGS[film]()
    seconds = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(master)], capture_output=True, text=True, check=True).stdout)
    length = int(seconds * RATE)
    track = OUT / 'sound' / f'{film}-track.wav'  # a finished piece, fitted to the picture by fit.py, takes the place of music.py
    with ThreadPoolExecutor(2) as pool:
        stems = {} if track.exists() else dict(pool.map(lambda i: play(i, font, film, length), song.notes.items()))
    music, wet = np.zeros((2, length)), np.zeros((2, length))
    for part, a in stems.items():
        music += a; wet += a * PARTS[part][3]
    for kind, at, gain in [] if track.exists() else song.drums:
        a, i = pan(effect(kind, 0, rng), 0.25 if kind == 'shaker' else 0) * db(gain), int(at * RATE); a = a[:, :length - i]; music[:, i:i + a.shape[1]] += a
    if track.exists():
        a = sf.read(track)[0].T[:, :length]; loud = np.abs(a).max(0) > 0.01; music[:, :a.shape[1]] = a * db(-19) / np.sqrt(np.mean(a[:, loud] ** 2))
    effects, far = np.zeros((2, length)), np.zeros((2, length))
    for kind, at, gain, where, more in json.loads(subprocess.run(['node', str(HERE / 'cues.mjs'), film], capture_output=True, text=True, check=True).stdout):
        i = int(at * RATE); a = (swarm(at, more, rng)[:, i:] * 0.95 if kind == 'swarm' else pan(effect(kind, more, rng), where)) * db(gain); a = a[:, :length - i]
        effects[:, i:i + a.shape[1]] += a; far[:, i:i + a.shape[1]] += a * (0.1 if kind in ('swarm', 'keys', 'tick') else 0.35)
    voice = sf.read(OUT / 'sound' / f'{film}-voice.wav')[0]; voice = np.pad(voice, (0, max(0, length - len(voice))))[:length]
    voice = cut(voice, 75); voice = voice + 0.2 * cut(voice, 2500, 5000)
    hiss = sosfiltfilt(butter(2, 5000, 'highpass', fs=RATE, output='sos'), voice); voice = voice - hiss * (1 - np.minimum(1, (np.maximum(follow(hiss, 0.001, 0.02), 1e-4) / 0.02) ** -0.7))  # a sharp s is held back; the filter must not shift the phase
    level = follow(voice, 0.004, 0.12); voice = voice * np.minimum(1, (np.maximum(level, 1e-4) / 0.16) ** -0.4)  # evens out the loud words
    ir = room(1.7, rng)
    echo = lambda a: np.stack([fftconvolve(a[c], ir[c])[:length] for c in range(2)])
    music, effects = music + 0.9 * echo(wet), effects + 0.7 * echo(far)
    # The music makes room before a word starts and comes back after it, slowly enough not to be heard as a pump.
    said = follow(voice, 0.004, 0.05)[::480] > 0.02; said = np.convolve(said, np.ones(121), 'same') > 0; soft = np.hanning(61)
    talk = np.interp(np.arange(length), np.arange(len(said)) * 480, np.convolve(np.pad(said.astype(float), 30, 'edge'), soft / soft.sum(), 'valid'))
    if film == 'launch':  # the picture is cut at 28.9: the music is gone, and only its echo is left
        t = np.arange(length) / RATE; music *= 1 - 0.55 * np.interp(t, [26.4, 28.7, 28.95, 30.2], [0, 0, 1, 0])
    parts = {'music': music * db(-1) * db(-8 * talk), 'effects': effects * db(-5) * db(-3 * talk), 'voice': pan(voice, 0) * db(4) / np.sqrt(2) + 0.05 * echo(pan(voice, 0) / np.sqrt(2))}
    ends = np.minimum(1, (length - np.arange(length)) / (0.6 * RATE)) * np.minimum(1, np.arange(length) / (0.02 * RATE))
    parts['music'] *= ends; parts['effects'] *= ends; total = sum(parts.values())
    raw = OUT / 'sound' / f'{film}-mix.wav'; sf.write(raw, total.T, RATE, subtype='FLOAT')
    for name, a in parts.items():
        sf.write(OUT / 'sound' / f'{film}-only-{name}.wav', a.T, RATE, subtype='FLOAT')
    report = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(raw), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    gain = -15 - float(report.rsplit('I:', 1)[1].split('LUFS')[0])
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(master), '-i', str(raw), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', f'volume={gain:.2f}dB,alimiter=limit=0.8:attack=4:release=80:level=0,aresample=48000', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', str(OUT / f'cxthub-{film}-sound.mp4')], check=True)
    on = talk > 0.6; rms = lambda a, w: 10 * np.log10(np.mean(a[:, w] ** 2) + 1e-12)
    print(f'{film}: {seconds:.1f} s, {'its own track' if track.exists() else str(len(stems)) + ' instruments'}, gain {gain:+.1f} dB; under the voice: voice {rms(parts["voice"], on):.1f}, music {rms(parts["music"], on):.1f}, effects {rms(parts["effects"], on):.1f} dB; elsewhere: music {rms(parts["music"], ~on):.1f}, effects {rms(parts["effects"], ~on):.1f} dB')


for name in sys.argv[2:]:
    mix(name, sys.argv[1])
