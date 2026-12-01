private struct Paper: Codable, Identifiable {
    let id: UUID
    let name, subject, chapter: String
    let jpeg: Data
}

private enum Vault {
    static func folder() throws -> URL {
        let fm = FileManager.default
        var url = try fm.url(for:.applicationSupportDirectory,in:.userDomainMask,appropriateFor:nil,create:true).appendingPathComponent("SchoolArchive",isDirectory:true)
        try fm.createDirectory(at:url,withIntermediateDirectories:true,attributes:[.protectionKey:FileProtectionType.complete])
        var flags = URLResourceValues(); flags.isExcludedFromBackup = true
        try url.setResourceValues(flags)
        return url
    }
    static func file(_ id: UUID) throws -> URL { try folder().appendingPathComponent(id.uuidString).appendingPathExtension("paper") }
    static func save(_ item: Paper) throws {
        try JSONEncoder().encode(item).write(to:file(item.id),options:[.atomic,.completeFileProtection])
    }
    static func read(_ url: URL) throws -> Paper { try JSONDecoder().decode(Paper.self,from:Data(contentsOf:url)) }
}

private struct SourcePicker: UIViewControllerRepresentable {
    let camera: Bool
    let finished: (UIImage?) -> Void
    func makeCoordinator() -> Coordinator { Coordinator(finished) }
    class Coordinator: NSObject, UINavigationControllerDelegate, UIImagePickerControllerDelegate, PHPickerViewControllerDelegate {
        let finished: (UIImage?) -> Void
        init(_ finished: @escaping (UIImage?) -> Void) { self.finished = finished }
        func imagePickerControllerDidCancel(_ picker: UIImagePickerController) { finished(nil) }
        func imagePickerController(_ picker: UIImagePickerController,didFinishPickingMediaWithInfo info: [UIImagePickerController.InfoKey:Any]) { finished(info[.originalImage] as? UIImage) }
        func picker(_ picker: PHPickerViewController,didFinishPicking results: [PHPickerResult]) {
            guard let provider = results.first?.itemProvider else { finished(nil); return }
            provider.loadObject(ofClass:UIImage.self) { image,_ in DispatchQueue.main.async { self.finished(image as? UIImage) } }
        }
    }
    func makeUIViewController(context: Context) -> UIViewController {
        if camera {
            let vc = UIImagePickerController(); vc.sourceType = .camera; vc.delegate = context.coordinator; return vc
        }
        var config = PHPickerConfiguration(); config.filter = .images; config.selectionLimit = 1
        let vc = PHPickerViewController(configuration:config); vc.delegate = context.coordinator; return vc
    }
    func updateUIViewController(_ vc: UIViewController,context: Context) {}
}

@available(iOS 15.0, *)
private struct PaperEditor: View {
    let image: UIImage
    let subjects: [String:[String]]
    let saved: () -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var subject = ""
    @State private var chapter = ""
    @State private var name = ""
    @State private var error = ""
    @State private var masks: [CGRect] = []
    @State private var current: CGRect?
    private func rect(_ a: CGPoint,_ b: CGPoint,_ size: CGSize) -> CGRect {
        func clamp(_ v: CGFloat) -> CGFloat { min(1,max(0,v)) }
        let x = clamp(a.x/size.width), y = clamp(a.y/size.height)
        let u = clamp(b.x/size.width), v = clamp(b.y/size.height)
        return CGRect(x:min(x,u),y:min(y,v),width:abs(x-u),height:abs(y-v))
    }
    var body: some View {
        Form {
            TextField("Nazwa sprawdzianu",text:$name)
            Picker("Przedmiot",selection:$subject) { ForEach(subjects.keys.sorted(),id:\.self) { Text($0) } }
            Picker("Dział",selection:$chapter) { ForEach(subjects[subject] ?? [],id:\.self) { Text($0) } }
            Text("Przeciągnij palcem po danych do zakrycia. Sprawdź każdy prostokąt przed zapisem.")
            Image(uiImage:image).resizable().aspectRatio(contentMode:.fit).overlay(
                GeometryReader { geo in
                    ZStack(alignment:.topLeading) {
                        Color.clear
                        ForEach(Array((masks + (current.map { [$0] } ?? [])).enumerated()),id:\.offset) { pair in
                            let r = pair.element
                            Rectangle().fill(Color.black).frame(width:r.width*geo.size.width,height:r.height*geo.size.height)
                                .offset(x:r.minX*geo.size.width,y:r.minY*geo.size.height)
                        }
                    }.contentShape(Rectangle()).gesture(DragGesture(minimumDistance:0)
                        .onChanged { current = rect($0.startLocation,$0.location,geo.size) }
                        .onEnded { let r = rect($0.startLocation,$0.location,geo.size); if r.width>0 && r.height>0 { masks.append(r) }; current = nil })
                })
            Button("Cofnij ostatnie zakrycie") { masks.removeLast() }.disabled(masks.isEmpty)
            Button("Zapisz widoczną wersję") { save() }.disabled(name.trimmingCharacters(in:.whitespacesAndNewlines).isEmpty || chapter.isEmpty)
            if !error.isEmpty { Text(error) }
        }.onAppear { subject = subjects.keys.sorted().first ?? ""; chapter = subjects[subject]?.first ?? "" }
        .onChange(of:subject) { chapter = subjects[$0]?.first ?? "" }
    }
    private func save() {
        let factor = min(image.scale,3200/max(image.size.width,image.size.height))
        let size = CGSize(width:max(1,(image.size.width*factor).rounded()),height:max(1,(image.size.height*factor).rounded()))
        let fmt = UIGraphicsImageRendererFormat(); fmt.scale = 1; fmt.opaque = true
        let raster = UIGraphicsImageRenderer(size:size,format:fmt).image { ctx in
            let bounds = CGRect(origin:.zero,size:size)
            UIColor.white.setFill(); ctx.fill(bounds); image.draw(in:bounds)
            UIColor.black.setFill()
            for r in masks { ctx.fill(CGRect(x:r.minX*size.width,y:r.minY*size.height,width:r.width*size.width,height:r.height*size.height).integral) }
        }
        do {
            guard let data = raster.jpegData(compressionQuality:0.92) else { throw CocoaError(.fileWriteUnknown) }
            try Vault.save(Paper(id:UUID(),name:name,subject:subject,chapter:chapter,jpeg:data))
            saved(); dismiss()
        } catch { self.error = error.localizedDescription }
    }
}

private struct DraftImage: Identifiable { let id = UUID(); let image: UIImage }
private struct PaperRow: Identifiable { let id: UUID; let name, subject, chapter: String }
@available(iOS 15.0, *)
struct ArchiveView: View {
    let subjects: [String:[String]]
    @Environment(\.dismiss) private var dismiss
    @AppStorage("school-archive-biometry") private var locked = false
    @State private var unlocked = false
    @State private var rows: [PaperRow] = []
    @State private var preview: DraftImage?
    @State private var draft: DraftImage?
    @State private var picker = false
    @State private var camera = false
    @State private var pendingImage: UIImage?
    @State private var error = ""
    @State private var deletion: PaperRow?
    @State private var generation = UUID()
    private var allowed: Bool { !locked || unlocked }
    var body: some View {
        NavigationView {
            List {
                if allowed {
                    Button(locked ? "Wyłącz Face ID" : "Włącz Face ID") { authenticate(toggle:true) }
                    Button("Zrób zdjęcie") { camera = true; picker = true }.disabled(!UIImagePickerController.isSourceTypeAvailable(.camera))
                    Button("Wybierz z galerii") { camera = false; picker = true }
                    ForEach(rows) { row in
                        VStack(alignment:.leading) {
                            Button(row.name) {
                                do {
                                    if let image = UIImage(data:try Vault.read(Vault.file(row.id)).jpeg) { preview = DraftImage(image:image) }
                                } catch { self.error = error.localizedDescription }
                            }
                            Text(row.subject + " · " + row.chapter).font(.caption)
                            Button("Usuń",role:.destructive) { deletion = row }
                        }.buttonStyle(.borderless)
                    }
                } else { Button("Odblokuj przez Face ID") { authenticate(toggle:false) } }
                if !error.isEmpty { Text(error) }
            }.navigationTitle("Archiwum zdjęć").toolbar { Button("Gotowe") { dismiss() } }
        }.onAppear { refresh() }
        .onReceive(NotificationCenter.default.publisher(for:UIApplication.didEnterBackgroundNotification)) { _ in
            generation = UUID(); unlocked = false; preview = nil; draft = nil; pendingImage = nil; picker = false; deletion = nil; rows = []; dismiss()
        }
        .sheet(isPresented:$picker,onDismiss:{
            if allowed, let image = pendingImage { draft = DraftImage(image:image) }
            pendingImage = nil
        }) {
            let token = generation
            SourcePicker(camera:camera) { image in if token == generation { pendingImage = image; picker = false } }
        }
        .sheet(item:$draft) { item in NavigationView { PaperEditor(image:item.image,subjects:subjects,saved:refresh).navigationTitle("Nowe zdjęcie").toolbar { Button("Anuluj") { draft = nil } } } }
        .sheet(item:$preview) { item in NavigationView { Image(uiImage:item.image).resizable().scaledToFit().toolbar { Button("Zamknij") { preview = nil } } } }
        .alert(item:$deletion) { row in Alert(title:Text("Usunąć zdjęcie „"+row.name+"”?"),primaryButton:.destructive(Text("Usuń")) {
            do { try FileManager.default.removeItem(at:Vault.file(row.id)); refresh() } catch { self.error = error.localizedDescription }
        },secondaryButton:.cancel(Text("Anuluj"))) }
    }
    private func refresh() {
        guard allowed else { return }
        do {
            let files = try FileManager.default.contentsOfDirectory(at:Vault.folder(),includingPropertiesForKeys:nil)
            rows = try files.filter { $0.pathExtension == "paper" }.map { file in
                let item = try Vault.read(file); return PaperRow(id:item.id,name:item.name,subject:item.subject,chapter:item.chapter)
            }.sorted { $0.name.localizedStandardCompare($1.name) == .orderedAscending }
        } catch { self.error = error.localizedDescription }
    }
    private func authenticate(toggle: Bool) {
        let token = generation
        let auth = LAContext()
        guard auth.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics,error:nil), auth.biometryType == .faceID else { error = "Face ID jest niedostępne."; return }
        auth.evaluatePolicy(.deviceOwnerAuthenticationWithBiometrics,localizedReason:"Dostęp do archiwum sprawdzianów") { success,_ in
            DispatchQueue.main.async {
                guard token == generation else { return }
                if success { unlocked = true; if toggle { locked.toggle() }; error = ""; refresh() }
                else { error = "Nie potwierdzono tożsamości." }
            }
        }
    }
}
