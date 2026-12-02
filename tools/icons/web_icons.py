#!/usr/bin/env python3
"""Incision web icons – build and validate a site's favicon package (standard: INCISION_ENGINEERING_STANDARDS.md §4).

Canonical copy: github.com/jasnos/incision, tools/icons/ – every Incision repo carries an identical copy.
Python standard library only; run it with `python3 -I`.

    python3 -I tools/icons/web_icons.py build              render + pack + sync + check (macOS, needs swift)
    python3 -I tools/icons/web_icons.py check              validate files, ICO, PNG pixels, SVG, manifest, <head>
    python3 -I tools/icons/web_icons.py check-live URL…    validate a deployment over HTTP (status, MIME, bytes, 404s)

The site is ./site when the repo has one, otherwise the repo root. Its only hand-edited input is favicon.svg:
the logo tile – the brand mark on its rounded tile, transparent outside the rounding (Safari draws a light backing
behind square, edge-to-edge dark favicons; see the standard §6). Everything else is derived:

    favicon.ico            16, 32, 48 px, 32-bit, PNG-compressed
    favicon-16x16.png      favicon-32x32.png
    apple-touch-icon.png   180 px
    icon-192x192.png       icon-512x512.png       web app manifest ("purpose": "any", not maskable)
    site.webmanifest       "icons" rewritten; every other key is left as written
    every page's <head>    one identical icon block between <!-- web-icons --> markers

Every URL in the block and the manifest carries ?v=<hash of the icon files>, so a changed icon is a new URL
for every browser cache, while /favicon.ico itself stays at its classic, unversioned address.
"""
import hashlib, json, pathlib, re, struct, subprocess, sys, tempfile, urllib.error, urllib.request, zlib
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parents[2]
SITE = ROOT / "site" if (ROOT / "site" / "index.html").exists() else ROOT
RASTERS = {"favicon-16x16.png": 16, "favicon-32x32.png": 32, "apple-touch-icon.png": 180,
           "icon-192x192.png": 192, "icon-512x512.png": 512}
ICO_SIZES = (16, 32, 48)
ICON_FILES = ["favicon.ico", "favicon.svg", *RASTERS]
SVG_MAX_BYTES = 4096
PNG_SIG = b"\x89PNG\r\n\x1a\n"
KEEP_CHUNKS = (b"IHDR", b"sRGB", b"IDAT", b"IEND")
SKIP_DIRS = {"tools", "node_modules", "build"}
MIME = {".ico": ("image/vnd.microsoft.icon", "image/x-icon"), ".svg": ("image/svg+xml",), ".png": ("image/png",),
        ".webmanifest": ("application/manifest+json",)}
LINK_RE = re.compile(r'[ \t]*<link\b[^>]*\brel=["\'](?:shortcut icon|icon|apple-touch-icon(?:-precomposed)?|mask-icon|'
                     r'manifest)["\'][^>]*>[ \t]*\n?', re.I)
BLOCK_RE = re.compile(r'[ \t]*<!-- web-icons\b.*?<!-- /web-icons -->[ \t]*\n?', re.S)


# ---------------------------------------------------------------- PNG / ICO
def chunks(data):
    if data[:8] != PNG_SIG:
        raise ValueError("not a PNG")
    pos = 8
    while pos < len(data):
        if pos + 12 > len(data):
            raise ValueError("truncated chunk")
        (length,) = struct.unpack(">I", data[pos:pos + 4])
        typ, body = data[pos + 4:pos + 8], data[pos + 8:pos + 8 + length]
        (crc,) = struct.unpack(">I", data[pos + 8 + length:pos + 12 + length])
        if len(body) != length or zlib.crc32(typ + body) != crc:
            raise ValueError(f"bad CRC or length in {typ!r}")
        yield typ, body
        pos += 12 + length
        if typ == b"IEND":
            return
    raise ValueError("no IEND")


def chunk(typ, body):
    return struct.pack(">I", len(body)) + typ + body + struct.pack(">I", zlib.crc32(typ + body))


def normalise_png(data):
    """Keeps IHDR/IDAT/IEND, states sRGB, drops metadata (EXIF, pHYs, gAMA, cHRM, iCCP, text, time) and
    recompresses at zlib level 9 – deterministic bytes, the smallest file without touching a pixel."""
    parts = list(chunks(data))
    ihdr = next(b for t, b in parts if t == b"IHDR")
    idat = zlib.decompress(b"".join(b for t, b in parts if t == b"IDAT"))
    return PNG_SIG + chunk(b"IHDR", ihdr) + chunk(b"sRGB", b"\x00") + chunk(b"IDAT", zlib.compress(idat, 9)) + chunk(b"IEND", b"")


def decode_png(data):
    """Returns (width, height, rgba bytes, chunk types). 8-bit RGBA/RGB, non-interlaced – what render.swift writes."""
    parts = list(chunks(data))
    w, h, depth, ctype, _, _, interlace = struct.unpack(">IIBBBBB", next(b for t, b in parts if t == b"IHDR"))
    if depth != 8 or ctype not in (2, 6) or interlace:
        raise ValueError(f"expected 8-bit RGB(A), non-interlaced (depth={depth} type={ctype} interlace={interlace})")
    ch = 4 if ctype == 6 else 3
    raw, stride = zlib.decompress(b"".join(b for t, b in parts if t == b"IDAT")), w * ch
    if len(raw) != h * (stride + 1):
        raise ValueError("pixel data has the wrong length")
    out, prev = bytearray(), bytearray(stride)
    for y in range(h):
        f, line = raw[y * (stride + 1)], bytearray(raw[y * (stride + 1) + 1:(y + 1) * (stride + 1)])
        for x in range(stride):
            a = line[x - ch] if x >= ch else 0
            b, c = prev[x], prev[x - ch] if x >= ch else 0
            if f == 1: line[x] = (line[x] + a) & 255
            elif f == 2: line[x] = (line[x] + b) & 255
            elif f == 3: line[x] = (line[x] + (a + b) // 2) & 255
            elif f == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                line[x] = (line[x] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
            elif f != 0:
                raise ValueError(f"bad filter {f}")
        out += line if ch == 4 else b"".join(bytes(line[i:i + 3]) + b"\xff" for i in range(0, stride, 3))
        prev = line
    return w, h, bytes(out), [t.decode() for t, _ in parts]


def make_ico(pngs):
    header, offset, entries = struct.pack("<HHH", 0, 1, len(pngs)), 6 + 16 * len(pngs), b""
    for px, blob in pngs:
        entries += struct.pack("<BBBBHHII", px % 256, px % 256, 0, 0, 1, 32, len(blob), offset)
        offset += len(blob)
    return header + entries + b"".join(blob for _, blob in pngs)


def read_ico(data):
    reserved, typ, count = struct.unpack("<HHH", data[:6])
    if reserved != 0 or typ != 1 or count == 0:
        raise ValueError(f"not an icon file (reserved={reserved} type={typ} count={count})")
    images, spans = [], []
    for i in range(count):
        w, h, colors, res, planes, bpp, length, offset = struct.unpack("<BBBBHHII", data[6 + 16 * i:22 + 16 * i])
        if offset < 6 + 16 * count or offset + length > len(data):
            raise ValueError(f"entry {i} points outside the file")
        spans.append((offset, offset + length))
        images.append((w or 256, h or 256, bpp, planes, data[offset:offset + length]))
    spans.sort()
    if any(a[1] > b[0] for a, b in zip(spans, spans[1:])):
        raise ValueError("entries overlap")
    return images


# ---------------------------------------------------------------- build
def version():
    digest = hashlib.sha256()
    for name in ICON_FILES:
        digest.update(name.encode() + b"\0" + (SITE / name).read_bytes())
    return digest.hexdigest()[:10]


def head_block(v):
    return (f'<!-- web-icons: written by tools/icons/web_icons.py – do not edit by hand -->\n'
            f'<link rel="icon" href="/favicon.ico?v={v}" sizes="16x16 32x32 48x48">\n'
            f'<link rel="icon" href="/favicon-16x16.png?v={v}" type="image/png" sizes="16x16">\n'
            f'<link rel="icon" href="/favicon-32x32.png?v={v}" type="image/png" sizes="32x32">\n'
            f'<link rel="icon" href="/favicon.svg?v={v}" type="image/svg+xml" sizes="any">\n'
            f'<link rel="apple-touch-icon" href="/apple-touch-icon.png?v={v}" sizes="180x180">\n'
            f'<link rel="manifest" href="/site.webmanifest">\n'
            f'<!-- /web-icons -->\n')


def manifest_icons(v):
    return [{"src": f"/icon-192x192.png?v={v}", "sizes": "192x192", "type": "image/png", "purpose": "any"},
            {"src": f"/icon-512x512.png?v={v}", "sizes": "512x512", "type": "image/png", "purpose": "any"},
            {"src": f"/favicon.svg?v={v}", "sizes": "any", "type": "image/svg+xml", "purpose": "any"}]


def dump_manifest(data):
    lines = []
    for key, value in data.items():
        if key == "icons":
            items = ",\n".join("    " + json.dumps(i, ensure_ascii=False) for i in value)
            lines.append(f'  "icons": [\n{items}\n  ]')
        else:
            lines.append(f"  {json.dumps(key)}: {json.dumps(value, ensure_ascii=False)}")
    return "{\n" + ",\n".join(lines) + "\n}\n"


def pages():
    for path in sorted(SITE.rglob("*.html")):
        rel = path.relative_to(SITE).parts
        if not any(p.startswith(".") or p in SKIP_DIRS for p in rel[:-1]):
            yield path


def split_head(text):
    m = re.search(r"<head\b[^>]*>(.*?)</head>", text, re.S | re.I)
    if not m:
        raise ValueError("no <head>")
    return m.start(1), m.end(1)


def build():
    svg = SITE / "favicon.svg"
    if not svg.exists():
        sys.exit(f"✗ {svg.relative_to(ROOT)} is missing – it is the source of every web icon")
    with tempfile.TemporaryDirectory() as tmp:
        sizes = sorted(set(RASTERS.values()) | set(ICO_SIZES))
        subprocess.run(["swift", str(ROOT / "tools/icons/render.swift"), str(svg), tmp, *map(str, sizes)], check=True)
        png = {px: normalise_png((pathlib.Path(tmp) / f"{px}.png").read_bytes()) for px in sizes}
    for name, px in RASTERS.items():
        (SITE / name).write_bytes(png[px])
    (SITE / "favicon.ico").write_bytes(make_ico([(px, png[px]) for px in ICO_SIZES]))
    sync()


def sync():
    v = version()
    block = head_block(v)
    for page in pages():
        text = page.read_text(encoding="utf-8")
        start, end = split_head(text)
        head = text[start:end]
        first = min([m.start() for m in (BLOCK_RE.search(head), LINK_RE.search(head)) if m], default=None)
        stripped = LINK_RE.sub("", BLOCK_RE.sub("", head))
        # The block goes where the first icon tag was (nothing before it is removed), or at the end of <head>.
        new_head = stripped.rstrip("\n") + "\n" + block if first is None else stripped[:first] + block + stripped[first:]
        if new_head != head:
            page.write_text(text[:start] + new_head + text[end:], encoding="utf-8")
    manifest = SITE / "site.webmanifest"
    data = json.loads(manifest.read_text(encoding="utf-8"))
    data["icons"] = manifest_icons(v)
    manifest.write_text(dump_manifest(data), encoding="utf-8")
    print(f"✓ icons v={v}: {', '.join(ICON_FILES)}, site.webmanifest, {sum(1 for _ in pages())} pages")


# ---------------------------------------------------------------- check
def background(data):
    """The fill of favicon.svg's background <rect> as (r, g, b), if it is a #rrggbb colour."""
    try:
        rect = next(el for el in ET.fromstring(data) if el.tag.split("}")[-1] not in ("defs", "title", "desc", "metadata"))
    except (ET.ParseError, StopIteration):
        return None
    m = re.fullmatch(r"#([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})", rect.get("fill", ""))
    return tuple(int(c, 16) for c in m.groups()) if m else None


def check_svg(data, errors):
    if len(data) > SVG_MAX_BYTES:
        errors.append(f"favicon.svg: {len(data)} B, keep it under {SVG_MAX_BYTES} B")
    try:
        root = ET.fromstring(data)
    except ET.ParseError as e:
        return errors.append(f"favicon.svg: not well-formed XML ({e})")
    if root.tag != "{http://www.w3.org/2000/svg}svg":
        errors.append("favicon.svg: root element is not <svg> in the SVG namespace")
    box = (root.get("viewBox") or "").replace(",", " ").split()
    w, h = root.get("width"), root.get("height")
    if len(box) != 4 or box[0:2] != ["0", "0"] or box[2] != box[3]:
        errors.append(f"favicon.svg: viewBox must be a square starting at 0 0 (is {root.get('viewBox')!r})")
    if not (w and h and w == h and re.fullmatch(r"\d+(\.\d+)?(px)?", w)):
        errors.append(f"favicon.svg: needs explicit, equal width and height (width={w!r} height={h!r})")
    for el in root.iter():
        tag = el.tag.split("}")[-1]
        if tag in ("image", "script", "foreignObject", "text", "textPath", "font", "font-face"):
            errors.append(f"favicon.svg: <{tag}> is not allowed (bitmaps, fonts and scripts depend on the renderer)")
        if tag == "style" and re.search(r"@import|@font-face|url\(\s*['\"]?(?!#)", el.text or ""):
            errors.append("favicon.svg: <style> may not import stylesheets, fonts or external url()s")
        for attr, value in el.attrib.items():
            if attr.split("}")[-1] == "href" and not value.startswith("#"):
                errors.append(f"favicon.svg: external reference {value!r}")
            for ref in re.findall(r"url\(\s*['\"]?([^)'\"]*)", value):
                if not ref.startswith("#"):
                    errors.append(f"favicon.svg: external url({ref})")
    shapes = [el for el in root if el.tag.split("}")[-1] not in ("defs", "title", "desc", "metadata")]
    bg = shapes[0] if shapes else None
    if len(box) == 4 and (bg is None or bg.tag.split("}")[-1] != "rect" or bg.get("x", "0") != "0" or bg.get("y", "0") != "0"
                          or bg.get("width") != box[2] or bg.get("height") != box[3] or not float(bg.get("rx") or 0)
                          or bg.get("opacity") or bg.get("fill-opacity") or bg.get("fill") in (None, "none", "transparent")):
        errors.append("favicon.svg: the first shape must be the full-size, opaque, rounded (rx) background tile <rect>")


def check():
    errors = []
    for name in ICON_FILES + ["site.webmanifest"]:
        if not (SITE / name).exists():
            errors.append(f"{name}: missing")
    if errors:
        return report(errors)
    check_svg((SITE / "favicon.svg").read_bytes(), errors)
    bg = background((SITE / "favicon.svg").read_bytes())

    def check_png(label, data, px):
        try:
            w, h, rgba, types = decode_png(data)
        except (ValueError, zlib.error) as e:
            return errors.append(f"{label}: does not decode ({e})")
        if (w, h) != (px, px):
            errors.append(f"{label}: is {w}×{h}, expected {px}×{px}")
        if not set(types) <= {t.decode() for t in KEEP_CHUNKS}:
            errors.append(f"{label}: carries metadata chunks {sorted(set(types) - {t.decode() for t in KEEP_CHUNKS})}")
        if "sRGB" not in types:
            errors.append(f"{label}: no sRGB chunk")
        # Rounded tile: the corner pixels are fully transparent (a white or any other matte baked into them fails).
        corners = [tuple(rgba[i * 4:i * 4 + 4]) for i in (0, w - 1, (h - 1) * w, h * w - 1)]
        if any(c[3] != 0 for c in corners):
            errors.append(f"{label}: corner pixels {corners} are not transparent – the tile must keep its rounded corners")
        centre = (h // 2 * w + w // 2) * 4
        if rgba[centre + 3] != 255:
            errors.append(f"{label}: the centre is not opaque – the tile is missing")
        # Anti-aliased rim: half-transparent pixels carry the tile colour, not a light fringe or halo.
        if bg:
            for i in range(0, len(rgba), 4):
                if 64 <= rgba[i + 3] < 255 and max(abs(a - b) for a, b in zip(rgba[i:i + 3], bg)) > 24:
                    errors.append(f"{label}: rim pixel {tuple(rgba[i:i + 4])} at ({i // 4 % w},{i // 4 // w}) is not "
                                  f"the tile colour {bg} – light fringe")
                    break

    for name, px in RASTERS.items():
        check_png(name, (SITE / name).read_bytes(), px)
    try:
        images = read_ico((SITE / "favicon.ico").read_bytes())
        sizes = sorted(w for w, *_ in images)
        if sizes != list(ICO_SIZES):
            errors.append(f"favicon.ico: holds {sizes}, expected {list(ICO_SIZES)}")
        for w, h, bpp, planes, blob in images:
            if bpp != 32 or planes != 1:
                errors.append(f"favicon.ico {w}px: {bpp}-bit, {planes} planes – expected 32-bit, 1 plane")
            if blob[:8] != PNG_SIG:
                errors.append(f"favicon.ico {w}px: not PNG-compressed")
            else:
                check_png(f"favicon.ico {w}px", blob, w)
    except (ValueError, struct.error) as e:
        errors.append(f"favicon.ico: {e}")

    v = version()
    try:
        manifest = json.loads((SITE / "site.webmanifest").read_text(encoding="utf-8"))
        for key in ("name", "short_name", "description", "id", "start_url", "scope", "display",
                    "background_color", "theme_color", "icons"):
            if key not in manifest:
                errors.append(f"site.webmanifest: no {key!r}")
        if manifest.get("display") != "browser":
            errors.append(f"site.webmanifest: display is {manifest.get('display')!r} – Incision marketing sites use "
                          "\"browser\" (not installable); change the check only for a real web app")
        if manifest.get("icons") != manifest_icons(v):
            errors.append("site.webmanifest: icons are out of date – run web_icons.py build (or sync)")
    except ValueError as e:
        errors.append(f"site.webmanifest: not valid JSON ({e})")

    block = head_block(v)
    count = 0
    for page in pages():
        count += 1
        rel = page.relative_to(SITE)
        try:
            start, end = split_head(text := page.read_text(encoding="utf-8"))
        except ValueError as e:
            errors.append(f"{rel}: {e}")
            continue
        head = text[start:end]
        found = BLOCK_RE.findall(head)
        if len(found) != 1 or found[0].strip() + "\n" != block:
            errors.append(f"{rel}: icon block missing, duplicated or out of date – run web_icons.py sync")
        if LINK_RE.search(BLOCK_RE.sub("", head)):
            errors.append(f"{rel}: icon or manifest <link> outside the web-icons block")
        if LINK_RE.search(text[end:]):
            errors.append(f"{rel}: icon <link> outside <head>")
    if count == 0:
        errors.append("no HTML pages found")
    report(errors, f"✓ {len(ICON_FILES)} icon files, site.webmanifest and {count} pages (v={v})")


def check_live(origins):
    errors, local_v = [], version()
    for origin in origins:
        origin = origin.rstrip("/")
        for name in ICON_FILES + ["site.webmanifest"]:
            for query in ("", f"?v={local_v}") if name != "site.webmanifest" else ("",):
                url = f"{origin}/{name}{query}"
                status, ctype, cache, body = fetch(url)
                expected = MIME[pathlib.Path(name).suffix]
                if status != 200 or not ctype.startswith(expected):
                    errors.append(f"{url}: {status} {ctype or '-'} (expected 200 {expected[0]})")
                elif "immutable" in cache:
                    errors.append(f"{url}: Cache-Control {cache!r} – unversioned files must not be immutable")
                elif name != "site.webmanifest" and body != (SITE / name).read_bytes():
                    errors.append(f"{url}: differs from the local file – not deployed yet, or an old copy in Cloudflare's edge cache (purge it; cf-cache-status/age show it)")
        for missing in ("/favicon-48x48.png", "/web-icons-check-missing.png", "/web-icons-check-missing/"):
            status, ctype, _, _ = fetch(origin + missing)
            if status != 404:
                errors.append(f"{origin}{missing}: {status} {ctype} – a missing file must be a 404, not a page")
        status, _, _, body = fetch(origin + "/")
        if head_block(local_v).encode() not in body.replace(b"\r\n", b"\n"):
            errors.append(f"{origin}/: the home page does not carry the current icon block (v={local_v})")
    report(errors, f"✓ {', '.join(origins)}: icons served with the right status, type and bytes; missing files are 404")


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "incision-web-icons-check/1"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, r.headers.get("Content-Type", ""), r.headers.get("Cache-Control", ""), r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get("Content-Type", ""), e.headers.get("Cache-Control", ""), e.read()


def report(errors, ok=""):
    for e in errors:
        print(f"✗ {e}")
    if errors:
        sys.exit(1)
    print(ok)


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "build": build(); check()
    elif cmd == "sync": sync(); check()
    elif cmd == "check": check()
    elif cmd == "check-live" and len(sys.argv) > 2: check_live(sys.argv[2:])
    else: sys.exit(__doc__)
