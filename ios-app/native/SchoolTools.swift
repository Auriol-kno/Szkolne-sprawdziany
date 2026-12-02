import Capacitor
import SwiftUI
import UserNotifications
import LocalAuthentication
import PhotosUI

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
        CAPPluginMethod(name: "archiveImport", returnType: CAPPluginReturnPromise)
    ]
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
