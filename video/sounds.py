"""codecratu: song plus small website sounds. python sounds.py song.mp3 start out.wav"""
import subprocess, sys, wave
import numpy as np
SR, D = 48000, 38.0; n = int(SR * D); rng = np.random.default_rng(3)
song = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-stream_loop", "-1", "-ss", sys.argv[2], "-t", str(D), "-i", sys.argv[1], "-af", "loudnorm=I=-15:TP=-2:LRA=7", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32).reshape(-1, 2)[:n].copy()
song = np.pad(song, ((0, n - len(song)), (0, 0))); fx = np.zeros(n)
def add(t, x, v): i = int(t * SR); x = x[:n - i]; fx[i:i + len(x)] += x * v
def noise(d, lo, hi):
    m = int(d * SR); f = np.fft.rfft(rng.standard_normal(m)); q = np.fft.rfftfreq(m, 1 / SR); f[(q < lo) | (q > hi)] = 0; x = np.fft.irfft(f, m); return x / np.abs(x).max()
def bell(f, d=1.2): t = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-6 * t)) * np.exp(-4.2 * t) * np.minimum(1, t * 400)
def whoosh(d, lo=300, hi=3500): x = noise(d, lo, hi); return x * np.sin(np.linspace(0, np.pi, len(x))) ** 2
def click(): x = noise(.03, 1200, 7000); return x * np.exp(-np.arange(len(x)) / SR * 220)
for t in (1.7, 4.4, 7.3, 11.0, 13.2, 16.0, 24.6, 31.0, 31.45, 31.9, 32.35, 34.3): add(t, click(), .5); add(t + .06, click(), .25)
add(1.7, whoosh(1.0), .22); add(4.4, whoosh(1.1), .16); add(7.3, whoosh(1.4), .16); add(11.0, whoosh(1.1), .22); add(13.9, whoosh(1.3, 150, 2000), .22); add(24.7, whoosh(.9, 800, 6000), .14)
for i, f in enumerate((784, 988, 1175, 1568)): add(1.75 + i * .07, bell(f), .09); add(17.8 + i * .08, bell(f), .08); add(32.85 + i * .05, bell(f), .09); add(34.35 + i * .12, bell(f), .07)
for i, f in enumerate((784, 880, 988, 1175)): add(31 + i * .45, bell(f, .6), .07)
add(16.05, noise(1.7, 2500, 9000) * (.5 + .5 * np.sin(np.arange(int(1.7 * SR)) / SR * 2 * np.pi * 5.3)), .045)
t = 25.8
while t < 29.7: add(t, whoosh(.07, 3000, 9000), .05); t += .1 + rng.random() * .05
add(32.76, noise(.12, 60, 500) * np.exp(-np.arange(int(.12 * SR)) / SR * 30), .5)
mix = song * .85 + fx[:, None]; e = np.ones(n); a, z = int(.04 * SR), int(1.4 * SR); e[:a] = np.linspace(0, 1, a); e[-z:] = np.linspace(1, 0, z) ** 1.3
mix = np.tanh(mix * e[:, None] * 1.05) * .89
with wave.open(sys.argv[3], "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
