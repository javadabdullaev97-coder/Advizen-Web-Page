# Cut a Gemini sprite sheet into parts by an even ROWS×COLS grid, with:
#  - background = colour sampled from the sheet corners (white or a chroma green), flood-filled from the borders;
#  - holes: enclosed patches of the background colour inside an object (railings, chair arms, lattices) made transparent;
#  - green spill removed on edges when the background is a chroma colour.
# usage: ROWS=3 COLS=3 python cut2.py sheet.jpg outdir name1,name2,... [keep-holes-names]
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as nd
src, outdir, names = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
keep = set(sys.argv[4].split(',')) if len(sys.argv) > 4 else set()
ROWS, COLS = int(os.environ.get('ROWS', '3')), int(os.environ.get('COLS', '3'))
TOL = float(os.environ.get('TOL', '28')); HOLE = float(os.environ.get('HOLE', '14'))
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
H, W, _ = im.shape
c = np.concatenate([im[:8, :8].reshape(-1, 3), im[:8, -8:].reshape(-1, 3), im[-8:, :8].reshape(-1, 3), im[-8:, -8:].reshape(-1, 3)])
bgc = np.median(c, 0); chroma = bgc[1] - max(bgc[0], bgc[2]) > 60
dist = np.sqrt(((im - bgc) ** 2).sum(-1))
lab, _ = nd.label(dist < TOL)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
fg = nd.binary_opening(~np.isin(lab, list(border)), iterations=1)
comp, n = nd.label(fg)
ys, xs = np.where(fg); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
cy = nd.center_of_mass(fg, comp, range(1, n + 1)); sizes = nd.sum(fg, comp, range(1, n + 1))
cells = {}
for i, ((yy, xx), s) in enumerate(zip(cy, sizes)):
    if s < 150: continue
    r = min(ROWS - 1, int((yy - y0) / ((y1 - y0 + 1) / ROWS))); cc = min(COLS - 1, int((xx - x0) / ((x1 - x0 + 1) / COLS)))
    cells.setdefault((r, cc), []).append(i + 1)
for k, name in enumerate(names):
    ids = cells.get((k // COLS, k % COLS), [])
    if not ids: print(name, 'EMPTY'); continue
    m = np.isin(comp, ids)
    if name not in keep:
        # enclosed background-coloured patches inside the object
        inner = (dist < HOLE) & m
        hl, hn = nd.label(inner)
        if hn:
            hs = nd.sum(inner, hl, range(1, hn + 1))
            big = np.isin(hl, [j + 1 for j, s in enumerate(hs) if s >= 40])
            m = m & ~big
    yy, xx = np.where(m)
    a, b, c_, d = max(0, yy.min() - 4), min(H, yy.max() + 5), max(0, xx.min() - 4), min(W, xx.max() + 5)
    mm = m[a:b, c_:d]; px = im[a:b, c_:d].copy(); dd = dist[a:b, c_:d]
    if chroma: mm = nd.binary_erosion(mm, iterations=1)
    alpha = mm.astype(np.float32)
    edge = nd.binary_dilation(mm, iterations=2) & ~nd.binary_erosion(mm, iterations=2)
    alpha[edge] = np.clip((dd[edge] - 40) / 140, 0, 1) if chroma else np.clip(dd[edge] / 40, 0, 1)
    alpha = alpha * nd.binary_dilation(mm, iterations=1)
    if chroma:  # despill: cap green at the mean of red and blue near the edge, everywhere a little
        band = nd.binary_dilation(~mm, iterations=7) & nd.binary_dilation(mm, iterations=1)
        g = px[..., 1]; r, b = px[..., 0], px[..., 2]
        px[..., 1] = np.where(band, np.minimum(g, (r + b) / 2 + 6), np.minimum(g, np.maximum(r, b) + 10))
    out = np.dstack([px, alpha * 255]).astype(np.uint8)
    Image.fromarray(out).save(f'{outdir}/{name}.png'); print(name, out.shape[1], out.shape[0], len(ids))
