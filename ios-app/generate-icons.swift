import AppKit
import CoreGraphics
import Foundation

// Ikona KlasaUp 4: źródło AppIcon-1024.png (kwadrat bez przezroczystości – iOS sam zaokrągla rogi)
let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
guard let src = NSImage(contentsOf: root.appendingPathComponent("AppIcon-1024.png")),
      let srcImg = src.cgImage(forProposedRect: nil, context: nil, hints: nil) else { fatalError("Brak AppIcon-1024.png") }
func draw(_ size: Int, _ url: URL) throws {
    let c = CGContext(data: nil, width: size, height: size, bitsPerComponent: 8, bytesPerRow: size*4, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
    c.interpolationQuality = .high
    c.draw(srcImg, in: CGRect(x: 0, y: 0, width: size, height: size))
    let bitmap = NSBitmapImageRep(cgImage: c.makeImage()!)
    try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
    try bitmap.representation(using: .png, properties: [:])!.write(to: url)
}
try draw(1024, root.appendingPathComponent("ios/App/App/Assets.xcassets/AppIcon.appiconset/KlasaUp4.png"))
let contents = """
{"images":[{"filename":"KlasaUp4.png","idiom":"universal","platform":"ios","size":"1024x1024"}],"info":{"author":"xcode","version":1}}
"""
try contents.write(to: root.appendingPathComponent("ios/App/App/Assets.xcassets/AppIcon.appiconset/Contents.json"), atomically: true, encoding: .utf8)
try draw(512, root.appendingPathComponent("www/icon-512.png"))
try draw(180, root.appendingPathComponent("www/apple-touch-icon.png"))
try draw(512, root.appendingPathComponent("ios/App/App/public/icon-512.png"))
