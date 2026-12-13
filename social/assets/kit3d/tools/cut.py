# Cut objects off a Gemini sprite sheet on white: flood-fill the background from the borders,
# soften the edge, split into connected objects, save each as a transparent PNG.
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
src, outdir, names = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
# objects with see-through structure (lattice masts): also punch out enclosed white cells
holes = set(sys.argv[4].split(',')) if len(sys.argv) > 4 else set()
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
dist = np.sqrt(((255 - im) ** 2).sum(-1))           # distance from pure white
near = dist < 28                                     # background candidates
lab, _ = nd.label(near)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(border))
fg = ~bg
fg = nd.binary_opening(fg, iterations=1)
# soft alpha: inside = 1, fade over ~2px using distance from white near the edge
edge = nd.binary_dilation(fg, iterations=2) & ~nd.binary_erosion(fg, iterations=2)
alpha = fg.astype(np.float32)
alpha[edge] = np.clip(dist[edge] / 40, 0, 1)
objs, n = nd.label(nd.binary_dilation(fg, iterations=6))
sl = nd.find_objects(objs)
items = [(s, (s[0].start + s[0].stop) / 2, (s[1].start + s[1].stop) / 2) for s in sl if (s[0].stop - s[0].start) * (s[1].stop - s[1].start) > 3000]
rows = sorted(items, key=lambda t: t[1])
h = im.shape[0]
import os
ROWS = int(os.environ.get('ROWS', '2'))
grid = sorted(items, key=lambda t: (int(t[1] // (h / ROWS)), t[2]))  # row-major
flat = dist < 22                                        # nearly pure white, flat
hl, _ = nd.label(flat)
sizes = nd.sum(np.ones_like(hl), hl, index=np.arange(hl.max() + 1))
enclosed = (sizes[hl] >= 12) & flat & fg
for (s, _, _), name in zip(grid, names):
    if name in holes:
        cell = np.zeros_like(fg); cell[s] = True
        kill = enclosed & cell
        grow = nd.binary_dilation(kill, iterations=1) & ~kill & cell
        alpha[kill] = 0
        alpha[grow] = np.minimum(alpha[grow], np.clip(dist[grow] / 40, 0, 1))
rgba = np.dstack([im, alpha * 255]).astype(np.uint8)
for (s, _, _), name in zip(grid, names):
    pad = 4
    y0, y1 = max(0, s[0].start - pad), min(h, s[0].stop + pad)
    x0, x1 = max(0, s[1].start - pad), min(im.shape[1], s[1].stop + pad)
    Image.fromarray(rgba[y0:y1, x0:x1]).save(f'{outdir}/{name}.png')
    print(name, x1 - x0, y1 - y0)
print('objects found:', len(items))
