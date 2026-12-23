// mux <video.mp4> <out.mp4> [audio.wav]: adds an audio track (silence if no wav given)
import AVFoundation
let a = CommandLine.arguments
let v = AVURLAsset(url: URL(fileURLWithPath: a[1]))
let dur = v.duration.seconds
let wav = a.count > 3 ? URL(fileURLWithPath: a[3]) : URL(fileURLWithPath: NSTemporaryDirectory() + "silence.wav")
let rate = 44100, n = Int(dur * Double(rate)) + rate
var d = Data()
if a.count <= 3 {
func le32(_ x: Int) { var y = UInt32(x).littleEndian; d.append(Data(bytes: &y, count: 4)) }
func le16(_ x: Int) { var y = UInt16(x).littleEndian; d.append(Data(bytes: &y, count: 2)) }
d.append("RIFF".data(using: .ascii)!); le32(36 + n * 2); d.append("WAVEfmt ".data(using: .ascii)!)
le32(16); le16(1); le16(1); le32(rate); le32(rate * 2); le16(2); le16(16)
d.append("data".data(using: .ascii)!); le32(n * 2); d.append(Data(count: n * 2))
try! d.write(to: wav)
}
let au = AVURLAsset(url: wav)
let comp = AVMutableComposition()
let range = CMTimeRange(start: .zero, duration: v.duration)
let vt = comp.addMutableTrack(withMediaType: .video, preferredTrackID: kCMPersistentTrackID_Invalid)!
let at = comp.addMutableTrack(withMediaType: .audio, preferredTrackID: kCMPersistentTrackID_Invalid)!
try! vt.insertTimeRange(range, of: v.tracks(withMediaType: .video)[0], at: .zero)
try! at.insertTimeRange(range, of: au.tracks(withMediaType: .audio)[0], at: .zero)
let out = URL(fileURLWithPath: a[2]); try? FileManager.default.removeItem(at: out)
let ex = AVAssetExportSession(asset: comp, presetName: AVAssetExportPresetHighestQuality)!
ex.outputURL = out; ex.outputFileType = .mp4
let sem = DispatchSemaphore(value: 0)
ex.exportAsynchronously { sem.signal() }; sem.wait()
print(ex.status == .completed ? "muxed \(a[2])" : "error \(String(describing: ex.error))")
