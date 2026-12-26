import Foundation
import CoreText
import AppKit
// stdin: JSON [{k,font,size,track,text}] -> JSON {k:{d,w}}; baseline at 0,0, y down
let items = try! JSONSerialization.jsonObject(with: FileHandle.standardInput.readDataToEndOfFile()) as! [[String:Any]]
var out:[String:Any]=[:]
func f(_ v:CGFloat,_ p:Int)->String{ var s=String(format:"%.\(p)f",v); if s.contains("."){ while s.hasSuffix("0"){s.removeLast()}; if s.hasSuffix("."){s.removeLast()} }; return s=="-0" ? "0":s }
for i in items {
  let name=i["font"] as! String, size=CGFloat((i["size"] as! NSNumber).doubleValue), tr=CGFloat((i["track"] as! NSNumber).doubleValue)
  let font:CTFont
  if name.hasPrefix("/") { // "/path/to.woff2@900": a font file, at a weight
    let s=name.split(separator:"@"); let ds=CTFontManagerCreateFontDescriptorsFromURL(URL(fileURLWithPath:String(s[0])) as CFURL) as! [CTFontDescriptor]
    let v=[kCTFontVariationAttribute as String:[NSNumber(value:0x77676874):NSNumber(value:Double(s[1])!)]] as CFDictionary
    font=CTFontCreateWithFontDescriptor(CTFontDescriptorCreateCopyWithAttributes(ds[0],v),size,nil)
  } else { font=CTFontCreateWithName(name as CFString,size,nil)
  precondition((CTFontCopyPostScriptName(font) as String)==name, "missing font \(name)") }
  let a=NSAttributedString(string:i["text"] as! String,attributes:[NSAttributedString.Key(kCTFontAttributeName as String):font,NSAttributedString.Key(kCTKernAttributeName as String):tr*size])
  let line=CTLineCreateWithAttributedString(a); let P = size>19 ? 1 : 2
  var d=""
  for run in CTLineGetGlyphRuns(line) as! [CTRun] {
    let n=CTRunGetGlyphCount(run); var g=[CGGlyph](repeating:0,count:n), p=[CGPoint](repeating:.zero,count:n)
    CTRunGetGlyphs(run,CFRangeMake(0,0),&g); CTRunGetPositions(run,CFRangeMake(0,0),&p)
    let rf=(CTRunGetAttributes(run) as NSDictionary)[kCTFontAttributeName as String] as! CTFont
    for j in 0..<n { guard let path=CTFontCreatePathForGlyph(rf,g[j],nil) else {continue}
      let q={(c:CGPoint)->String in f(c.x+p[j].x,P)+" "+f(-(c.y+p[j].y),P)}
      path.applyWithBlock{ e in let t=e.pointee.points
        switch e.pointee.type { case .moveToPoint: d+="M"+q(t[0]); case .addLineToPoint: d+="L"+q(t[0]); case .addQuadCurveToPoint: d+="Q"+q(t[0])+" "+q(t[1]); case .addCurveToPoint: d+="C"+q(t[0])+" "+q(t[1])+" "+q(t[2]); case .closeSubpath: d+="Z"; @unknown default: break } } } }
  let b=CTLineGetBoundsWithOptions(line,.useGlyphPathBounds)
  out[i["k"] as! String]=["d":d,"w":Double(CTLineGetTypographicBounds(line,nil,nil,nil)-Double(tr*size)),"x0":Double(b.minX),"x1":Double(b.maxX)]
}
print(String(data:try! JSONSerialization.data(withJSONObject:out),encoding:.utf8)!)
