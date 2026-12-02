import SwiftUI
import UIKit
import UserNotifications

/// Jeden budzik: nazwa, godzina, dni tygodnia (1 = niedziela … 7 = sobota, jak w Calendar), włączony.
struct SchoolAlarm: Codable, Equatable {
    var name: String
    var hour: Int
    var minute: Int
    var days: [Int]
    var on: Bool
}

private func rgb(_ v: Int, _ a: Double = 1) -> Color {
    Color(red: Double((v >> 16) & 255) / 255, green: Double((v >> 8) & 255) / 255, blue: Double(v & 255) / 255, opacity: a)
}

@available(iOS 15.0, *)
struct AlarmView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var alarms: [SchoolAlarm] = AlarmView.load()
    @State private var sel = 0
    @State private var hour = 7
    @State private var minute = 0
    @State private var dragMinutes: Bool? = nil
    @State private var showWheel = false
    @State private var showRename = false
    @State private var renameIndex = 0
    @State private var nameDraft = ""
    @State private var message = ""

    private let center = UNUserNotificationCenter.current()
    private static let storeKey = "level4.alarms.v2"
    private let order = [2, 3, 4, 5, 6, 7, 1]
    private let short = [1: "Nd", 2: "Pn", 3: "Wt", 4: "Śr", 5: "Cz", 6: "Pt", 7: "Sb"]
    private let bg = rgb(0x0A0F2E), card = rgb(0x18204F), line = rgb(0x34407F)
    private let yellow = rgb(0xFFD66B), blue = rgb(0x7CC4FF), ink = rgb(0x1B1B1B)
    private let feedback = UISelectionFeedbackGenerator()
    private func accent(_ i: Int) -> Color { i == 0 ? yellow : blue }

    static func load() -> [SchoolAlarm] {
        if let d = UserDefaults.standard.data(forKey: storeKey),
           let a = try? JSONDecoder().decode([SchoolAlarm].self, from: d), a.count == 2 { return a }
        return [SchoolAlarm(name: "Pobudka do szkoły", hour: 7, minute: 0, days: [2, 3, 4, 5, 6], on: false),
                SchoolAlarm(name: "Wieczorne przypomnienie", hour: 19, minute: 30, days: [2, 3, 4, 5, 6], on: false)]
    }

    var body: some View {
        ZStack {
            LinearGradient(colors: [bg, rgb(0x141B4A)], startPoint: .top, endPoint: .bottom).ignoresSafeArea()
            ScrollView {
                VStack(spacing: 18) {
                    header
                    tabs
                    clock.frame(width: 270, height: 270).padding(.vertical, 4)
                    digital
                    Button { Task { await setAlarm() } } label: {
                        Label("Ustaw alarm", systemImage: "plus.circle")
                            .font(.system(size: 22, weight: .heavy, design: .rounded))
                            .frame(maxWidth: .infinity, minHeight: 58)
                            .background(yellow, in: Capsule()).foregroundColor(ink)
                            .shadow(color: yellow.opacity(0.35), radius: 12, y: 4)
                    }
                    if !message.isEmpty {
                        Text(message).font(.footnote.weight(.semibold)).foregroundColor(.white.opacity(0.8)).multilineTextAlignment(.center)
                    }
                    HStack(spacing: 8) {
                        Image(systemName: "alarm")
                        Text("Twoje alarmy").fontWeight(.heavy)
                        Text("(maks. 2)").foregroundColor(.white.opacity(0.6))
                        Spacer()
                    }.font(.system(size: 19, design: .rounded)).foregroundColor(.white)
                    ForEach(0..<2, id: \.self) { alarmCard($0) }
                }.padding(.horizontal, 18).padding(.bottom, 30)
            }
        }
        .preferredColorScheme(.dark)
        .sheet(isPresented: $showWheel) { wheel }
        .sheet(isPresented: $showRename) { rename }
        .onChange(of: sel) { _ in pick() }
        .task { await migrate(); pick() }
    }

    // MARK: nagłówek i przełącznik Alarm 1 / Alarm 2
    private var header: some View {
        HStack(spacing: 14) {
            Button { dismiss() } label: {
                Image(systemName: "chevron.left").font(.title3.weight(.bold)).frame(width: 50, height: 50)
                    .overlay(RoundedRectangle(cornerRadius: 14).stroke(line, lineWidth: 2))
            }.accessibilityLabel("Wstecz")
            VStack(alignment: .leading, spacing: 2) {
                Text("Budzik").font(.system(size: 30, weight: .heavy, design: .rounded))
                Label("Twój szkolny budzik", systemImage: "graduationcap").font(.subheadline).foregroundColor(.white.opacity(0.75))
            }
            Spacer()
            Button { Task { await test() } } label: {
                Image(systemName: "bell.badge").font(.title3.weight(.semibold)).frame(width: 50, height: 50)
                    .overlay(RoundedRectangle(cornerRadius: 14).stroke(line, lineWidth: 2))
            }.accessibilityLabel("Sprawdź dźwięk")
        }.foregroundColor(.white).padding(.top, 8)
    }

    private var tabs: some View {
        HStack(spacing: 4) {
            ForEach(0..<2, id: \.self) { i in
                Button { withAnimation(.easeOut(duration: 0.2)) { sel = i } } label: {
                    Label("Alarm \(i + 1)", systemImage: "alarm")
                        .font(.system(size: 18, weight: .bold, design: .rounded))
                        .frame(maxWidth: .infinity, minHeight: 46)
                        .background(sel == i ? yellow : .clear, in: Capsule())
                        .foregroundColor(sel == i ? ink : .white.opacity(0.75))
                }
            }
        }.padding(5).background(card, in: Capsule()).overlay(Capsule().stroke(line, lineWidth: 1.5))
    }

    // MARK: tarcza – przeciąganie wskazówek
    private var clock: some View {
        GeometryReader { g in
            let r = min(g.size.width, g.size.height) / 2
            ZStack {
                Circle().fill(RadialGradient(colors: [rgb(0x1E2760), bg], center: .center, startRadius: 0, endRadius: r))
                Circle().stroke(LinearGradient(colors: [blue, rgb(0x8E7CFF, 0.5)], startPoint: .top, endPoint: .bottom), lineWidth: 3)
                    .shadow(color: blue.opacity(0.7), radius: 16)
                ForEach(0..<60, id: \.self) { i in
                    Capsule().fill(Color.white.opacity(i % 5 == 0 ? 0.9 : 0.25))
                        .frame(width: i % 5 == 0 ? 3 : 1.5, height: i % 5 == 0 ? 11 : 6)
                        .offset(y: -r + 14).rotationEffect(.degrees(Double(i) * 6))
                }
                ForEach(1...12, id: \.self) { n in
                    Text("\(n)").font(.system(size: 24, weight: .bold, design: .rounded)).foregroundColor(.white)
                        .position(x: r + CGFloat(sin(Double(n) * .pi / 6)) * r * 0.72,
                                  y: r - CGFloat(cos(Double(n) * .pi / 6)) * r * 0.72)
                }
                hand(Double(hour % 12) * 30 + Double(minute) / 2, length: r * 0.48, width: 10, color: rgb(0xC9CFFF), active: dragMinutes == false)
                hand(Double(minute) * 6, length: r * 0.7, width: 7, color: yellow, active: dragMinutes == true)
                Circle().fill(bg).frame(width: 22, height: 22).overlay(Circle().stroke(yellow, lineWidth: 5))
            }
            .frame(width: 2 * r, height: 2 * r)
            .contentShape(Circle())
            .highPriorityGesture(DragGesture(minimumDistance: 0)
                .onChanged { drag($0.location, r) }
                .onEnded { _ in withAnimation(.easeOut(duration: 0.15)) { dragMinutes = nil } })
        }
        .accessibilityElement().accessibilityLabel(String(format: "Godzina %02d:%02d", hour, minute))
        .accessibilityAdjustableAction { d in
            let t = (hour * 60 + minute + (d == .increment ? 5 : -5) + 1440) % 1440
            hour = t / 60; minute = t % 60
        }
    }

    private func hand(_ deg: Double, length: CGFloat, width: CGFloat, color: Color, active: Bool) -> some View {
        Capsule().fill(color).frame(width: active ? width + 3 : width, height: length)
            .shadow(color: color.opacity(active ? 0.9 : 0.4), radius: active ? 10 : 4)
            .offset(y: -length / 2).rotationEffect(.degrees(deg))
    }

    private func dist(_ a: Double, _ b: Double) -> Double { let d = abs(a - b).truncatingRemainder(dividingBy: 360); return min(d, 360 - d) }

    private func drag(_ p: CGPoint, _ r: CGFloat) {
        let dx = Double(p.x - r), dy = Double(r - p.y)
        guard dx * dx + dy * dy > 144 else { return }
        var deg = atan2(dx, dy) * 180 / .pi
        if deg < 0 { deg += 360 }
        if dragMinutes == nil {
            feedback.prepare()
            let h = Double(hour % 12) * 30 + Double(minute) / 2
            dragMinutes = dist(deg, Double(minute) * 6) <= dist(deg, h)
        }
        if dragMinutes == true {
            let m = Int((deg / 6).rounded()) % 60
            guard m != minute else { return }
            if minute >= 45 && m < 15 { hour = (hour + 1) % 24 } else if minute < 15 && m >= 45 { hour = (hour + 23) % 24 }
            minute = m
        } else {
            let h12 = ((Int(((deg - Double(minute) / 2) / 30).rounded()) % 12) + 12) % 12
            let old = hour % 12
            guard h12 != old else { return }
            var pm = hour >= 12
            if (old == 11 && h12 == 0) || (old == 0 && h12 == 11) { pm.toggle() }
            hour = h12 + (pm ? 12 : 0)
        }
        feedback.selectionChanged()
    }

    // MARK: cyfrowa godzina (stuknij → koło wyboru)
    private var digital: some View {
        Button { showWheel = true } label: {
            HStack(spacing: 14) {
                Image(systemName: "alarm").font(.system(size: 30, weight: .semibold)).foregroundColor(.white.opacity(0.8))
                Text(String(format: "%02d:%02d", hour, minute)).font(.system(size: 50, weight: .heavy, design: .rounded)).monospacedDigit()
            }
            .foregroundColor(.white).padding(.horizontal, 28).padding(.vertical, 8)
            .background(card, in: RoundedRectangle(cornerRadius: 22))
            .overlay(RoundedRectangle(cornerRadius: 22).stroke(line, lineWidth: 2))
        }.accessibilityHint("Stuknij, aby wybrać godzinę z listy")
    }

    private var wheelDate: Binding<Date> {
        Binding(get: { Calendar.current.date(bySettingHour: hour, minute: minute, second: 0, of: Date()) ?? Date() },
                set: { let c = Calendar.current.dateComponents([.hour, .minute], from: $0); hour = c.hour ?? 0; minute = c.minute ?? 0 })
    }

    private var wheel: some View {
        NavigationView {
            DatePicker("Godzina", selection: wheelDate, displayedComponents: .hourAndMinute)
                .datePickerStyle(.wheel).labelsHidden().environment(\.locale, Locale(identifier: "pl_PL"))
                .navigationTitle("Alarm \(sel + 1)").navigationBarTitleDisplayMode(.inline)
                .toolbar { Button("Gotowe") { showWheel = false } }
        }
    }

    // MARK: karta budzika: godzina, nazwa (ołówek), dni, przełącznik
    private func alarmCard(_ i: Int) -> some View {
        let a = alarms[i], c = accent(i)
        return HStack(spacing: 12) {
            Image(systemName: "alarm").font(.system(size: 30, weight: .semibold)).foregroundColor(ink)
                .frame(width: 62, height: 62).background(c, in: RoundedRectangle(cornerRadius: 16))
            VStack(alignment: .leading, spacing: 6) {
                Text(String(format: "%02d:%02d", a.hour, a.minute)).font(.system(size: 32, weight: .heavy, design: .rounded))
                    .foregroundColor(i == 0 ? yellow : .white).monospacedDigit()
                Button { renameIndex = i; nameDraft = a.name; showRename = true } label: {
                    HStack(spacing: 6) { Text(a.name).lineLimit(1); Image(systemName: "pencil") }
                        .font(.system(size: 16, weight: .semibold)).foregroundColor(.white.opacity(0.9))
                }.accessibilityLabel("Zmień nazwę: \(a.name)")
                HStack(spacing: 4) {
                    ForEach(order, id: \.self) { d in
                        let onDay = a.days.contains(d)
                        Button { toggleDay(i, d) } label: {
                            Text(short[d] ?? "").font(.system(size: 13, weight: .bold, design: .rounded))
                                .frame(minWidth: 32, minHeight: 30)
                                .background(onDay ? rgb(0x2F3D8F) : .clear, in: Capsule())
                                .overlay(Capsule().stroke(onDay ? blue.opacity(0.7) : line, lineWidth: 1))
                                .foregroundColor(onDay ? .white : .white.opacity(0.4))
                        }.accessibilityLabel("\(short[d] ?? ""), \(onDay ? "włączony" : "wyłączony")")
                    }
                }
            }
            Spacer(minLength: 0)
            Toggle("", isOn: Binding(get: { alarms[i].on }, set: { v in alarms[i].on = v; Task { await apply() } }))
                .labelsHidden().tint(c)
        }
        .padding(14)
        .background(LinearGradient(colors: [i == 0 ? rgb(0x2A2440) : card, card], startPoint: .leading, endPoint: .trailing),
                    in: RoundedRectangle(cornerRadius: 24))
        .overlay(RoundedRectangle(cornerRadius: 24).stroke(sel == i ? c : line, lineWidth: sel == i ? 2.5 : 1.5))
        .shadow(color: sel == i ? c.opacity(0.3) : .clear, radius: 12)
        .contentShape(Rectangle())
        .onTapGesture { withAnimation(.easeOut(duration: 0.2)) { sel = i } }
    }

    private var rename: some View {
        NavigationView {
            Form {
                TextField("Nazwa budzika", text: $nameDraft).font(.title3)
                Section("Podpowiedzi") {
                    ForEach(["Pobudka do szkoły", "Wieczorne przypomnienie", "Odrabianie lekcji", "Trening", "Spakuj plecak"], id: \.self) { s in
                        Button(s) { nameDraft = s }
                    }
                }
            }
            .navigationTitle("Nazwa alarmu \(renameIndex + 1)").navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Anuluj") { showRename = false } }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Zapisz") {
                        let n = nameDraft.trimmingCharacters(in: .whitespacesAndNewlines)
                        if !n.isEmpty { alarms[renameIndex].name = String(n.prefix(40)) }
                        showRename = false
                        Task { await apply() }
                    }
                }
            }
        }
    }

    // MARK: logika
    private func pick() { hour = alarms[sel].hour; minute = alarms[sel].minute }

    private func toggleDay(_ i: Int, _ d: Int) {
        if let k = alarms[i].days.firstIndex(of: d) { alarms[i].days.remove(at: k) } else { alarms[i].days.append(d) }
        feedback.selectionChanged()
        Task { await apply() }
    }

    @MainActor private func setAlarm() async {
        alarms[sel].hour = hour; alarms[sel].minute = minute; alarms[sel].on = true
        if alarms[sel].days.isEmpty { alarms[sel].days = [2, 3, 4, 5, 6] }
        await apply()
        if message.hasPrefix("Zapisano") { message = String(format: "Ustawiono „%@” na %02d:%02d.", alarms[sel].name, hour, minute) }
    }

    private func persist() {
        if let d = try? JSONEncoder().encode(alarms) { UserDefaults.standard.set(d, forKey: AlarmView.storeKey) }
    }

    /// Zapisuje budziki i układa powiadomienia od nowa (identyfikator: level4.alarm.<nr>.<dzień>).
    @MainActor private func apply() async {
        persist()
        let pending = await center.pendingNotificationRequests().map(\.identifier)
        center.removePendingNotificationRequests(withIdentifiers: pending.filter { $0.hasPrefix("level4.alarm.") || $0.hasPrefix("level4.wakeup.") })
        guard alarms.contains(where: { $0.on && !$0.days.isEmpty }) else { message = "Budziki są wyłączone."; return }
        do {
            guard try await center.requestAuthorization(options: [.alert, .sound]) else {
                message = "Włącz powiadomienia dla KlasaUp 4 w ustawieniach iPhone’a."; return
            }
            for (i, a) in alarms.enumerated() where a.on {
                for d in a.days {
                    var c = DateComponents(); c.weekday = d; c.hour = a.hour; c.minute = a.minute
                    let n = UNMutableNotificationContent()
                    n.title = "⏰ " + a.name
                    n.body = String(format: "KlasaUp 4 · %02d:%02d", a.hour, a.minute)
                    n.sound = .default
                    try await center.add(UNNotificationRequest(identifier: "level4.alarm.\(i).\(d)", content: n,
                                                               trigger: UNCalendarNotificationTrigger(dateMatching: c, repeats: true)))
                }
            }
            message = "Zapisano. Dźwięk zależy od ustawień powiadomień i trybu skupienia."
        } catch { message = error.localizedDescription }
    }

    /// Przenosi pobudki ze starego budzika (level4.wakeup.<dzień>.<slot>), jeśli nowych jeszcze nie ma.
    @MainActor private func migrate() async {
        guard UserDefaults.standard.data(forKey: AlarmView.storeKey) == nil else { return }
        var found = false
        for r in await center.pendingNotificationRequests() where r.identifier.hasPrefix("level4.wakeup.") {
            let p = r.identifier.split(separator: ".")
            guard p.count == 4, let d = Int(p[2]), let s = Int(p[3]), s < 2,
                  let c = (r.trigger as? UNCalendarNotificationTrigger)?.dateComponents else { continue }
            if !found { alarms[0].days = []; alarms[1].days = []; found = true }
            alarms[s].hour = c.hour ?? 7; alarms[s].minute = c.minute ?? 0; alarms[s].on = true
            if !alarms[s].days.contains(d) { alarms[s].days.append(d) }
        }
        if found { await apply(); message = "" }
    }

    /// Dzwonek w nagłówku: próbne powiadomienie za 5 sekund.
    @MainActor private func test() async {
        guard (try? await center.requestAuthorization(options: [.alert, .sound])) == true else {
            message = "Włącz powiadomienia dla KlasaUp 4 w ustawieniach iPhone’a."; return
        }
        let n = UNMutableNotificationContent(); n.title = "⏰ " + alarms[sel].name; n.body = "Tak zabrzmi budzik."; n.sound = .default
        try? await center.add(UNNotificationRequest(identifier: "level4.test", content: n, trigger: UNTimeIntervalNotificationTrigger(timeInterval: 5, repeats: false)))
        message = "Próbny dzwonek za 5 sekund."
    }
}
