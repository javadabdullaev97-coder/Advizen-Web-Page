# Like cut.py, but splits the sheet by an even ROWS×COLS grid and keeps every foreground piece whose centre is
# in the cell as one object (for parts that break into several pieces: pump jack, loose pills).
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as nd
src, outdir, names = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
ROWS, COLS = int(os.environ.get('ROWS', '3')), int(os.environ.get('COLS', '3'))
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
dist = np.sqrt(((255 - im) ** 2).sum(-1))
lab, _ = nd.label(dist < 28)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
fg = nd.binary_opening(~np.isin(lab, list(border)), iterations=1)
edge = nd.binary_dilation(fg, iterations=2) & ~nd.binary_erosion(fg, iterations=2)
alpha = fg.astype(np.float32); alpha[edge] = np.clip(dist[edge] / 40, 0, 1)
comp, n = nd.label(fg)
H, W = fg.shape
# content area: bounding box of all foreground, split evenly
ys, xs = np.where(fg); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
cy = nd.center_of_mass(fg, comp, range(1, n + 1)); sizes = nd.sum(fg, comp, range(1, n + 1))
cells = {}
for i, ((yy, xx), s) in enumerate(zip(cy, sizes)):
    if s < 150: continue
    r = min(ROWS - 1, int((yy - y0) / ((y1 - y0 + 1) / ROWS))); c = min(COLS - 1, int((xx - x0) / ((x1 - x0 + 1) / COLS)))
    cells.setdefault((r, c), []).append(i + 1)
rgba = np.dstack([im, alpha * 255]).astype(np.uint8)
for k, name in enumerate(names):
    ids = cells.get((k // COLS, k % COLS), [])
    if not ids: print(name, 'EMPTY'); continue
    m = np.isin(comp, ids); yy, xx = np.where(m)
    a, b, c_, d = max(0, yy.min() - 4), min(H, yy.max() + 5), max(0, xx.min() - 4), min(W, xx.max() + 5)
    out = rgba[a:b, c_:d].copy(); out[..., 3] = (out[..., 3] * m[a:b, c_:d]).astype(np.uint8)
    Image.fromarray(out).save(f'{outdir}/{name}.png'); print(name, d - c_, b - a, len(ids))
