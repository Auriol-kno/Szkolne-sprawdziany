import Capacitor
import SwiftUI
import UserNotifications
import LocalAuthentication
import PhotosUI
import Photos
import Vision
import WebKit

class SchoolController: CAPBridgeViewController, UNUserNotificationCenterDelegate {
    private var privacyCover: UIView?
    override func viewDidLoad() {
        super.viewDidLoad()
        UNUserNotificationCenter.current().delegate = self
        let events = NotificationCenter.default
        events.addObserver(self, selector: #selector(coverWindow), name: UIApplication.willResignActiveNotification, object: nil)
        events.addObserver(self, selector: #selector(uncoverWindow), name: UIApplication.didBecomeActiveNotification, object: nil)
    }
    @objc private func coverWindow() {
        guard presentedViewController != nil, let window = view.window, privacyCover == nil else { return }
        let cover = UIView(frame: window.bounds)
        cover.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        cover.backgroundColor = .systemBackground
        window.addSubview(cover)
        privacyCover = cover
    }
    @objc private func uncoverWindow() {
        privacyCover?.removeFromSuperview()
        privacyCover = nil
    }
    func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification,
                                withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([.banner, .sound])
    }

    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(SchoolTools())
    }
}

@objc(SchoolTools)
class SchoolTools: CAPPlugin, CAPBridgedPlugin {
    let identifier = "SchoolTools"
    let jsName = "SchoolTools"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "open", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "archiveExport", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "archiveImport", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "shareSchedule", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "readText", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "factoryReset", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "printPage", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "printHtml", returnType: CAPPluginReturnPromise)
    ]
    /** „Drukuj / zapisz PDF”: arkusz drukuje osobny, niewidoczny WKWebView z gotowym dokumentem.
        Drukowanie widoku aplikacji (printPage) przestawiało go na układ wydruku i po zamknięciu panelu ekran robił się czarny. */
    @objc func shareSchedule(_ call: CAPPluginCall) {
        guard let value = call.getString("data"), value.utf8.count <= 2000000 else {
            call.reject("Invalid schedule"); return
        }
        DispatchQueue.main.async {
            let item: Any
            var temporary: URL?
            let prefix = "data:image/png;base64,"
            if value.hasPrefix(prefix), let bytes = Data(base64Encoded: String(value.dropFirst(prefix.count))),
               let image = UIImage(data: bytes), image.size.width <= 1024, image.size.height <= 1024 {
                if call.getBool("save") == true {
                    PHPhotoLibrary.requestAuthorization(for: .addOnly) { status in
                        guard status == .authorized || status == .limited else { call.reject("Photos access denied"); return }
                        PHPhotoLibrary.shared().performChanges({
                            PHAssetChangeRequest.creationRequestForAsset(from: image)
                        }) { ok, _ in
                            if ok { call.resolve() } else { call.reject("Save failed") }
                        }
                    }
                    return
                }
                item = image
            } else if value.hasPrefix("KU1:"), value.utf8.count <= 24000 {
                let url = FileManager.default.temporaryDirectory.appendingPathComponent("KlasaUp-\(UUID().uuidString).ku1.txt")
                do { try value.write(to: url, atomically: true, encoding: .utf8) }
                catch { call.reject("Export failed"); return }
                temporary = url
                item = url
            } else { call.reject("Unsupported content"); return }
            guard let host = self.bridge?.viewController else { call.reject("No window"); return }
            let sheet = UIActivityViewController(activityItems: [item], applicationActivities: nil)
            sheet.popoverPresentationController?.sourceView = host.view
            sheet.popoverPresentationController?.sourceRect = CGRect(x: host.view.bounds.midX, y: host.view.bounds.midY, width: 1, height: 1)
            let cleanup = temporary
            sheet.completionWithItemsHandler = { _, _, _, error in
                if let url = cleanup { try? FileManager.default.removeItem(at: url) }
                if error != nil { call.reject("Sharing failed") } else { call.resolve() }
            }
            host.present(sheet, animated: true)
        }
    }

    @objc func printHtml(_ call: CAPPluginCall) {
        guard let html = call.getString("html"), !html.isEmpty else { call.reject("Brak treści do druku"); return }
        DispatchQueue.main.async {
            guard let host = self.bridge?.viewController?.view else { call.reject("Brak widoku"); return }
            PrintJob.current = PrintJob(html: html, title: call.getString("title") ?? "KlasaUp 4", call: call, host: host)
        }
    }
    /** „Drukuj / zapisz PDF”: WKWebView nie obsługuje window.print(), więc systemowy panel druku
        z bieżącą stroną (z regułami @media print – sam arkusz sprawdzianu). PDF: w panelu „Zapisz w Plikach” / gest powiększenia podglądu. */
    @objc func printPage(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let web = self.bridge?.webView else { call.reject("Brak widoku strony"); return }
            let info = UIPrintInfo(dictionary: nil)
            info.outputType = .general
            info.jobName = call.getString("title") ?? "KlasaUp 4"
            let pc = UIPrintInteractionController.shared
            pc.printInfo = info
            pc.printFormatter = web.viewPrintFormatter()
            let done: UIPrintInteractionController.CompletionHandler = { _, completed, error in
                if let error = error { call.reject(error.localizedDescription) } else { call.resolve(["done": completed]) }
            }
            if UIDevice.current.userInterfaceIdiom == .pad {
                pc.present(from: CGRect(x: web.bounds.midX, y: 80, width: 1, height: 1), in: web, animated: true, completionHandler: done)
            } else {
                pc.present(animated: true, completionHandler: done)
            }
        }
    }
    /** ustawienia fabryczne: archiwum zdjęć, alarmy i ustawienia natywne (Face ID, gdy archiwum jest zablokowane).
        Dane strony (localStorage, IndexedDB) czyści web dopiero po udanym wywołaniu. */
    @objc func factoryReset(_ call: CAPPluginCall) {
        let wipe = {
            DispatchQueue.global(qos: .userInitiated).async {
                if let dir = try? Vault.folder(), let files = try? FileManager.default.contentsOfDirectory(at: dir, includingPropertiesForKeys: nil) {
                    for f in files { try? FileManager.default.removeItem(at: f) }
                }
                let center = UNUserNotificationCenter.current()
                center.removeAllPendingNotificationRequests()
                center.removeAllDeliveredNotifications()
                if let id = Bundle.main.bundleIdentifier { UserDefaults.standard.removePersistentDomain(forName: id) }
                call.resolve()
            }
        }
        guard UserDefaults.standard.bool(forKey: "school-archive-biometry") else { wipe(); return }
        let auth = LAContext()
        guard auth.canEvaluatePolicy(.deviceOwnerAuthentication, error: nil) else { call.reject("Archiwum jest zablokowane, a Face ID jest niedostępne"); return }
        auth.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: "Przywrócenie ustawień fabrycznych KlasaUp 4") { ok, _ in
            if ok { wipe() } else { call.reject("Nie potwierdzono tożsamości") }
        }
    }
    /** plan lekcji ze zrzutów ekranu: rozpoznawanie tekstu na urządzeniu (Apple Vision) – zdjęcia nie opuszczają telefonu.
        Wynik: dla każdego obrazu lista linii {text, x, y, w, h} we współrzędnych 0..1, y liczone od góry. */
    @objc func readText(_ call: CAPPluginCall) {
        let images = call.getArray("images", String.self) ?? []
        DispatchQueue.global(qos: .userInitiated).async {
            var pages: [[[String: Any]]] = []
            for item in images {
                autoreleasepool {
                    let b64 = item.components(separatedBy: ",").last ?? item
                    guard let data = Data(base64Encoded: b64, options: .ignoreUnknownCharacters),
                          let image = UIImage(data: data)?.cgImage else { pages.append([]); return }
                    let request = VNRecognizeTextRequest()
                    request.recognitionLevel = .accurate
                    request.usesLanguageCorrection = true
                    let supported = (try? request.supportedRecognitionLanguages()) ?? []
                    let wanted = ["pl-PL", "en-US"].filter { supported.contains($0) }
                    if !wanted.isEmpty { request.recognitionLanguages = wanted }
                    let handler = VNImageRequestHandler(cgImage: image, orientation: .up, options: [:])
                    do { try handler.perform([request]) } catch { pages.append([]); return }
                    let found: [VNRecognizedTextObservation] = request.results ?? []
                    var lines: [[String: Any]] = []
                    for obs in found {
                        guard let text = obs.topCandidates(1).first?.string else { continue }
                        let b = obs.boundingBox
                        lines.append(["text": text, "x": Double(b.minX), "y": Double(1 - b.maxY), "w": Double(b.width), "h": Double(b.height)])
                    }
                    pages.append(lines)
                }
            }
            call.resolve(["pages": pages])
        }
    }
    /** pełna kopia: zdjęcia z prywatnego archiwum (Face ID, gdy archiwum jest zablokowane) */
    @objc func archiveExport(_ call: CAPPluginCall) {
        let read = {
            DispatchQueue.global(qos: .userInitiated).async {
                do {
                    let files = try FileManager.default.contentsOfDirectory(at: Vault.folder(), includingPropertiesForKeys: nil).filter { $0.pathExtension == "paper" }
                    let papers: [[String: Any]] = try files.map { url in
                        let p = try Vault.read(url)
                        return ["id": p.id.uuidString, "name": p.name, "subject": p.subject, "chapter": p.chapter, "pages": p.pages.map { $0.base64EncodedString() }]
                    }
                    call.resolve(["papers": papers])
                } catch { call.reject("Nie udało się odczytać archiwum") }
            }
        }
        guard UserDefaults.standard.bool(forKey: "school-archive-biometry") else { read(); return }
        let auth = LAContext()
        guard auth.canEvaluatePolicy(.deviceOwnerAuthentication, error: nil) else { call.reject("Archiwum jest zablokowane, a Face ID jest niedostępne"); return }
        auth.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: "Kopia zapasowa archiwum sprawdzianów") { ok, _ in
            if ok { read() } else { call.reject("Nie potwierdzono tożsamości") }
        }
    }
    /** wczytanie kopii: zdjęcia trafiają do archiwum; istniejące (to samo id) zostają bez zmian */
    @objc func archiveImport(_ call: CAPPluginCall) {
        let list = call.getArray("papers", [String: Any].self) ?? []
        DispatchQueue.global(qos: .userInitiated).async {
            var added = 0
            for item in list {
                guard let idText = item["id"] as? String, let id = UUID(uuidString: idText),
                      let pages = (item["pages"] as? [String])?.compactMap({ Data(base64Encoded: $0) }), let first = pages.first else { continue }
                if let url = try? Vault.file(id), FileManager.default.fileExists(atPath: url.path) { continue }
                let paper = Paper(id: id, name: item["name"] as? String ?? "Sprawdzian", subject: item["subject"] as? String ?? "", chapter: item["chapter"] as? String ?? "", jpeg: first, more: pages.count > 1 ? Array(pages.dropFirst()) : nil)
                if (try? Vault.save(paper)) != nil { added += 1 }
            }
            call.resolve(["added": added])
        }
    }
    @objc func open(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let host = self.bridge?.viewController, host.presentedViewController == nil else {
                call.reject("Widok jest zajęty"); return
            }
            guard #available(iOS 15.0, *) else { call.reject("Wymagany iOS 15"); return }
            let view: UIViewController
            if call.getString("screen") == "alarms" {
                view = UIHostingController(rootView: AlarmView(theme: AlarmTheme(call.options["theme"] as? [String: Any])))
            } else {
                let subjects = call.options["subjects"] as? [String:[String]] ?? [:]
                view = UIHostingController(rootView: ArchiveView(subjects: subjects))
            }
            host.present(view, animated: true) { call.resolve() }
        }
    }
}

/** jeden wydruk: niewidoczny WKWebView (poza ekranem) → systemowy panel druku → sprzątanie */
final class PrintJob: NSObject, WKNavigationDelegate {
    static var current: PrintJob?
    private let web: WKWebView
    private let call: CAPPluginCall
    private let title: String
    private var finished = false
    init(html: String, title: String, call: CAPPluginCall, host: UIView) {
        self.call = call
        self.title = title
        web = WKWebView(frame: CGRect(x: -3000, y: 0, width: 794, height: 1123), configuration: WKWebViewConfiguration())
        web.isUserInteractionEnabled = false
        web.isOpaque = false
        super.init()
        web.navigationDelegate = self
        host.addSubview(web)
        web.loadHTMLString(html, baseURL: nil)
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.35) { self.present() }
    }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) { finish(error) }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) { finish(error) }
    private func present() {
        let info = UIPrintInfo(dictionary: nil)
        info.outputType = .general
        info.jobName = title
        let pc = UIPrintInteractionController.shared
        pc.printInfo = info
        pc.printFormatter = web.viewPrintFormatter()
        let done: UIPrintInteractionController.CompletionHandler = { _, completed, error in self.finish(error, completed) }
        if UIDevice.current.userInterfaceIdiom == .pad, let host = web.superview {
            pc.present(from: CGRect(x: host.bounds.midX, y: 80, width: 1, height: 1), in: host, animated: true, completionHandler: done)
        } else {
            pc.present(animated: true, completionHandler: done)
        }
    }
    private func finish(_ error: Error?, _ completed: Bool = false) {
        if finished { return }
        finished = true
        web.navigationDelegate = nil
        web.removeFromSuperview()
        if let error = error { call.reject(error.localizedDescription) } else { call.resolve(["done": completed]) }
        PrintJob.current = nil
    }
}
