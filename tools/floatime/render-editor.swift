// Renders FloaTime's time editor (Alarm at a time) for the page, with the app's own SwiftUI view:
// floatime/assets/alarm-editor-{en,pl}.png. Built by render.sh together with the app's sources.
import AppKit
import SwiftUI

let out = URL(fileURLWithPath: CommandLine.arguments[1])
NSTimeZone.default = TimeZone(identifier: "Europe/Warsaw")!
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)

/// Paints the window background behind the view, as the window would.
final class WindowBackground: NSView {
    override func draw(_ r: NSRect) { NSColor.windowBackgroundColor.setFill(); r.fill() }
}

MainActor.assumeIsolated {
    var cal = Calendar(identifier: .gregorian)
    cal.timeZone = NSTimeZone.default
    let now = cal.date(from: DateComponents(year: 2026, month: 12, day: 4, hour: 9, minute: 18))!
    for lang in ["en", "pl"] {
        Lang.isPolish = lang == "pl"
        let defaults = UserDefaults(suiteName: "dev.incision.floatime-render")!
        defaults.removePersistentDomain(forName: "dev.incision.floatime-render")
        let model = AppModel(store: StateStore(defaults: defaults))
        model.updateSettings { $0.hourFormat = .h24 }
        let state = EditorState(entry: TimeEntry(kind: .timeOfDay, hour: 10, minute: 0))
        state.now = now
        let host = NSHostingView(rootView: EventEditorView(mode: .alarm, state: state, replacing: nil, model: model,
                                                           confirm: {}, cancel: {}))
        let size = host.fittingSize
        let window = NSWindow(contentRect: NSRect(origin: .zero, size: size), styleMask: [.titled], backing: .buffered, defer: false)
        window.appearance = NSAppearance(named: .darkAqua)
        let box = WindowBackground(frame: NSRect(origin: .zero, size: size))
        window.contentView = box
        box.addSubview(host)
        host.frame = box.bounds
        RunLoop.main.run(until: Date().addingTimeInterval(0.4))   // focus and layout settle
        let rep = box.bitmapImageRepForCachingDisplay(in: box.bounds)!
        box.cacheDisplay(in: box.bounds, to: rep)
        let file = out.appendingPathComponent("alarm-editor-\(lang).png")
        try! rep.representation(using: .png, properties: [:])!.write(to: file)
        print("    alarm-editor-\(lang).png: \(Int(size.width))×\(Int(size.height)) pt, \(rep.pixelsWide) px wide")
        window.close()
    }
}
