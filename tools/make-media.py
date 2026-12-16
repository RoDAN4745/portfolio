"""
Makes light, fast-loading copies of the site's pictures and videos.

Run it after adding or replacing anything in assets/work or assets/visuals:
    python tools/make-media.py

Your own files are never changed. The copies go to assets/optimized/ (same folders inside),
and js/media.js lists them, so the site shows the copies. A file that isn't listed there yet
(you added it but haven't run this) is still shown, just from your original, so nothing breaks.

What it makes:
  pictures (.png .jpg .webp)  a WebP copy, at most 2400px wide, plus a 1200px one for phones
                              when the picture is wider than 1500px
  .svg with photos inside     the same SVG with its photos stored as WebP (the drawing stays sharp)
  videos (.mp4 .mov .webm)    a smaller H.264 copy that starts playing sooner; videos in
                              assets/visuals also get a small one for the tiles on the Visuals page
Files that are already small enough are left alone.

Needs Pillow (pip install pillow) and, for videos, imageio-ffmpeg (pip install imageio-ffmpeg)
or ffmpeg on the PATH. Only changed files are redone, so running it again is quick.
"""

import base64, hashlib, io, json, os, re, shutil, subprocess, sys, urllib.parse
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCES = ['assets/work', 'assets/visuals']
OUT = 'assets/optimized'
MANIFEST = 'js/media.js'
VERSION = '1'                # bump to redo every file (after changing the settings below)

FULL_W, SMALL_W, SMALL_FROM = 2400, 1200, 1500
PIC_Q, SMALL_Q, SVG_Q = 84, 80, 82
# video quality: lower = sharper and bigger. Screen recordings (assets/work) keep small text sharp;
# the Visuals pieces are bold graphics that look the same at a stronger setting
WORK_CRF, VISUALS_CRF, TILE_CRF, TILE_SIDE = 24, 28, 30, 400

IMAGES, VIDEOS = ('.png', '.jpg', '.jpeg', '.webp'), ('.mp4', '.mov', '.webm')


def ffmpeg():
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError:
        return shutil.which('ffmpeg')


def rel(p):
    return os.path.relpath(p, ROOT).replace('\\', '/')


def url(path, tag):
    return urllib.parse.quote(path) + '?v=' + tag


def ignored(paths):
    """files git doesn't upload (listed in .gitignore) aren't on the site, so skip them"""
    if not paths:
        return set()
    # sent as bytes: text mode on Windows would add a \r to every line and nothing would match
    r = subprocess.run(['git', 'check-ignore', '--stdin'], cwd=ROOT, input=('\n'.join(paths) + '\n').encode('utf-8'),
                       capture_output=True)
    return set(r.stdout.decode('utf-8').splitlines()) - {''}


def opaque(im):
    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        a = im.convert('RGBA').getchannel('A')
        if a.getextrema()[0] < 255:
            return im.convert('RGBA')
    return im.convert('RGB')


def webp(im, q, try_lossless=True):
    """the smaller of a high-quality WebP and a lossless one (flat graphics are often smaller lossless)"""
    a = io.BytesIO(); im.save(a, 'WEBP', quality=q, method=6, alpha_quality=90)
    best = a.getvalue()
    if try_lossless and im.width * im.height <= 4_500_000:
        b = io.BytesIO(); im.save(b, 'WEBP', lossless=True, method=4)
        if len(b.getvalue()) <= len(best) * 1.15:
            best = b.getvalue()
    return best


def write(path, data):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'wb') as f:
        f.write(data)


def do_picture(src, out_base, tag):
    raw = open(os.path.join(ROOT, src), 'rb').read()
    im = opaque(ImageOps.exif_transpose(Image.open(io.BytesIO(raw))))
    if im.width > FULL_W:
        im = im.resize((FULL_W, round(im.height * FULL_W / im.width)), Image.LANCZOS)
    data = webp(im, PIC_Q)
    ext = '.webp'
    if len(data) >= len(raw) and src.lower().endswith(('.webp', '.jpg', '.jpeg')):
        data, ext = raw, os.path.splitext(src)[1].lower()   # the original is already as small
    entry = {'src': url(out_base + ext, tag), 'w': im.width, 'h': im.height}
    write(out_base + ext, data)
    made = [out_base + ext]
    if im.width > SMALL_FROM:
        sm = im.resize((SMALL_W, round(im.height * SMALL_W / im.width)), Image.LANCZOS)
        write(out_base + '-sm.webp', webp(sm, SMALL_Q))
        entry.update(sm=url(out_base + '-sm.webp', tag), sw=SMALL_W)
        made.append(out_base + '-sm.webp')
    return entry, made, len(raw), sum(os.path.getsize(os.path.join(ROOT, m)) for m in made[:1])


def do_svg(src, out_path, tag):
    text = open(os.path.join(ROOT, src), encoding='utf-8').read()
    before = len(text)

    def swap(m):
        raw = base64.b64decode(m.group(2))
        if len(raw) < 4000:
            return m.group(0)                       # tiny pieces: not worth it
        im = opaque(Image.open(io.BytesIO(raw)))
        data = webp(im, SVG_Q)
        if len(data) >= len(raw) * 0.9:
            return m.group(0)
        return m.group(0).replace(f'data:image/{m.group(1)};base64,{m.group(2)}',
                                  'data:image/webp;base64,' + base64.b64encode(data).decode())

    text = re.sub(r'data:image/(png|jpeg);base64,([A-Za-z0-9+/=\s]+)', swap, text)
    if len(text) >= before * 0.9:
        return None, [], before, before            # no photos worth shrinking: use the original
    write(out_path, text.encode('utf-8'))
    return {'src': url(out_path, tag)}, [out_path], before, len(text)


def has_audio(ff, src):
    info = subprocess.run([ff, '-hide_banner', '-i', os.path.join(ROOT, src)], capture_output=True, text=True,
                          encoding='utf-8', errors='replace').stderr
    m = re.search(r'Audio:.*?(\d+) kb/s', info)
    return bool(m) and int(m.group(1)) > 16        # a 2 kb/s track is silence


def encode(ff, src, dst, crf, scale=None, audio=False):
    full = os.path.join(ROOT, dst)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    cmd = [ff, '-y', '-hide_banner', '-loglevel', 'error', '-i', os.path.join(ROOT, src),
           '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-pix_fmt', 'yuv420p',
           '-movflags', '+faststart']
    if scale:
        cmd += ['-vf', scale]
    cmd += ['-c:a', 'aac', '-b:a', '128k'] if audio else ['-an']
    subprocess.run(cmd + [full], check=True)
    return os.path.getsize(full)


def do_video(ff, src, out_base, tag):
    size = os.path.getsize(os.path.join(ROOT, src))
    entry, made = {}, []
    full = out_base + '.mp4'
    crf = VISUALS_CRF if src.startswith('assets/visuals/') else WORK_CRF
    new = encode(ff, src, full, crf, audio=has_audio(ff, src))
    if new <= size * 0.85:
        entry['src'] = url(full, tag); made.append(full)
    else:
        os.remove(os.path.join(ROOT, full)); new = size
    if src.startswith('assets/visuals/'):
        tile = out_base + '-sm.mp4'
        short = f"scale='if(gt(iw,ih),-2,{TILE_SIDE})':'if(gt(iw,ih),{TILE_SIDE},-2)'"
        encode(ff, src, tile, TILE_CRF, scale=short)
        entry['sm'] = url(tile, tag); made.append(tile)
    return entry, made, size, new


def main():
    old = {}
    mp = os.path.join(ROOT, MANIFEST)
    if os.path.exists(mp):
        body = open(mp, encoding='utf-8').read()
        old = json.loads(body[body.index('{'):body.rindex('}') + 1])
    files = []
    for d in SOURCES:
        for base, _, names in os.walk(os.path.join(ROOT, d)):
            for n in names:
                if n.lower().endswith(IMAGES + VIDEOS + ('.svg',)):
                    files.append(rel(os.path.join(base, n)))
    skip = ignored(files)
    files = sorted(f for f in files if f not in skip)

    ff = None
    media, keep, saved = {}, set(), [0, 0]
    for src in files:
        raw = open(os.path.join(ROOT, src), 'rb').read()
        # the tag changes when the file or the settings for its kind change, so only those are redone
        kind = os.path.splitext(src)[1].lower()
        settings = (f'{FULL_W},{SMALL_W},{SMALL_FROM},{PIC_Q},{SMALL_Q}' if kind in IMAGES else f'{SVG_Q}' if kind == '.svg'
                    else f'{VISUALS_CRF if src.startswith("assets/visuals/") else WORK_CRF},{TILE_CRF},{TILE_SIDE}')
        tag = hashlib.sha1(raw + (VERSION + settings).encode()).hexdigest()[:8]
        out_base = OUT + '/' + os.path.splitext(src[len('assets/'):])[0]
        prev = old.get(src)
        if prev is not None and prev.get('v') == tag and all(
                os.path.exists(os.path.join(ROOT, urllib.parse.unquote(u.split('?')[0])))
                for k, u in prev.items() if k in ('src', 'sm')):
            media[src] = prev
            keep.update(urllib.parse.unquote(u.split('?')[0]) for k, u in prev.items() if k in ('src', 'sm'))
            continue
        ext = os.path.splitext(src)[1].lower()
        if ext in IMAGES:
            entry, made, a, b = do_picture(src, out_base, tag)
        elif ext == '.svg':
            entry, made, a, b = do_svg(src, out_base + '.svg', tag)
        else:
            ff = ff or ffmpeg()
            if not ff:
                print('  skipped (no ffmpeg):', src); continue
            entry, made, a, b = do_video(ff, src, out_base, tag)
        keep.update(made)
        entry = dict(entry or {}, v=tag)
        media[src] = entry
        saved[0] += a; saved[1] += b
        print(f'  {src}: {a // 1024} KB -> {b // 1024} KB')

    # remove copies of files that are gone or changed
    for base, _, names in os.walk(os.path.join(ROOT, OUT)):
        for n in names:
            p = rel(os.path.join(base, n))
            if p not in keep:
                os.remove(os.path.join(ROOT, p))
    for base, dirs, _ in sorted(os.walk(os.path.join(ROOT, OUT)), key=lambda t: -len(t[0])):
        if not os.listdir(base):
            os.rmdir(base)

    with open(mp, 'w', encoding='utf-8', newline='\n') as f:
        f.write('// Made by tools/make-media.py: the light copies of the pictures and videos, by original file.\n'
                '// Do not edit; run  python tools/make-media.py  after adding or replacing a file.\n'
                'window.MEDIA = ')
        json.dump(media, f, ensure_ascii=False, indent=1)
        f.write(';\n')
    if saved[0]:
        print(f'done: {saved[0] // 1024} KB -> {saved[1] // 1024} KB for the files redone')
    else:
        print('done: nothing changed')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
