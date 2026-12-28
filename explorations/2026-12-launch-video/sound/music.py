"""The music of the three films, written for them: notes in seconds, one list for each instrument.

Nothing is sampled from another piece. The instruments come from a General MIDI sound font (see README.md)."""
import numpy as np

NAMES = {'C': 0, 'C#': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'Bb': 10, 'B': 11}
SHAPES = {'': (0, 4, 7), 'm': (0, 3, 7), '7': (0, 4, 7, 10), 'm7': (0, 3, 7, 10), 'maj7': (0, 4, 7, 11), 'add9': (0, 4, 7, 14), 'madd9': (0, 3, 7, 14), 'sus': (0, 5, 7), 'sus2': (0, 2, 7), 'dim': (0, 3, 6)}
# instrument: General MIDI program, loudness in dB, pan, how much goes to the room
PARTS = {
    'piano': (0, -3, 0.0, 0.30), 'keys': (4, -4, 0.35, 0.28), 'marimba': (12, -3, -0.35, 0.22), 'vibes': (11, -7, 0.25, 0.35), 'celesta': (8, -9, 0.3, 0.45),
    'pizz': (45, -7, 0.25, 0.35), 'strings': (49, -8, 0.0, 0.45), 'cello': (42, -8, -0.15, 0.40), 'pad': (89, -11, 0.0, 0.35), 'bass': (33, -5, 0.0, 0.05), 'harp': (46, -6, -0.2, 0.40),
}


def pitches(chord, low):
    """The notes of a chord such as F#m7 or D/F#, from the pitch `low` upward."""
    head = chord.split('/')[0]
    root = head[:2] if head[1:2] in ('#', 'b') else head[:1]
    first = low + (NAMES[root] - low) % 12
    return [first + n for n in SHAPES[head[len(root):]]]


def bass(chord, low=33):
    name = chord.split('/')[-1]
    root = name[:2] if name[1:2] in ('#', 'b') else name[:1]
    return low + (NAMES[root] - low) % 12


class Song:
    """`eighth` is the pace and `starts` are the moments the count begins anew. A time given to a part is that of a picture; the
    part takes the nearest eighth, so that all of them play together."""

    def __init__(self, seed, eighth, starts, chords, end):
        self.notes, self.drums, self.rng, self.eighth, self.starts, self.end = {}, [], np.random.default_rng(seed), eighth, starts, end
        self.chords = [(self.snap(at), name) for at, name in chords]

    def snap(self, t):
        start = [s for s in self.starts if s <= t + 0.02][-1]
        return start + round((t - start) / self.eighth) * self.eighth

    def add(self, part, at, length, pitch, loud):
        """`loud` is a MIDI velocity. Nobody plays exactly on time or evenly, so neither does this."""
        at, loud = at + self.rng.normal(0, 0.005), loud + self.rng.normal(0, 3)
        self.notes.setdefault(part, []).append((max(0, at), length, int(pitch), int(np.clip(loud, 1, 120))))

    def beat(self, a, b, step, loud=0):
        """A soft drum on every other step and a shaker on all of them, as (kind, seconds, dB)."""
        a = self.snap(a)
        for i in range(round((b - a) / step)):
            t = a + i * step
            self.drums += [('shaker', t + self.rng.normal(0, 0.004), loud + (-7 if i % 2 == 0 else -2))] + ([('kick', t, loud - 7)] if i % 4 == 0 else [])

    def chord(self, t):
        return [name for at, name in self.chords if at <= t + 0.03][-1]

    def spans(self, a, b):
        """Every chord between a and b: its name, start and end."""
        a = self.snap(a); starts = [(at, name) for at, name in self.chords if at < b - 0.03] + [(self.end, '')]
        return [(name, max(a, at), min(b, following[0])) for (at, name), following in zip(starts, starts[1:]) if min(b, following[0]) > max(a, at) + 0.05]

    def hold(self, part, a, b, low, loud, voices=4, spread=0.0, over=0.3):
        for name, s, e in self.spans(a, b):
            for i, n in enumerate(pitches(name, low)[:voices]):
                self.add(part, s + i * spread, e - s + over, n, loud)

    def low(self, part, a, b, loud, step=None):
        for name, s, e in self.spans(a, b):
            t = s
            while t < e - 0.1:
                self.add(part, t, min(e - t, step or 9) * 0.95, bass(name), loud if t == s else loud - 10)
                t += step or 99

    def run(self, part, a, b, step, order, low, loud, length=None, rise=0, skip=()):
        """A pattern over the chord of the moment: `order` counts chord notes upward, None is a rest."""
        a = self.snap(a); count = max(1, round((b - a) / step))
        for i in range(count):
            n, t = order[i % len(order)], a + i * step
            if n is None or i in skip:
                continue
            tones = pitches(self.chord(t), low)
            self.add(part, t, length or step * 1.6, tones[n % len(tones)] + 12 * (n // len(tones)), loud + rise * i / count + (6 if i % len(order) == 0 else 0))


def launch():
    # One window becomes hundreds: every doubling brings a player. All stop at 28.9, and the answer starts at 30.3.
    s = Song(1, 0.3, [0, 30.3], [(0, 'Am'), (7.75, 'Fmaj7'), (10.9, 'C'), (13.9, 'G'), (15.95, 'Am'), (18.7, 'Fmaj7'), (20.1, 'C'), (23.5, 'Dm7'), (26.4, 'Esus'), (27.7, 'E'),
                 (30.3, 'Fadd9'), (34.3, 'Cadd9'), (36.1, 'Am7'), (38.7, 'Fadd9'), (41.3, 'C/E'), (43.9, 'G'), (47.1, 'Am7'), (50.4, 'Fmaj7'), (53.5, 'Gsus'), (55.2, 'G'), (57.6, 'Cadd9')], 61.6)
    e = 0.3  # an eighth at 100 beats a minute
    s.run('marimba', 0.6, 28.85, e, [0, 2, 1, 2, 3, 2, 1, 2], 57, 46, rise=26)
    s.low('bass', 7.75, 28.85, 62, 1.2)
    s.run('pizz', 7.75, 28.85, e, [None, 4, None, 5, None, 4, None, 3], 60, 48, rise=22)
    s.run('harp', 12.55, 28.85, e / 2, [0, 1, 2, 3, 4, 5, 4, 3], 60, 34, rise=26)
    s.hold('strings', 15.95, 28.85, 55, 48); s.beat(13.9, 28.8, e, -1)
    s.run('celesta', 18.7, 28.85, e / 2, [6, 5, 4, 3, 5, 4, 3, 2], 60, 40, rise=24)
    s.hold('strings', 23.5, 28.85, 67, 62)
    s.run('harp', 30.3, 34.3, 0.1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 8, 7, 6, 5, 4, 3, 2, 3, 4, 5], 53, 42, 0.8, rise=22)
    s.hold('strings', 30.3, 46.4, 55, 50)
    s.low('bass', 34.3, 46.4, 64)
    s.hold('piano', 34.3, 46.4, 60, 58, spread=0.03)
    s.run('piano', 36.1, 46.3, 2 * e, [4, 3, 5, 4], 60, 44, 0.9)
    s.run('marimba', 36.1, 46.3, e, [0, 2, 3, 2], 60, 38); s.beat(36.1, 46.3, e, -3)
    s.hold('piano', 47.1, 57.4, 55, 48, spread=0.04); s.low('cello', 47.1, 57.4, 50); s.hold('pad', 47.1, 57.4, 55, 50)
    s.run('vibes', 50.4, 57.3, 2 * e, [2, 3, 4, 3], 60, 40, 1.4, rise=12)
    s.hold('strings', 53.5, 61.4, 55, 52); s.hold('piano', 57.6, 61.4, 60, 66, spread=0.07); s.low('bass', 57.6, 61.4, 66)
    for i, n in enumerate([67, 72, 74, 79]):
        s.add('piano', 58.2 + i * 0.6, 3, n, 50 - i * 3)
    return s


def handoff():
    # alex is the marimba on the left, mina the electric piano on the right. They play together once the branches are one.
    s = Song(2, 0.2875, [0, 0.25, 3.95, 12.15, 18.7, 22.8, 25.35, 33.6], [(0, 'Dadd9'), (3.95, 'Bm7'), (7.1, 'Gmaj7'), (9.3, 'A'), (12.15, 'Dadd9'), (14.6, 'F#m7'), (16.4, 'Gmaj7'), (18.7, 'D/F#'), (20.6, 'Gadd9'), (22.8, 'Em7'), (25.35, 'A'), (27, 'F#m7'), (29.1, 'Gadd9'), (31.1, 'Asus'), (32.2, 'A'), (33.6, 'Dadd9')], 36.5)
    e = 0.2875  # an eighth at about 104 beats a minute
    alex, mina = [0, None, 2, 0, None, 2, 3, None], [4, 3, 2, 3, 5, 3, 2, 1]
    s.run('marimba', 0.25, 1.75, e, alex, 57, 62); s.run('keys', 1.8, 3.4, e, mina, 57, 56)
    s.run('marimba', 3.95, 11.4, e, alex, 57, 60, rise=6); s.run('marimba', 3.95, 11.4, 2 * e, [0, 1], 45, 48)
    s.beat(3.95, 11.4, e, -2); s.beat(12.15, 18.1, e, -3); s.beat(18.7, 22.2, e); s.beat(25.35, 33.3, e, -2)
    s.low('bass', 3.95, 11.4, 58); s.run('pizz', 7.1, 11.4, 2 * e, [None, 4, None, 3], 57, 46)
    s.run('keys', 12.15, 18.1, e, mina, 57, 54, 0.7, rise=6); s.hold('keys', 12.15, 18.1, 50, 46); s.low('bass', 12.15, 18.1, 56)
    s.run('marimba', 18.7, 22.2, e, alex, 57, 62); s.run('keys', 18.7, 22.2, e, mina, 57, 56, 0.6)
    s.hold('strings', 18.7, 22.4, 55, 56); s.low('bass', 18.7, 22.2, 64, 1.15)
    s.hold('keys', 22.8, 25.3, 52, 50, spread=0.05); s.run('keys', 23.4, 25.3, 2 * e, [4, 3, 5], 57, 44, 1)
    s.run('marimba', 25.35, 33.3, e, alex, 57, 56, rise=8); s.run('keys', 25.35, 33.3, e, mina, 57, 46, 0.6, rise=8); s.low('bass', 25.35, 33.3, 60, 2.3)
    s.hold('strings', 29.1, 36.3, 55, 54); s.hold('keys', 33.6, 36.3, 50, 60, spread=0.05); s.low('bass', 33.6, 36.3, 64)
    for i, (part, n) in enumerate([('marimba', 62), ('keys', 66), ('marimba', 69), ('keys', 74)]):
        s.add(part, 33.6 + i * 0.29, 2.5, n, 60)
    return s


def research():
    # E minor while the proof is missing, G major from the moment Lean accepts it.
    s = Song(3, 0.35, [0, 0.3, 3.5, 5.6, 7.8, 12.9, 14.5, 17, 20.2, 28.75], [(0, 'Em'), (3.5, 'C#dim'), (5.6, 'Cmaj7'), (7.8, 'G'), (10.95, 'D/F#'), (12.9, 'Em'), (14.5, 'G'), (17, 'Am7'), (20.2, 'Cadd9'), (22.3, 'D'), (24.7, 'Em7'), (26.8, 'Cadd9'), (28.75, 'Gadd9')], 32)
    e = 0.35
    s.hold('pad', 0.1, 16.9, 52, 54); s.low('cello', 0.3, 12.9, 48)
    s.hold('piano', 3.5, 7.8, 52, 50, spread=0.05)
    s.run('piano', 7.8, 12.8, e / 2, [0, 1, 2, 3, 4, 3, 2, 1], 55, 44, 0.8, rise=16)
    s.run('pizz', 12.9, 14.4, e / 2, [0, 0, 1, 0], 52, 46, rise=18)
    s.hold('piano', 14.5, 16.9, 55, 64, spread=0.03); s.hold('strings', 14.5, 16.9, 55, 60); s.low('bass', 14.5, 16.9, 60)
    s.hold('pad', 17, 20.2, 57, 42)
    s.add('piano', 17.6, 2.6, 69, 54); s.add('piano', 18.3, 2.2, 76, 50)  # two commits, two notes
    s.run('piano', 20.2, 28.6, e, [0, 2, 3, 4, 3, 2], 55, 46, 0.9, rise=10); s.hold('strings', 20.2, 28.7, 55, 46); s.low('bass', 20.2, 28.6, 58)
    s.run('vibes', 24.7, 28.6, 2 * e, [4, 3, 5, 4], 60, 40, 1.3)
    s.hold('piano', 28.75, 31.9, 55, 66, spread=0.06); s.hold('strings', 28.75, 31.8, 55, 54); s.low('bass', 28.75, 31.8, 64)
    for i, n in enumerate([67, 74, 79]):
        s.add('piano', 29.6 + i * 0.5, 2, n, 48)
    return s


SONGS = {'launch': launch, 'handoff': handoff, 'research': research}
