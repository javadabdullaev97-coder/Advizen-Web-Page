# More procedural SFX for the term reels v2: cartoon hammer on metal, coins, pen scribble, paper tear,
# traffic-light click, bright ding, ice crunch, stamp slam, door creak, cash-register-free.
import numpy as np, wave, sys, os
from scipy.signal import butter, sosfilt
SR = 44100
rng = np.random.default_rng(11)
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
def ring(tt, parts): return sum(a * np.sin(2 * np.pi * fr * tt) * np.exp(-tt / d) for fr, a, d in parts)

# hammer: cartoon "ting!" of a hammer on a steel beam — bright metallic ring with a slight upward bend + knock
tt = t(0.7)
bend = 1 + 0.025 * (1 - np.exp(-tt * 30))
ham = sum(a * np.sin(2 * np.pi * np.cumsum(np.full(len(tt), fr) * bend) / SR) * np.exp(-tt / d) for fr, a, d in [(1320, 1, .22), (2640, .45, .12), (3960, .25, .07), (1980, .3, .15)])
ham += 0.7 * bp(rng.standard_normal(len(tt)), 600, 4000) * env(len(tt), 0.0002, 0.006)
ham += 0.4 * np.sin(2 * np.pi * 180 * tt) * env(len(tt), 0.0005, 0.02)
save('hammer', ham * env(len(tt), 0.0002, 1), 0.55)

# stamp: rubber stamp slam (low thump + paper slap)
tt = t(0.35); f = 160 * np.exp(-tt * 14) + 60
st_ = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.0008, 0.06)
st_ += 0.5 * bp(rng.standard_normal(len(tt)), 900, 5000) * env(len(tt), 0.0003, 0.012)
save('stamp', st_, 0.75)

# ding: bright bell for a found flag / an answer
tt = t(0.9)
save('ding', ring(tt, [(1760, 1, .35), (3520, .35, .2), (5280, .15, .1), (2637, .25, .25)]) * env(len(tt), 0.0005, 1), 0.4)

# click: traffic light / switch
tt = t(0.06)
cl = bp(rng.standard_normal(len(tt)), 1500, 7000) * env(len(tt), 0.0002, 0.004) + 0.5 * np.sin(2 * np.pi * 900 * tt) * env(len(tt), 0.0003, 0.008)
save('click', cl, 0.5)

# coins: a few coins dropping into a pile
n = int(SR * 0.9); co = np.zeros(n)
for k in range(7):
    p = int(SR * (k * 0.09 + rng.uniform(0, 0.03))); tt = t(0.35)
    fr = rng.uniform(3200, 5200)
    c = ring(tt, [(fr, 1, .06), (fr * 1.47, .6, .04), (fr * 2.1, .3, .03)]) * rng.uniform(0.5, 1)
    L = min(len(c), n - p); co[p:p + L] += c[:L]
save('coins', co, 0.4)

# scribble: pen signing (scratchy noise strokes)
n = int(SR * 0.6); sc = np.zeros(n)
for k in range(5):
    p = int(SR * k * 0.11); L = int(SR * 0.09)
    seg = bp(rng.standard_normal(L), 2500, 8000) * np.sin(np.pi * np.arange(L) / L) ** 2
    sc[p:p + L] += seg[: n - p] * rng.uniform(0.6, 1)
save('scribble', sc, 0.3)

# tear: paper ripping
tt = t(0.45); x = bp(rng.standard_normal(len(tt)), 1200, 6000)
grain = (rng.random(len(tt)) < 0.02).astype(float); grain = lp(grain, 1500) * 30
save('tear', x * (0.4 + np.clip(grain, 0, 1)) * np.sin(np.pi * tt / 0.45) ** 0.7, 0.45)

# ice: freezing crunch + glassy shimmer
tt = t(0.9); x = hp(rng.standard_normal(len(tt)), 2000) * env(len(tt), 0.001, 0.12) * 0.6
for k in range(20):
    p = int(SR * rng.uniform(0, 0.35)); L = int(SR * 0.004)
    x[p:p + L] += hp(rng.standard_normal(L), 4000) * rng.uniform(0.3, 1)
x += 0.3 * ring(tt, [(4100, 1, .3), (6150, .5, .2)])
save('ice', x, 0.5)

# creak: vault door (slow rising sawtooth through a resonant band)
tt = t(0.9); f = 70 + 40 * np.sin(2 * np.pi * 1.3 * tt) + 30 * tt
saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
save('creak', bp(saw, 400, 2500) * np.sin(np.pi * tt / 0.9) ** 1.2, 0.35)

# beep: charger / electronic
tt = t(0.22)
save('beep', np.sin(2 * np.pi * 1480 * tt) * (np.sin(np.pi * tt / 0.22) ** 0.3) * (tt < 0.09) + np.sin(2 * np.pi * 1975 * tt) * (tt > 0.12) * np.sin(np.pi * tt / 0.22) ** 0.3, 0.3)
print('ok')
