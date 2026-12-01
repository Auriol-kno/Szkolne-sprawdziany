@available(iOS 15.0, *)
struct AlarmView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var day = Calendar.current.component(.weekday, from: Date())
    @State private var slot = 0
    @State private var hour = 7
    @State private var minute = 0
    @State private var minutesHand = false
    @State private var scheduled: [String:DateComponents] = [:]
    @State private var busy = true
    @State private var message = ""
    private let days = ["Niedziela","Poniedziałek","Wtorek","Środa","Czwartek","Piątek","Sobota"]
    private let center = UNUserNotificationCenter.current()
    private func key(_ slot: Int) -> String { "level4.wakeup.\(day).\(slot)" }
    private func selectTime() {
        hour = scheduled[key(slot)]?.hour ?? 7
        minute = scheduled[key(slot)]?.minute ?? 0
    }
    private func hand(_ angle: Double, length: CGFloat, width: CGFloat) -> some View {
        Capsule().fill(Color.primary).frame(width: width, height: length)
            .offset(y: -length/2).rotationEffect(.degrees(angle))
    }
    var body: some View {
        NavigationView {
            Form {
                Picker("Dzień", selection:$day) {
                    ForEach([2,3,4,5,6,7,1],id:\.self) { Text(days[$0-1]).tag($0) }
                }
                Picker("Pobudka", selection:$slot) {
                    ForEach(0..<2) { i in
                        Text(scheduled[key(i)].map { String(format:"%d · %02d:%02d", i+1,$0.hour ?? 0,$0.minute ?? 0) } ?? "\(i+1) · wolna").tag(i)
                    }
                }.pickerStyle(.segmented)
                Picker("Wskazówka",selection:$minutesHand) {
                    Text("Godziny").tag(false); Text("Minuty").tag(true)
                }.pickerStyle(.segmented)
                HStack { Spacer()
                    ZStack {
                        Circle().stroke()
                        ForEach(1...12,id:\.self) { n in
                            Text(String(n)).offset(x: CGFloat(sin(Double(n)*(.pi/6)))*88,y: -CGFloat(cos(Double(n)*(.pi/6)))*88)
                        }
                        hand(Double(hour%12)*30+Double(minute)/2,length:52,width:5)
                        hand(Double(minute)*6,length:75,width:2)
                    }.frame(width:210,height:210).contentShape(Circle())
                    .gesture(DragGesture(minimumDistance:0).onChanged { e in
                        let turn = atan2(Double(e.location.x-105),Double(105-e.location.y))/(2 * .pi)+1
                        if minutesHand { minute = Int((turn*60).rounded())%60 }
                        else { hour = (hour/12)*12 + Int((turn*12).rounded())%12 }
                    }).accessibilityHidden(true)
                    Spacer()
                }
                Stepper(String(format:"Godzina: %02d",hour),value:$hour,in:0...23)
                Stepper(String(format:"Minuty: %02d",minute),value:$minute,in:0...59)
                Button("Zatwierdź " + String(format:"%02d:%02d",hour,minute)) {
                    busy = true
                    Task { await save() }
                }
                if scheduled[key(slot)] != nil {
                    Button("Usuń pobudkę",role:.destructive) {
                        center.removePendingNotificationRequests(withIdentifiers:[key(slot)])
                        scheduled.removeValue(forKey:key(slot)); selectTime(); message = "Usunięto pobudkę."
                    }
                }
                Text(message.isEmpty ? "Pobudka powtarza się co tydzień. Dźwięk zależy od ustawień powiadomień i trybu skupienia." : message)
            }.disabled(busy).navigationTitle("Budzik")
            .toolbar { Button("Gotowe") { dismiss() } }
        }.onChange(of:day) { _ in selectTime() }.onChange(of:slot) { _ in selectTime() }
        .task {
            for r in await center.pendingNotificationRequests() where r.identifier.hasPrefix("level4.wakeup.") {
                scheduled[r.identifier] = (r.trigger as? UNCalendarNotificationTrigger)?.dateComponents
            }
            selectTime(); busy = false
        }
    }
    @MainActor private func save() async {
        defer { busy = false }
        do {
            guard try await center.requestAuthorization(options:[.alert,.sound]) else {
                message = "Włącz powiadomienia dla LEVEL 4 w ustawieniach iPhone’a."; return
            }
            var date = DateComponents(); date.weekday = day; date.hour = hour; date.minute = minute
            let content = UNMutableNotificationContent(); content.title = "LEVEL 4"; content.body = "Czas na pobudkę!"; content.sound = .default
            try await center.add(UNNotificationRequest(identifier:key(slot),content:content,trigger:UNCalendarNotificationTrigger(dateMatching:date,repeats:true)))
            scheduled[key(slot)] = date; message = "Zapisano pobudkę."
        } catch { message = error.localizedDescription }
    }
}
