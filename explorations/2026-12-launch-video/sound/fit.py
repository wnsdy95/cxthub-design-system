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
from scipy.signal import fftconvolve, firwin2, stft

HERE = Path(__file__).parent
OUT, RATE, HOP, STAR, HALF = HERE.parent / 'out', 48000, 240, '*', '/2'  # the first beat of a bar; halfway between two beats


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


def beats_for(moments, beat, bend=0.035, upbeat=0, halves=True):
    """Chooses which moments get a beat and which beat that is: the most important ones, with the least bending of the pace.

    `moments` are [seconds, weight], and those that have to fall on a certain beat, such as the return of the drums, also name
    that beat; the first is beat 0. Every stretch between two chosen moments keeps one pace, within `bend` of the usual one.
    A moment on the first beat of a bar counts for more than one inside a bar, and one halfway between two beats for less."""
    k = 2 if halves else 1
    best = {(0, 0): (0.0, [(moments[0][0], 0)])}
    fixed = [m[2] if len(m) > 2 else None for m in moments]
    for i in range(1, len(moments)):
        for (j, count), (score, path) in list(best.items()):
            gap = moments[i][0] - moments[j][0]
            if any(f is not None for f in fixed[j + 1:i]):
                continue  # a fixed moment is never passed over
            for n in {max(1, int(k * gap / beat)) / k, (int(k * gap / beat) + 1) / k} if fixed[i] is None else {fixed[i] - count}:
                off = gap / n / beat - 1 if n > 0 else 1
                if abs(off) > bend:
                    continue
                value = score + moments[i][1] * (0.6 if (count + n) % 1 else 1.35 if (count + n - upbeat) % 4 == 0 else 1.1 if (count + n - upbeat) % 2 == 0 else 1) - 6 * (off / bend) ** 2 * gap / 20
                if value > best.get((i, count + n), (-1e9,))[0]:
                    best[(i, count + n)] = (value, path + [(moments[i][0], count + n)])
    ends = [v for (i, _), v in best.items() if i == len(moments) - 1 or fixed[-1] is None]
    if not ends:
        raise SystemExit('these moments and beats do not fit together within the allowed change of pace')
    return max(ends, key=lambda v: v[0])


def same_tone(b, a):
    """Stretching dulls a sound a little. This gives back what each part of the spectrum lost, up to 5 dB."""
    f, _, x = stft(a.mean(0), RATE, nperseg=2048); y = stft(b.mean(0), RATE, nperseg=2048)[2]
    ratio = np.sqrt((np.abs(x) ** 2).mean(1) / ((np.abs(y) ** 2).mean(1) + 1e-15)); wide = np.array([ratio[(f >= c / 1.2) & (f <= c * 1.2 + 30)].mean() for c in f])
    kernel = firwin2(1025, f / f[-1], np.clip(wide, 0.6, 1.8)); return np.stack([fftconvolve(c, kernel, 'same') for c in b])


def fit(film, plan):
    a = load(OUT / 'sound' / plan['file']); beat, first, _, _ = pace(a)
    beat, first = 60 / plan['pace'] if 'pace' in plan else beat, plan.get('first', first)
    out = np.zeros((2, int(plan['length'] * RATE))); lines, grid = [], []
    for part in plan['parts']:
        usual = beat / part.get('speed', 1)
        score, path = beats_for(part['moments'], usual, part.get('bend', 0.035), part.get('upbeat', 0), plan.get('halves', True))
        edit = np.zeros((2, 0))
        for bar, beats in part['play']:  # cut the piece at its own bar lines, 12 ms before the beat so that no attack is lost
            i, n, x = int((first + 4 * bar * beat - 0.012) * RATE), int(beats * beat * RATE), int(0.012 * RATE)
            piece = a[:, max(0, i):i + n + x]; piece = np.pad(piece, ((0, 0), (max(0, -i), 0))); piece = np.pad(piece, ((0, 0), (0, max(0, n + x - piece.shape[1]))))
            ramp = np.linspace(0, 1, x)
            if edit.shape[1]:
                edit[:, -x:] = edit[:, -x:] * np.cos(ramp * np.pi / 2) + piece[:, :x] * np.sin(ramp * np.pi / 2); piece = piece[:, x:]
            edit = np.concatenate([edit, piece], 1)
        source = lambda n: int((n * beat + 0.012) * RATE)
        total = int((path[-1][0] - path[0][0]) * RATE + (edit.shape[1] - source(path[-1][1])) * usual / beat + 0.012 * RATE)
        marks = [(0, 0)] + [(source(n), int((t - path[0][0] + 0.012) * RATE)) for t, n in path] + [(edit.shape[1], total)]
        with tempfile.TemporaryDirectory() as folder:
            f = Path(folder); sf.write(f / 'in.wav', edit.T, RATE, subtype='FLOAT'); (f / 'map').write_text('\n'.join(f'{s} {t}' for s, t in marks if s > 0) + '\n')
            subprocess.run(['rubberband', '-q', '-2', '-c', str(plan.get('crisp', 5)), '-D', f'{total / RATE:.6f}', '-M', str(f / 'map'), str(f / 'in.wav'), str(f / 'out.wav')], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            b = same_tone(sf.read(f / 'out.wav')[0].T, edit)
        end, i = part.get('until', plan['length']), int((path[0][0] - 0.012) * RATE); skip = max(0, -i); b = b[:, skip:]; i = max(0, i)
        n = min(b.shape[1], int(end * RATE) - i, out.shape[1] - i); b = b[:, :n].copy(); fade = int(part.get('fade', 0.02) * RATE); b[:, -fade:] *= np.linspace(1, 0, fade) ** 1.5
        out[:, i:i + n] += b
        
        def source_time(n):  # where in the piece the beat n of this part comes from
            for bar, beats in part['play']:
                if n < beats:
                    return first + (4 * bar + n) * beat
                n -= beats
        lines += [(t, source_time(n)) for t, n in path if t < end - 0.05]
        count = np.arange(0, int(np.ceil((end - path[0][0]) / usual)) + 1); known = [n for _, n in path]; times = np.interp(count, known, [t for t, _ in path]) + np.maximum(0, count - known[-1]) * usual
        grid += [round(float(x), 4) for x in times if x < end - 0.05]
        missed = [m[0] for m in part['moments'] if m[0] not in [p for p, _ in path]]
        steps = [(q[0] - p[0]) / (q[1] - p[1]) for p, q in zip(path, path[1:])]
        print(f'{film}: {60 / beat:.1f} beats a minute become {60 / max(steps):.1f} to {60 / min(steps):.1f}; on a beat: {" ".join(f"{t:g}{STAR if (n - part.get('upbeat', 0)) % 4 == 0 else HALF if n % 1 else ''}" for t, n in path)}; between beats: {" ".join(map(str, missed)) or "none"}')
    sf.write(OUT / 'sound' / f'{film}-track.wav', out.T, RATE, subtype='FLOAT')
    (OUT / 'sound' / f'{film}-beats.json').write_text(json.dumps(grid))  # the voice and the effects keep to these beats
    was, now, off = attacks(a), attacks(out), []
    for t, source in lines:  # measured in the result: how far the sound around this beat lies from the moment it is meant for
        i, j = round(source * RATE / HOP), round(t * RATE / HOP)
        x = was[i - 3:i + 90] - was[i - 3:i + 90].mean() if i > 3 else []
        if len(x) == 93 and 20 < j < len(now) - 110:  # from just before the beat to about half a second after it
            y = [now[j + d - 3:j + d + 90] for d in range(-14, 15)]; like = [np.dot(x, v - v.mean()) / np.std(v) for v in y]
            off.append((int(np.argmax(like)) - 14) * 1000 * HOP / RATE)
    print('  measured: the beats lie', ' '.join(f'{o:+.0f}' for o in off), 'ms from these moments')


if __name__ == '__main__':
    if sys.argv[1] == 'look':
        look(sys.argv[2])
    else:
        plans = json.loads((HERE / 'tracks.json').read_text())
        for name in sys.argv[1:]:
            fit(name, plans[name])
