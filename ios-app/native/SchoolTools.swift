import Capacitor
import SwiftUI
import UserNotifications
import LocalAuthentication
import PhotosUI

class SchoolController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(SchoolTools())
    }
}

@objc(SchoolTools)
class SchoolTools: CAPPlugin, CAPBridgedPlugin {
    let identifier = "SchoolTools"
    let jsName = "SchoolTools"
    let pluginMethods = [CAPPluginMethod(name: "open", returnType: CAPPluginReturnPromise)]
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
