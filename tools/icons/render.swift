// Incision web icons – rasteriser. Canonical copy: github.com/jasnos/incision, tools/icons/ (keep copies identical).
//
//   swift tools/icons/render.swift <favicon.svg> <out-dir> <px> [<px> …]
//
// Draws the SVG straight from its vectors at every requested size (no downscaling of a bigger bitmap, so 16 and
// 32 px stay crisp) into an sRGB, 8-bit RGBA bitmap and writes <out-dir>/<px>.png. Nothing is composited behind
// the artwork: a full-bleed source gives fully opaque PNGs, and tools/icons/web_icons.py checks that it did.
// Uses only AppKit/ImageIO from macOS (NSImage renders SVG since macOS 14) – no Node, no Python packages.
import AppKit
import ImageIO
import UniformTypeIdentifiers

func fail(_ message: String) -> Never {
    FileHandle.standardError.write("render.swift: \(message)\n".data(using: .utf8)!)
    exit(1)
}

let args = CommandLine.arguments
guard args.count >= 4 else { fail("usage: render.swift <favicon.svg> <out-dir> <px> [<px> …]") }
let svgURL = URL(fileURLWithPath: args[1])
let outDir = URL(fileURLWithPath: args[2], isDirectory: true)
let sizes = args[3...].map { arg -> Int in
    guard let px = Int(arg), (1...2048).contains(px) else { fail("bad size \(arg)") }
    return px
}
guard let svg = NSImage(contentsOf: svgURL), svg.size.width > 0, svg.size.width == svg.size.height else {
    fail("cannot load a square SVG from \(svgURL.path)")
}
try? FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)

let sRGB = CGColorSpace(name: CGColorSpace.sRGB)!
for px in sizes {
    guard let ctx = CGContext(data: nil, width: px, height: px, bitsPerComponent: 8, bytesPerRow: 0, space: sRGB,
                              bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { fail("no context") }
    ctx.interpolationQuality = .high
    ctx.setShouldAntialias(true)
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)
    svg.draw(in: NSRect(x: 0, y: 0, width: px, height: px), from: .zero, operation: .copy, fraction: 1)
    NSGraphicsContext.restoreGraphicsState()
    guard let image = ctx.makeImage() else { fail("render failed at \(px) px") }

    let url = outDir.appendingPathComponent("\(px).png")
    guard let dest = CGImageDestinationCreateWithURL(url as CFURL, UTType.png.identifier as CFString, 1, nil) else {
        fail("cannot write \(url.path)")
    }
    CGImageDestinationAddImage(dest, image, nil)
    guard CGImageDestinationFinalize(dest) else { fail("cannot encode \(url.path)") }
}
