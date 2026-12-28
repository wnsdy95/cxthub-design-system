#!/usr/bin/env python3
"""Fits a finished piece of music to a film, so that its beats fall on the moments when the picture changes.

    python3 sound/fit.py look <audio file>      the pace of the piece, its bars and how loud each one is
    python3 sound/fit.py launch handoff research   writes out/sound/<film>-track.wav, as told by sound/tracks.json

The picture is never moved. The piece is cut at its own bar lines and then stretched by a few percent, without a change of
pitch, a little more here and a little less there. sound/tracks.json names the moments and how much each of them matters."""
import json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import stft

HERE = Path(__file__).parent
OUT, RATE, HOP = HERE.parent / 'out', 48000, 240


def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '2', '-ar', str(RATE), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).T.astype(float)


def attacks(a, lo=0, hi=RATE):
    """How much new sound starts at each moment (every 5 ms), in the band from lo to hi."""
    f, _, z = stft(a.mean(0), RATE, nperseg=1024, noverlap=1024 - HOP)
    m = np.log1p(200 * np.abs(z[(f >= lo) & (f < hi)]))
    return np.concatenate([[0], np.maximum(0, np.diff(m, axis=1)).sum(0)])


def at_grid(e, first, beat):
    t = np.arange(first % beat, (len(e) - 3) * HOP / RATE, beat) * RATE / HOP
    return np.interp(t, np.arange(len(e)), e).mean()


def pace(a):
    """Seconds for a beat, and the time of the first bar line. Pieces like these keep one pace from start to end."""
    e = attacks(a); e = e - np.convolve(e, np.ones(81) / 81, 'same'); n = np.arange(len(e)) * HOP / RATE
    strength = lambda bpm: sum(w * abs(np.sum(e * np.exp(-2j * np.pi * n * bpm / 60 * k))) for k, w in ((1, 1), (2, 0.6), (4, 0.3)))
    bpms = np.arange(70, 180, 0.05); s = np.array([strength(b) for b in bpms]); s = s * np.exp(-0.5 * (np.log2(bpms / 118) / 0.55) ** 2)
    rough = bpms[s.argmax()]; fine = np.arange(rough - 0.15, rough + 0.15, 0.005)
    grid = [(at_grid(e, p, 60 / b), b, p) for b in fine for p in np.arange(0, 60 / b, 0.01)]
    _, bpm, first = max(grid); beat = 60 / bpm
    first = max(np.arange(first - 0.012, first + 0.012, 0.001), key=lambda p: at_grid(e, p, beat))
    low = attacks(a, 30, 160); score = [at_grid(low, first + i * beat, 4 * beat) / (low.mean() + 1e-9) for i in range(4)]
    return beat, (first + int(np.argmax(score)) * beat) % (4 * beat), score, e


def look(path):
    a = load(path); beat, first, score, e = pace(a); seconds = a.shape[1] / RATE
    print(f'{seconds:.2f} s, {60 / beat:.2f} beats a minute, a bar is {4 * beat:.3f} s, the first bar line is at {first:.3f} s; bass on each beat of a bar: {" ".join(f"{s:.1f}" for s in score)}')
    drift = []
    for k in range(int((seconds - first) // (8 * beat))):  # does one pace fit the whole piece?
        i, j = [int((first + (k + x) * 8 * beat) * RATE / HOP) for x in (0, 1)]; part = e[max(0, i - 8):j]
        drift.append(max(np.arange(-0.06, 0.06, 0.004), key=lambda d: at_grid(part, min(8, i) * HOP / RATE + d, beat)))
    print('  distance from that pace, every two bars, in ms:', ' '.join(f'{1000 * d:+.0f}' for d in drift))
    for k in range(-1, int(np.ceil((seconds - first) / (4 * beat)))):
        i, j = [int(np.clip((first + (k + x) * 4 * beat) * RATE, 0, a.shape[1])) for x in (0, 1)]
        if j - i > RATE // 10:
            quarter = [20 * np.log10(np.sqrt(np.mean(q ** 2)) + 1e-6) for q in np.array_split(a[:, i:j], 4, axis=1)]
            whole = 20 * np.log10(np.sqrt(np.mean(a[:, i:j] ** 2)) + 1e-6)
            print(f'  bar {k:3d} at {i / RATE:6.2f} s {whole:6.1f} dB {"#" * int(max(0, whole + 45))}   {" ".join(f"{q:.0f}" for q in quarter)}')


def beats_for(moments, start, beat, bend=0.035):
    """Chooses which moments get a beat and which beat that is: the most important ones, with the least bending of the pace.

    `moments` are [seconds, weight]; the first is beat 0. Every stretch between two chosen moments keeps one pace, within
    `bend` of the usual one. A moment on the first beat of a bar counts for more than one inside a bar."""
    best = {(0, 0): (0.0, [(moments[0][0], 0)])}
    for i in range(1, len(moments)):
        for (j, count), (score, path) in list(best.items()):
            gap = moments[i][0] - moments[j][0]
            for n in {max(1, int(gap / beat)), int(gap / beat) + 1}:
                off = gap / n / beat - 1
                if abs(off) > bend:
                    continue
                value = score + moments[i][1] * (1.35 if (count + n) % 4 == 0 else 1.1 if (count + n) % 2 == 0 else 1) - 6 * (off / bend) ** 2 * gap / 20
                if value > best.get((i, count + n), (-1e9,))[0]:
                    best[(i, count + n)] = (value, path + [(moments[i][0], count + n)])
    last = max(i for i, _ in best) if moments[-1][1] >= 5 else None
    return max((v for (i, _), v in best.items() if last is None or i == last), key=lambda v: v[0])


def fit(film, plan):
    a = load(OUT / 'sound' / plan['file']); beat, first, _, _ = pace(a)
    beat, first = 60 / plan['pace'] if 'pace' in plan else beat, plan.get('first', first)
    out = np.zeros((2, int(plan['length'] * RATE))); lines = []
    for part in plan['parts']:
        usual = beat / part.get('speed', 1)
        score, path = beats_for(part['moments'], part['moments'][0][0], usual, part.get('bend', 0.035))
        edit, frames = np.zeros((2, 0)), []
        for bar, beats in part['play']:  # cut the piece at its own bar lines, 12 ms before the beat so that no attack is lost
            i, n, x = int((first + 4 * bar * beat - 0.012) * RATE), int(beats * beat * RATE), int(0.012 * RATE)
            piece = a[:, max(0, i):i + n + x]; piece = np.pad(piece, ((0, 0), (max(0, -i), 0))); piece = np.pad(piece, ((0, 0), (0, max(0, n + x - piece.shape[1]))))
            ramp = np.linspace(0, 1, x)
            if edit.shape[1]:
                edit[:, -x:] = edit[:, -x:] * np.cos(ramp * np.pi / 2) + piece[:, :x] * np.sin(ramp * np.pi / 2); piece = piece[:, x:]
            edit = np.concatenate([edit, piece], 1)
        source = lambda n: int((n * beat + 0.012) * RATE)
        rate = (path[-1][0] - path[0][0]) / (path[-1][1] * beat) if len(path) > 1 else usual / beat
        total = int(source(path[-1][1]) / RATE * 0 + (path[-1][0] - path[0][0]) * RATE + (edit.shape[1] - source(path[-1][1])) * usual / beat) + int(0.012 * RATE)
        marks = [(0, 0)] + [(source(n), int((t - path[0][0] + 0.012) * RATE)) for t, n in path] + [(edit.shape[1], total)]
        with tempfile.TemporaryDirectory() as folder:
            f = Path(folder); sf.write(f / 'in.wav', edit.T, RATE, subtype='FLOAT'); (f / 'map').write_text('\n'.join(f'{s} {t}' for s, t in marks if s > 0) + '\n')
            subprocess.run(['rubberband', '-q', '-3', '-D', f'{total / RATE:.6f}', '-M', str(f / 'map'), str(f / 'in.wav'), str(f / 'out.wav')], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            b = sf.read(f / 'out.wav')[0].T
        end, i = part.get('until', plan['length']), int((path[0][0] - 0.012) * RATE); skip = max(0, -i); b = b[:, skip:]; i = max(0, i)
        n = min(b.shape[1], int(end * RATE) - i, out.shape[1] - i); b = b[:, :n].copy(); fade = int(part.get('fade', 0.02) * RATE); b[:, -fade:] *= np.linspace(1, 0, fade) ** 1.5
        out[:, i:i + n] += b
        lines += [(t, n, part['moments'][0][0]) for t, n in path]
        missed = [t for t, _ in part['moments'] if t not in [p for p, _ in path]]
        steps = [(q[0] - p[0]) / (q[1] - p[1]) for p, q in zip(path, path[1:])]
        print(f'{film}: {60 / beat:.1f} beats a minute become {60 / max(steps):.1f} to {60 / min(steps):.1f}; on a beat: {" ".join(f"{t:g}{chr(42) if n % 4 == 0 else str()}" for t, n in path)}; between beats: {" ".join(map(str, missed)) or "none"}')
    sf.write(OUT / 'sound' / f'{film}-track.wav', out.T, RATE, subtype='FLOAT')
    e = attacks(out); worst = []
    for t, _, _ in lines:  # measured in the result, not taken from the plan
        i = int(t * RATE / HOP); near = e[max(0, i - 16):i + 17]; worst.append((near.argmax() - min(i, 16)) * HOP / RATE * 1000)
    print('  measured: the strongest attack near each of these is off by', ' '.join(f'{w:+.0f}' for w in worst), 'ms')


if __name__ == '__main__':
    if sys.argv[1] == 'look':
        look(sys.argv[2])
    else:
        plans = json.loads((HERE / 'tracks.json').read_text())
        for name in sys.argv[1:]:
            fit(name, plans[name])
