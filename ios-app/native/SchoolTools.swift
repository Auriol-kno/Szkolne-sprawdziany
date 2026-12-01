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
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "open", returnType: CAPPluginReturnPromise)]
    @objc func open(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let host = self.bridge?.viewController, host.presentedViewController == nil else {
                call.reject("Widok jest zajęty"); return
            }
            guard #available(iOS 15.0, *) else { call.reject("Wymagany iOS 15"); return }
            let view: UIViewController
            if call.getString("screen") == "alarms" {
                view = UIHostingController(rootView: AlarmView())
            } else {
                let subjects = call.options["subjects"] as? [String:[String]] ?? [:]
                view = UIHostingController(rootView: ArchiveView(subjects: subjects))
            }
            host.present(view, animated: true) { call.resolve() }
        }
    }
}
