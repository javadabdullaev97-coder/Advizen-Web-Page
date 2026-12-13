# Procedural sound effects for the M&A reels (no samples, no licences).
import numpy as np, wave, sys, os
from scipy.signal import butter, sosfilt
SR = 44100
rng = np.random.default_rng(7)
OUT = sys.argv[1]

def t(d): return np.arange(int(SR * d)) / SR
def env(n, a=0.002, r=0.1):
    x = np.arange(n) / SR
    return np.minimum(1, x / max(a, 1e-4)) * np.exp(-x / r)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'highpass', fs=SR, output='sos'), x)
def save(name, x, gain=0.8):
    x = x / (np.max(np.abs(x)) + 1e-9) * gain
    st = np.stack([x, x], 1)
    with wave.open(os.path.join(OUT, name + '.wav'), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())

# pop: something appears (short bubble with upward pitch)
tt = t(0.12); f = 380 + 900 * (tt / 0.12) ** 0.6
pop = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.001, 0.03)
save('pop', pop, 0.55)

# bubble: softer, rounder, for small items
tt = t(0.16); f = 260 + 520 * (tt / 0.16)
bub = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.004, 0.045)
save('bubble', lp(bub, 3000), 0.5)

# tick: one key of typing
tt = t(0.04)
tick = bp(rng.standard_normal(len(tt)), 1800, 6000) * env(len(tt), 0.0005, 0.006) + 0.3 * np.sin(2 * np.pi * 3200 * tt) * env(len(tt), 0.0005, 0.004)
save('tick', tick, 0.4)

# type: a burst of keys for a line of text (0.5 s)
n = int(SR * 0.55); typ = np.zeros(n)
for k in range(9):
    p = int(SR * (k * 0.055 + rng.uniform(0, 0.015)))
    seg = tick[: min(len(tick), n - p)] * rng.uniform(0.6, 1.0)
    typ[p:p + len(seg)] += seg
save('type', typ, 0.45)

# glass tink: object lands on glass (inharmonic partials)
tt = t(0.6)
tink = sum(a * np.sin(2 * np.pi * fr * tt) * np.exp(-tt / d) for fr, a, d in [(2350, 1, .12), (3710, .6, .08), (5230, .35, .05), (1480, .4, .2)])
tink *= env(len(tt), 0.0005, 1)
save('tink', tink, 0.35)

# thud: weight landing (low body + tiny click)
tt = t(0.3); f = 120 * np.exp(-tt * 9) + 55
thud = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.001, 0.07)
thud += 0.25 * hp(rng.standard_normal(len(tt)), 2000) * env(len(tt), 0.0005, 0.004)
save('thud', lp(thud, 5000), 0.7)

# drop: thud + glass tink (cube or ball lands in the aquarium)
m = max(len(thud), len(tink)); drop = np.zeros(m)
drop[:len(thud)] += thud / np.max(np.abs(thud)) * 0.8
drop[:len(tink)] += tink / np.max(np.abs(tink)) * 0.35
save('drop', drop, 0.65)

# whoosh: transitions (filtered noise swell)
tt = t(0.45); x = rng.standard_normal(len(tt))
sh = np.sin(np.pi * np.clip(tt / 0.45, 0, 1)) ** 2
wh = bp(x, 500, 4000) * sh
save('whoosh', wh, 0.4)

# slide: glass pane sliding down + clink
tt = t(0.5); x = bp(rng.standard_normal(len(tt)), 2500, 7000) * np.sin(np.pi * tt / 0.5) ** 1.5 * 0.3
cl = np.zeros(len(tt)); cl[int(SR * .33): int(SR * .33) + len(tink)] = tink[: len(tt) - int(SR * .33)]
save('slide', x + cl / np.max(np.abs(cl)) * 0.5, 0.45)

# crack: glass splits (sharp noise burst + crackle + ring)
tt = t(0.8); x = rng.standard_normal(len(tt))
cr = hp(x, 1500) * env(len(tt), 0.0003, 0.03)
for k in range(14):
    p = int(SR * rng.uniform(0.01, 0.25)); L = int(SR * 0.006)
    cr[p:p + L] += hp(rng.standard_normal(L), 3000) * rng.uniform(0.3, 0.9) * np.exp(-p / SR / 0.15)
cr += 0.25 * tink[: len(tt)] / np.max(np.abs(tink)) if len(tink) >= len(tt) else 0
low = np.sin(2 * np.pi * 70 * tt) * env(len(tt), 0.001, 0.08) * 0.5
save('crack', cr + low, 0.75)

# clank: metal coupling (inharmonic, short)
tt = t(0.5)
clank = sum(a * np.sin(2 * np.pi * fr * tt) * np.exp(-tt / d) for fr, a, d in [(620, 1, .09), (1130, .7, .07), (1870, .5, .05), (2790, .3, .03)])
clank = clank * env(len(tt), 0.0005, 1) + 0.6 * bp(rng.standard_normal(len(tt)), 800, 5000) * env(len(tt), 0.0003, 0.01)
clank[:len(thud) if len(thud) < len(tt) else len(tt)] += 0.5 * thud[:len(tt)] / np.max(np.abs(thud))
save('clank', clank, 0.6)

# rumble: train rolling (low noise + rail clicks), 1.6 s with fades
tt = t(1.6); x = lp(rng.standard_normal(len(tt)), 180, 4) * 3
for k in range(6):
    p = int(SR * (0.12 + k * 0.24))
    for off in (0, int(SR * 0.07)):
        L = int(SR * 0.03); s = p + off
        if s + L < len(x): x[s:s + L] += bp(rng.standard_normal(L), 300, 2500) * np.exp(-np.arange(L) / SR / 0.008) * 0.8
fade = np.minimum(1, tt / 0.25) * np.minimum(1, (1.6 - tt) / 0.4)
save('rumble', x * fade, 0.55)

# hiss: brake release / air
tt = t(0.6); x = hp(rng.standard_normal(len(tt)), 3000) * np.exp(-tt / 0.25) * np.minimum(1, tt / 0.02)
save('hiss', x, 0.3)
print('ok')
