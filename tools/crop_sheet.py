#!/usr/bin/env python3
"""crop_sheet.py - trim gutters from 2x2 4:3 image sheets and export panels.

Usage:
  crop_sheet.py sheet  SHEET OUTDIR NAME1 NAME2 NAME3 NAME4 [--width 576] [--q 80]
      Split a 2x2 sheet into 4 panels (UL, UR, LL, LR). Names may be '-' to skip.
  crop_sheet.py quad   SHEET {ul,ur,ll,lr} OUT [--width 480] [--q 82] [--no43]
      Export one quadrant.
  crop_sheet.py whole  IMAGE OUT [--width 960] [--q 82] [--no43]
      Resize an entire image (no split).
  crop_sheet.py contact OUT --width 1400 --cols 4 FILE...
      Contact sheet; filenames printed in the margin under each thumbnail only.
"""
import argparse, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageStat

def _line_std(img, axis, idx):
    w, h = img.size
    box = (idx, 0, idx + 1, h) if axis == 'x' else (0, idx, w, idx + 1)
    st = ImageStat.Stat(img.crop(box).convert('L'))
    return st.stddev[0], st.mean[0]

def find_split(img, axis):
    """Find the gutter centre near the middle (lowest-variance line within +-10%)."""
    n = img.size[0] if axis == 'x' else img.size[1]
    mid = n // 2
    best = (1e9, mid)
    for i in range(int(n * 0.40), int(n * 0.60)):
        s, _ = _line_std(img, axis, i)
        s += abs(i - mid) * 0.02  # mild bias toward exact centre
        if s < best[0]:
            best = (s, i)
    return best[1], best[0]

def find_edge(img, axis, lo=0.30, hi=0.70):
    """Find a hard panel seam (largest mean abs difference between adjacent lines)."""
    from PIL import ImageChops
    g = img.convert('L')
    w, h = g.size
    n = w if axis == 'x' else h
    best = (0.0, n // 2)
    for i in range(int(n * lo), int(n * hi)):
        a = g.crop((i, 0, i + 1, h) if axis == 'x' else (0, i, w, i + 1))
        b = g.crop((i + 1, 0, i + 2, h) if axis == 'x' else (0, i + 1, w, i + 2))
        d = ImageStat.Stat(ImageChops.difference(a, b)).mean[0]
        if d > best[0]:
            best = (d, i)
    return best[1], best[0]

def pick_split(img, axis, gutter_max=15.0, edge_min=18.0):
    n = img.size[0] if axis == 'x' else img.size[1]
    i, s = find_split(img, axis)
    if s <= gutter_max:
        return i
    j, d = find_edge(img, axis)
    if d >= edge_min:
        return j
    return n // 2

def trim_uniform(img, thresh=9.0, maxfrac=0.08):
    """Trim near-uniform border strips (gutters / sheet margins)."""
    w, h = img.size
    lim_x, lim_y = int(w * maxfrac), int(h * maxfrac)
    l = 0
    while l < lim_x and _line_std(img, 'x', l)[0] < thresh: l += 1
    r = w - 1
    while w - 1 - r < lim_x and _line_std(img, 'x', r)[0] < thresh: r -= 1
    t = 0
    while t < lim_y and _line_std(img, 'y', t)[0] < thresh: t += 1
    b = h - 1
    while h - 1 - b < lim_y and _line_std(img, 'y', b)[0] < thresh: b -= 1
    # small safety inset to kill anti-aliased gutter edges
    inset = 2
    return img.crop((l + inset, t + inset, r + 1 - inset, b + 1 - inset))

def to_43(img, vbias=0.5):
    w, h = img.size
    if w / h > 4 / 3:
        nw = int(round(h * 4 / 3)); x = (w - nw) // 2
        return img.crop((x, 0, x + nw, h))
    nh = int(round(w * 3 / 4)); y = int((h - nh) * vbias)
    return img.crop((0, y, w, y + nh))

def quadrants(img, gutter_max=15.0):
    img = img.convert('RGB')
    img = trim_uniform(img, maxfrac=0.04)
    w, h = img.size
    sx = pick_split(img, 'x')
    out = {}
    for side, (x0, x1) in (('l', (0, sx)), ('r', (sx + 1, w))):
        half = img.crop((x0, 0, x1, h))
        sy = pick_split(half, 'y')
        out['u' + side] = trim_uniform(half.crop((0, 0, half.size[0], sy)))
        out['l' + side] = trim_uniform(half.crop((0, sy + 1, half.size[0], h)))
    return out

def save(img, out, width, q, force43=True, vbias=0.5):
    if force43: img = to_43(img, vbias)
    h = (width * 3) // 4 if force43 else int(round(img.size[1] * width / img.size[0]))
    img = img.resize((width, h), Image.LANCZOS)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    img.save(out, 'JPEG', quality=q, optimize=True, progressive=True)
    print(f"{out}\t{img.size[0]}x{img.size[1]}\t{os.path.getsize(out)//1024} KB")

def contact(out, files, width=1400, cols=4, q=85):
    pad, label_h = 10, 22
    tw = (width - pad * (cols + 1)) // cols
    th = int(tw * 3 / 4)
    rows = (len(files) + cols - 1) // cols
    H = pad + rows * (th + label_h + pad)
    sheet = Image.new('RGB', (width, H), (24, 26, 32))
    d = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14)
    except Exception:
        font = ImageFont.load_default()
    for i, f in enumerate(files):
        r, c = divmod(i, cols)
        x = pad + c * (tw + pad); y = pad + r * (th + label_h + pad)
        im = Image.open(f).convert('RGB'); im = to_43(im).resize((tw, th), Image.LANCZOS)
        sheet.paste(im, (x, y))
        d.text((x + 2, y + th + 3), os.path.basename(f), fill=(230, 230, 230), font=font)
    sheet.save(out, 'JPEG', quality=q, optimize=True)
    print(f"{out}\t{sheet.size[0]}x{sheet.size[1]}\t{os.path.getsize(out)//1024} KB")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('mode', choices=['sheet', 'quad', 'whole', 'contact'])
    ap.add_argument('args', nargs='+')
    ap.add_argument('--width', type=int)
    ap.add_argument('--q', type=int)
    ap.add_argument('--cols', type=int, default=4)
    ap.add_argument('--no43', action='store_true')
    ap.add_argument('--vbias', type=float, default=0.5, help='0=keep top, 0.5=centre, 1=keep bottom (when cropping tall panels to 4:3)')
    a = ap.parse_args()
    if a.mode == 'sheet':
        sheet, outdir, *names = a.args
        assert len(names) == 4, 'need 4 names (use - to skip)'
        qs = quadrants(Image.open(sheet))
        for k, n in zip(['ul', 'ur', 'll', 'lr'], names):
            if n != '-': save(qs[k], os.path.join(outdir, n), a.width or 576, a.q or 80, not a.no43, a.vbias)
    elif a.mode == 'quad':
        sheet, which, out = a.args
        save(quadrants(Image.open(sheet))[which], out, a.width or 480, a.q or 82, not a.no43, a.vbias)
    elif a.mode == 'whole':
        src, out = a.args
        save(Image.open(src).convert('RGB'), out, a.width or 960, a.q or 82, not a.no43)
    else:
        out, *files = a.args
        contact(out, files, a.width or 1400, a.cols, a.q or 85)

if __name__ == '__main__':
    main()
