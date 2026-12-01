import AppKit
import CoreGraphics
import Foundation

let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
func draw(_ size: Int, _ url: URL) throws {
    let c = CGContext(data: nil, width: size, height: size, bitsPerComponent: 8, bytesPerRow: size*4, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
    c.scaleBy(x: CGFloat(size)/1024, y: CGFloat(size)/1024)
    c.setFillColor(red: 20/255, green: 27/255, blue: 45/255, alpha: 1)
    c.fill(CGRect(x:0,y:0,width:1024,height:1024))
    c.setFillColor(red: 166/255, green: 245/255, blue: 104/255, alpha: 1)
    c.move(to: CGPoint(x: 192,y: 260))
    for (x,y) in [(192,440),(352,440),(352,600),(512,600),(512,760),(704,760),(704,260)] {
        c.addLine(to: CGPoint(x:x,y:y))
    }
    c.closePath()
    c.fillPath()
    let img = c.makeImage()!
    let bitmap = NSBitmapImageRep(cgImage: img)
    try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
    try bitmap.representation(using: .png, properties: [:])!.write(to: url)
}
try draw(1024, root.appendingPathComponent("ios/App/App/Assets.xcassets/AppIcon.appiconset/Level4.png"))
let contents = """
{"images":[{"filename":"Level4.png","idiom":"universal","platform":"ios","size":"1024x1024"}],"info":{"author":"xcode","version":1}}
"""
try contents.write(to: root.appendingPathComponent("ios/App/App/Assets.xcassets/AppIcon.appiconset/Contents.json"), atomically: true, encoding: .utf8)
try draw(512,root.appendingPathComponent("www/icon-512.png"))
try draw(180,root.appendingPathComponent("www/apple-touch-icon.png"))
try draw(512,root.appendingPathComponent("ios/App/App/public/icon-512.png"))
try draw(180,root.appendingPathComponent("ios/App/App/public/apple-touch-icon.png"))
