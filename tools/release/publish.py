#!/usr/bin/env python3
"""Publishes a Mac app's disk image on incision.dev and keeps every page that shows the release in step.

    python3 -I tools/release/publish.py floatime ../FloaTime/build/FloaTime-1.1.dmg   # new release
    python3 -I tools/release/publish.py check                                          # before every commit

One record per app – assets/releases.js – holds the version, build, requirements, size, checksum and download
address. The pages read it at run time (assets/site.js); this script also writes the same values into the
pages' static HTML (elements with data-release / data-release-href and the JSON-LD block), so the page is right
without JavaScript and for search engines. Never edit those values by hand: run this script.

`publish <app> <dmg>`:
  1. checks the disk image: Developer ID signature, notarization ticket stapled, Gatekeeper accepts it;
  2. reads the app inside: name, version, build, minimum macOS, architectures;
  3. copies it to <app>/download/<Name>-<version>.dmg and removes older images (they stay in git history);
  4. points the stable link /<app>/download/<Name>.dmg at it (_redirects, only its own line);
  5. writes assets/releases.js and the static values in <app>/index.html.
Then review with git diff, commit and open a pull request (a merge to main deploys).

`check` needs no macOS tools: every release record matches its file (size, SHA-256), the redirect and the
static values on the page.
"""
import datetime
import hashlib
import json
import pathlib
import plistlib
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
RELEASES = ROOT / "assets" / "releases.js"
REDIRECTS = ROOT / "_redirects"
MACOS_NAMES = {"11": "Big Sur", "12": "Monterey", "13": "Ventura", "14": "Sonoma", "15": "Sequoia", "26": "Tahoe"}
HEADER = (
    "/* Written by tools/release/publish.py – do not edit by hand.\n"
    "   The published release of each app: pages read it through assets/site.js (data-release elements). */\n"
)


def run(*cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout


def load():
    if not RELEASES.exists():
        return {}
    text = RELEASES.read_text()
    m = re.search(r"window\.INCISION_RELEASES = (\{.*\});", text, re.S)
    if not m:
        sys.exit(f"✗ {RELEASES.relative_to(ROOT)}: no INCISION_RELEASES object")
    return json.loads(m.group(1))


def save(releases):
    body = json.dumps(releases, indent=2, ensure_ascii=False)
    RELEASES.write_text(f"{HEADER}window.INCISION_RELEASES = {body};\n")


# --- Values as the page shows them in English (the static HTML). assets/site.js formats the same way. ---

def size_text(n):
    return f"{n / 1_000_000:.1f} MB".replace(".0 MB", " MB")


def date_text(iso):
    return datetime.date.fromisoformat(iso).strftime("%-d %B %Y")


def static_values(r):
    major = r["minimumSystemVersion"].split(".")[0]
    return {
        "name": r["name"],
        "version": r["version"],
        "build": r["build"],
        "file": r["file"],
        "size": size_text(r["size"]),
        "date": date_text(r["date"]),
        "sha256": r["sha256"],
        "min-macos": major,
        "min-macos-name": MACOS_NAMES.get(major, ""),
    }


def json_ld(r):
    major = r["minimumSystemVersion"].split(".")[0]
    return {
        "softwareVersion": r["version"],
        "operatingSystem": f"macOS {major} or later",
        "downloadUrl": "https://incision.dev" + r["url"],
        "fileSize": size_text(r["size"]),
        "datePublished": r["date"],
    }


def write_page(app, r):
    page = ROOT / app / "index.html"
    text = page.read_text()
    for key, value in static_values(r).items():
        text = re.sub(rf'(<([a-z0-9]+)\b[^>]*\bdata-release="{key}"[^>]*>)[^<]*(</\2>)', rf"\g<1>{value}\g<3>", text)
    text = re.sub(r'(<a\b[^>]*\bhref=")[^"]*("[^>]*\bdata-release-href\b)', rf"\g<1>{r['url']}\g<2>", text)
    text = re.sub(r'(\bdata-release-href\b[^>]*\bhref=")[^"]*(")', rf"\g<1>{r['url']}\g<2>", text)
    for key, value in json_ld(r).items():
        text = re.sub(rf'("{key}": )"[^"]*"', lambda m: f'{m.group(1)}{json.dumps(value, ensure_ascii=False)}', text)
    page.write_text(text)


def check_page(app, r, errors):
    page = ROOT / app / "index.html"
    if not page.exists():
        errors.append(f"{app}/index.html missing")
        return
    text = page.read_text()
    for key, value in static_values(r).items():
        for tag in re.finditer(rf'<([a-z0-9]+)\b[^>]*\bdata-release="{key}"[^>]*>([^<]*)</\1>', text):
            if tag.group(2) != value:
                errors.append(f'{app}/index.html: data-release="{key}" shows "{tag.group(2)}", release says "{value}"')
    for m in re.finditer(r"<a\b[^>]*\bdata-release-href\b[^>]*>", text):
        href = re.search(r'\bhref="([^"]*)"', m.group(0))
        if not href or href.group(1) != r["url"]:
            errors.append(f"{app}/index.html: a download link does not point at {r['url']}")
    for key, value in json_ld(r).items():
        m = re.search(rf'"{key}": ("[^"]*")', text)
        if m and json.loads(m.group(1)) != value:
            errors.append(f"{app}/index.html: JSON-LD {key} is {m.group(1)}, release says {value!r}")


def redirect_line(r):
    return f"{r['latestUrl']} {r['url']} 302"


def write_redirect(r):
    marker = f"# Written by tools/release/publish.py – {r['latestUrl']} is the newest {r['name']} download."
    lines = REDIRECTS.read_text().splitlines() if REDIRECTS.exists() else []
    kept = [l for l in lines if l != marker and not l.startswith(r["latestUrl"] + " ")]
    while kept and kept[-1] == "":
        kept.pop()
    REDIRECTS.write_text("\n".join(kept + ["", marker, redirect_line(r)]) + "\n")


def publish(app, dmg):
    dmg = pathlib.Path(dmg).resolve()
    if not dmg.is_file():
        sys.exit(f"✗ {dmg}: no such disk image")
    print(f"▸ Checking {dmg.name}…")
    sig = subprocess.run(["codesign", "-dv", "--verbose=2", str(dmg)], capture_output=True, text=True).stderr
    if "Authority=Developer ID Application" not in sig:
        sys.exit("✗ The disk image is not signed with a Developer ID Application certificate.")
    if subprocess.run(["xcrun", "stapler", "validate", str(dmg)], capture_output=True).returncode:
        sys.exit("✗ No notarization ticket stapled. Build it with NOTARY_PROFILE=… ./build.sh release.")
    gk = subprocess.run(["spctl", "--assess", "--type", "open", "--context", "context:primary-signature", "-vv", str(dmg)],
                        capture_output=True, text=True)
    if gk.returncode or "Notarized Developer ID" not in gk.stderr:
        sys.exit(f"✗ Gatekeeper does not accept the disk image:\n{gk.stderr}")

    with tempfile.TemporaryDirectory() as mnt:
        run("hdiutil", "attach", "-nobrowse", "-readonly", "-mountpoint", mnt, str(dmg))
        try:
            apps = list(pathlib.Path(mnt).glob("*.app"))
            if len(apps) != 1:
                sys.exit(f"✗ Expected one .app in the disk image, found {len(apps)}")
            bundle = apps[0]
            info = plistlib.loads((bundle / "Contents" / "Info.plist").read_bytes())
            exe = bundle / "Contents" / "MacOS" / info["CFBundleExecutable"]
            archs = run("lipo", "-archs", str(exe)).split()
            gk_app = subprocess.run(["spctl", "--assess", "--type", "execute", "-vv", str(bundle)], capture_output=True, text=True)
            if gk_app.returncode:
                sys.exit(f"✗ Gatekeeper does not accept {bundle.name}:\n{gk_app.stderr}")
        finally:
            run("hdiutil", "detach", mnt)

    name = info.get("CFBundleDisplayName") or info["CFBundleName"]
    version = info["CFBundleShortVersionString"]
    file = f"{name}-{version}.dmg"
    data = dmg.read_bytes()
    record = {
        "app": app,
        "name": name,
        "bundleId": info["CFBundleIdentifier"],
        "version": version,
        "build": str(info["CFBundleVersion"]),
        "date": datetime.date.today().isoformat(),
        "minimumSystemVersion": info.get("LSMinimumSystemVersion", ""),
        "architectures": sorted(archs),
        "format": "dmg",
        "file": file,
        "size": len(data),
        "sha256": hashlib.sha256(data).hexdigest(),
        "url": f"/{app}/download/{file}",
        "latestUrl": f"/{app}/download/{name}.dmg",
    }
    downloads = ROOT / app / "download"
    downloads.mkdir(parents=True, exist_ok=True)
    for old in downloads.glob(f"{name}-*.dmg"):
        if old.name != file:
            old.unlink()
    shutil.copyfile(dmg, downloads / file)
    releases = load()
    releases[app] = record
    save(releases)
    write_redirect(record)
    write_page(app, record)
    print(f"✓ {name} {version} ({record['build']}), macOS {record['minimumSystemVersion']}+, {' + '.join(record['architectures'])}, "
          f"{size_text(record['size'])} → {record['url']}")
    check()


def check():
    errors = []
    releases = load()
    redirects = REDIRECTS.read_text().splitlines() if REDIRECTS.exists() else []
    for app, r in releases.items():
        f = ROOT / r["url"].lstrip("/")
        if not f.is_file():
            errors.append(f"{app}: {r['url']} missing")
        else:
            data = f.read_bytes()
            if len(data) != r["size"]:
                errors.append(f"{app}: {r['url']} is {len(data)} bytes, release says {r['size']}")
            if hashlib.sha256(data).hexdigest() != r["sha256"]:
                errors.append(f"{app}: {r['url']} SHA-256 differs from the release record")
        stale = [p.name for p in f.parent.glob(f"{r['name']}-*.dmg") if p.name != r["file"]] if f.parent.is_dir() else []
        if stale:
            errors.append(f"{app}: old disk images still published: {', '.join(stale)}")
        if redirect_line(r) not in redirects:
            errors.append(f"_redirects: missing '{redirect_line(r)}'")
        check_page(app, r, errors)
    if errors:
        print("\n".join("✗ " + e for e in errors))
        sys.exit(1)
    names = ", ".join(r["name"] + " " + r["version"] for r in releases.values())
    print(f"✓ releases: {names or 'none'}")


if __name__ == "__main__":
    if sys.argv[1:2] == ["check"]:
        check()
    elif len(sys.argv) == 3:
        publish(sys.argv[1], sys.argv[2])
    else:
        sys.exit(__doc__)
