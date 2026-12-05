// FloaTime page images for incision.dev/floatime/, drawn by FloaTime's own dial code.
//
// Not run on its own: tools/floatime/render.sh compiles this file together with the FloaTime sources
// (../FloaTime: FloaTimeKit, Design.swift, DialRenderer.swift) so every dial on the page is drawn by the
// same code as the app. Writes into floatime/assets/ and assets/apps/floatime.png.
import AppKit
import CoreImage

let args = CommandLine.arguments
guard args.count >= 3 else { fatalError("usage: render <out-dir> <AppIcon 1024 png> [apps-dir]") }
let out = URL(fileURLWithPath: args[1])
let iconSource = args[2]
let appsDir = args.count > 3 ? URL(fileURLWithPath: args[3]) : out
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

let density: CGFloat = 2
var calendar = Calendar(identifier: .gregorian)
calendar.timeZone = TimeZone(identifier: "Europe/Warsaw")!
NSTimeZone.default = calendar.timeZone

func date(_ h: Int, _ m: Int, _ s: Int = 0) -> Date {
    calendar.date(from: DateComponents(year: 2026, month: 12, day: 4, hour: h, minute: m, second: s))!
}

// MARK: Bitmaps

func bitmap(_ size: CGSize, _ draw: (CGRect) -> Void) -> NSBitmapImageRep {
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(size.width * density), pixelsHigh: Int(size.height * density),
                               bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
                               colorSpaceName: .calibratedRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    rep.size = size
    NSGraphicsContext.saveGraphicsState()
    let ctx = NSGraphicsContext(bitmapImageRep: rep)!
    NSGraphicsContext.current = ctx
    ctx.imageInterpolation = .high
    draw(CGRect(origin: .zero, size: size))
    NSGraphicsContext.restoreGraphicsState()
    return rep.retagging(with: .sRGB) ?? rep
}

func save(_ rep: NSBitmapImageRep, _ name: String, jpeg: Bool = false, dir: URL = out) {
    let data = jpeg ? rep.representation(using: .jpeg, properties: [.compressionFactor: 0.86])!
                    : rep.representation(using: .png, properties: [:])!
    try! data.write(to: dir.appendingPathComponent(name))
    print("  \(name)  \(rep.pixelsWide)×\(rep.pixelsHigh)  \(data.count / 1024) KB")
}

// MARK: Wallpaper (neutral dusk gradient – a stand-in for a desktop picture)

func drawWallpaper(_ r: CGRect, origin: CGPoint = .zero, full: CGSize? = nil) {
    let f = full ?? r.size
    let base = NSGradient(colors: [NSColor(srgbRed: 0.10, green: 0.11, blue: 0.22, alpha: 1),
                                   NSColor(srgbRed: 0.17, green: 0.20, blue: 0.38, alpha: 1),
                                   NSColor(srgbRed: 0.33, green: 0.30, blue: 0.52, alpha: 1)])!
    let canvas = CGRect(x: r.minX - origin.x, y: r.minY - origin.y, width: f.width, height: f.height)
    base.draw(in: canvas, angle: 70)
    func blob(_ cx: CGFloat, _ cy: CGFloat, _ rad: CGFloat, _ c: NSColor) {
        let g = NSGradient(starting: c, ending: c.withAlphaComponent(0))!
        let p = CGPoint(x: canvas.minX + cx * f.width, y: canvas.minY + cy * f.height)
        g.draw(fromCenter: p, radius: 0, toCenter: p, radius: rad * max(f.width, f.height), options: [])
    }
    blob(0.85, 0.15, 0.55, NSColor(srgbRed: 0.25, green: 0.86, blue: 0.80, alpha: 0.32))
    blob(0.10, 0.95, 0.50, NSColor(srgbRed: 0.49, green: 0.42, blue: 1.0, alpha: 0.30))
    blob(0.55, 0.55, 0.35, NSColor(srgbRed: 0.95, green: 0.55, blue: 0.45, alpha: 0.10))
}

// MARK: Dials

func model(_ style: ClockStyle, at d: Date, event: ActiveEvent? = nil, scale: CGFloat, seconds: Bool = false) -> DialModel {
    let f = ClockFormatter(use24h: true, showSeconds: seconds)
    return DialModel(style: style, appearance: StyleAppearance.defaults(for: style), scale: scale, formatter: f,
                     date: d, parts: f.parts(d, calendar: calendar), secondHand: false,
                     line: event.map { CountdownText.line(for: $0, now: d, clock: f, calendar: calendar) },
                     lineKind: event?.kind)
}

/// The glass material (NSVisualEffectView .hudWindow, behind-window blending) approximated: the backdrop
/// blurred and darkened inside the dial's capsule.
func drawGlassMaterial(_ m: DialModel, at rect: CGRect, backdrop: NSBitmapImageRep, backdropRect: CGRect) {
    let l = DialRenderer.layout(m)
    let ci = CIImage(bitmapImageRep: backdrop)!
    let blurred = ci.clampedToExtent().applyingGaussianBlur(sigma: 14 * density)
        .applyingFilter("CIColorControls", parameters: [kCIInputSaturationKey: 1.25, kCIInputBrightnessKey: 0.02])
        .cropped(to: ci.extent)
    let ctx = CIContext()
    guard let cg = ctx.createCGImage(blurred, from: ci.extent) else { return }
    let path = NSBezierPath(roundedRect: rect, xRadius: min(l.cornerRadius, rect.height / 2), yRadius: min(l.cornerRadius, rect.height / 2))
    NSGraphicsContext.saveGraphicsState()
    path.addClip()
    NSImage(cgImage: cg, size: backdropRect.size).draw(in: backdropRect)
    NSColor(white: 0.12, alpha: 0.20 * m.appearance.backgroundOpacity).setFill()
    path.fill()
    NSGraphicsContext.restoreGraphicsState()
}

/// DialRenderer.draw expects view coordinates (bounds at the origin), as in the app's ClockView.
func drawDial(_ m: DialModel, in rect: CGRect) {
    NSGraphicsContext.saveGraphicsState()
    let t = NSAffineTransform()
    t.translateX(by: rect.minX, yBy: rect.minY)
    t.concat()
    DialRenderer.draw(m, in: CGRect(origin: .zero, size: rect.size))
    NSGraphicsContext.restoreGraphicsState()
}

/// A dial centred on a wallpaper tile. Returns the bitmap.
func tile(_ size: CGSize, _ m: DialModel, wallpaperOrigin: CGPoint = .zero, wallpaperSize: CGSize? = nil) -> NSBitmapImageRep {
    let backdrop = bitmap(size) { r in drawWallpaper(r, origin: wallpaperOrigin, full: wallpaperSize) }
    return bitmap(size) { r in
        NSImage(size: size, flipped: false) { _ in backdrop.draw(in: r); return true }.draw(in: r)
        let d = DialRenderer.layout(m).size
        let rect = CGRect(x: ((r.width - d.width) / 2).rounded(), y: ((r.height - d.height) / 2).rounded(), width: d.width, height: d.height)
        if m.style == .glass { drawGlassMaterial(m, at: rect, backdrop: backdrop, backdropRect: r) }
        drawDial(m, in: rect)
    }
}

/// A dial alone on a transparent background (the page puts the glass material behind it with CSS).
func transparent(_ m: DialModel) -> (NSBitmapImageRep, DialRenderer.Layout) {
    let l = DialRenderer.layout(m)
    return (bitmap(l.size) { r in DialRenderer.draw(m, in: r) }, l)
}

print("▸ Dials (FloaTime's DialRenderer)")
Lang.isPolish = false
// 1. The four styles, same time, same wallpaper.
let faceSize = CGSize(width: 300, height: 200)
for style in ClockStyle.allCases {
    let m = model(style, at: date(10, 9), scale: style == .analog ? 1.2 : 1.6)
    save(tile(faceSize, m), "face-\(style.rawValue).jpg", jpeg: true)
}

// 2. Finish at…: 14:30 deadline seen at 14:18, 14:26 and 14:32:15 – in both languages.
let session = ActiveEvent.session(until: date(14, 30), now: date(14, 0))
for lang in ["en", "pl"] {
    Lang.isPolish = lang == "pl"
    for (i, now) in [date(14, 18), date(14, 26), date(14, 32, 15)].enumerated() {
        let m = model(.glass, at: now, event: session, scale: 1.6)
        save(tile(CGSize(width: 300, height: 180), m, wallpaperOrigin: CGPoint(x: CGFloat(i) * 300, y: 0),
                  wallpaperSize: CGSize(width: 900, height: 180)), "finish-\(i + 1)-\(lang).jpg", jpeg: true)
    }
}
Lang.isPolish = false

// 3. The clock used in the animated demo and on the home-page card: Glass, transparent.
do {
    // floatime.css puts the Glass material (a blurred capsule) behind it.
    let (rep, _) = transparent(model(.glass, at: date(14, 18), scale: 1.6))
    save(rep, "demo-clock.png")
}
// The demo's own faces at 09:18, transparent – no leading "1" in the hour, whose seven-segment digit lights only
// its right-hand segments and would make the Segment face look off-centre. floatime.js scales them to the size it
// shows (Glass at 1.35, Analog at 1.05, Segment from about 0.87 to 1.3, at most 1.08 px per point), so they are
// drawn a little above the largest one; it needs each face's size and corner radius (FACES there), printed here.
// The last frames fade Segment's background out (Opacity › Background), cross-fading to the "-clear" image …
for (style, scale) in [(ClockStyle.glass, 1.6), (.analog, 1.2), (.segment, 1.6)] {
    let (rep, l) = transparent(model(style, at: date(9, 18), scale: CGFloat(scale)))
    save(rep, "demo-clock-\(style.rawValue).png")
    print("    \(style.rawValue) at \(scale): \(l.size.width)×\(l.size.height) pt, corner radius \(l.cornerRadius) pt")
}
// … then switches to Dark Glyphs (Appearance), which keep the bare digits readable over the white document.
for tone in [Tone.light, .dark] {
    var m = model(.segment, at: date(9, 18), scale: 1.6)
    m.appearance.backgroundOpacity = 0
    m.appearance.tone = tone
    save(transparent(m).0, tone == .light ? "demo-clock-segment-clear.png" : "demo-clock-segment-dark.png")
}

// 4. Alarm at a time: Segment at 09:18 with the alarm line for 10:00, in both languages.
let alarm = ActiveEvent.alarm(at: date(10, 0), now: date(9, 0))
for lang in ["en", "pl"] {
    Lang.isPolish = lang == "pl"
    let m = model(.segment, at: date(9, 18), event: alarm, scale: 1.6)
    save(tile(CGSize(width: 360, height: 200), m, wallpaperOrigin: CGPoint(x: 120, y: 0),
              wallpaperSize: CGSize(width: 900, height: 200)), "alarm-clock-\(lang).jpg", jpeg: true)
}
Lang.isPolish = false

// MARK: App icon, cropped to its tile (the macOS icon has a transparent surround on Apple's grid)

print("▸ Icon")
let iconImage = NSImage(contentsOfFile: iconSource)!
let iconRep = iconImage.representations.first as! NSBitmapImageRep
let tilePx = CGFloat(iconRep.pixelsWide) * 824 / 1024
let tileOrigin = CGFloat(iconRep.pixelsWide) * 100 / 1024
let iconCG = iconRep.cgImage!.cropping(to: CGRect(x: tileOrigin, y: tileOrigin, width: tilePx, height: tilePx))!
func icon(_ pt: CGFloat, _ name: String, dir: URL) {
    let saved = density
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(pt), pixelsHigh: Int(pt), bitsPerSample: 8, samplesPerPixel: 4,
                               hasAlpha: true, isPlanar: false, colorSpaceName: .calibratedRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    NSGraphicsContext.current!.imageInterpolation = .high
    NSImage(cgImage: iconCG, size: CGSize(width: pt, height: pt)).draw(in: CGRect(x: 0, y: 0, width: pt, height: pt))
    NSGraphicsContext.restoreGraphicsState()
    _ = saved
    save(rep.retagging(with: .sRGB) ?? rep, name, dir: dir)
}
icon(256, "floatime.png", dir: appsDir)
icon(384, "icon.png", dir: out)

// MARK: Open Graph card, 1200×630

print("▸ Open Graph card")
let ogSize = CGSize(width: 1200, height: 630)
let og: NSBitmapImageRep = {
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: 1200, pixelsHigh: 630, bitsPerSample: 8, samplesPerPixel: 4,
                               hasAlpha: true, isPlanar: false, colorSpaceName: .calibratedRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    rep.size = ogSize
    // Right half: wallpaper with the Glass dial counting down to 14:30.
    let panel = CGRect(x: 600, y: 0, width: 600, height: 630)
    let m = model(.glass, at: date(14, 18), event: session, scale: 3.4)
    let panelTile = tile(panel.size, m)
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    NSColor(srgbRed: 0x0b / 255, green: 0x0c / 255, blue: 0x12 / 255, alpha: 1).setFill()
    CGRect(origin: .zero, size: ogSize).fill()
    let glow = NSGradient(starting: NSColor(srgbRed: 0.25, green: 0.86, blue: 0.80, alpha: 0.16), ending: .clear)!
    glow.draw(fromCenter: CGPoint(x: 120, y: 560), radius: 0, toCenter: CGPoint(x: 120, y: 560), radius: 520, options: [])
    panelTile.draw(in: panel)
    NSImage(cgImage: iconCG, size: CGSize(width: 132, height: 132)).draw(in: CGRect(x: 72, y: 404, width: 132, height: 132))
    func text(_ s: String, _ size: CGFloat, _ weight: NSFont.Weight, _ color: NSColor, _ x: CGFloat, _ y: CGFloat, kern: CGFloat = 0) {
        let font = NSFont.systemFont(ofSize: size, weight: weight)
        (s as NSString).draw(at: CGPoint(x: x, y: y), withAttributes: [.font: font, .foregroundColor: color, .kern: kern])
    }
    let white = NSColor(srgbRed: 0.91, green: 0.92, blue: 0.95, alpha: 1)
    let muted = NSColor(srgbRed: 0.62, green: 0.64, blue: 0.74, alpha: 1)
    text("FloaTime", 84, .bold, white, 66, 262, kern: -2.5)
    text("by Incision", 28, .medium, muted, 72, 226)
    text("A free floating clock", 40, .semibold, white, 72, 140, kern: -0.6)
    text("for Mac", 40, .semibold, white, 72, 92, kern: -0.6)
    text("incision.dev/floatime", 24, .medium, NSColor(srgbRed: 0.25, green: 0.86, blue: 0.80, alpha: 1), 72, 40)
    NSGraphicsContext.restoreGraphicsState()
    return rep.retagging(with: .sRGB) ?? rep
}()
save(og, "og-image.jpg", jpeg: true)

print("✓ \(out.path)")
