import { execSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
const root = new URL('./ios/App/App/', import.meta.url);
const file = name => new URL(name, root);
const delegate = file('AppDelegate.swift');
let source = (await readFile(delegate,'utf8')).split('// LEVEL 4 native views')[0];
for (const name of ['SchoolTools', 'AlarmView', 'ArchiveView']) {
  source += '\n// LEVEL 4 native views\n' + await readFile(new URL('./native/'+name+'.swift', import.meta.url),'utf8');
}
await writeFile(delegate,source);
const board = file('Base.lproj/Main.storyboard');
await writeFile(board,(await readFile(board,'utf8')).replace('customClass="CAPBridgeViewController" customModule="Capacitor"', 'customClass="SchoolController" customModule="App" customModuleProvider="target"'));
const plist = file('Info.plist');
let xml = await readFile(plist,'utf8');
for (const [key,reason] of Object.entries({NSPhotoLibraryAddUsageDescription:'Zapis kodu QR planu lekcji w Zdjęciach.',NSCameraUsageDescription:'Aparat służy do odczytu kodów QR, zdjęć planu i sprawdzianów.', NSFaceIDUsageDescription:'Odblokowanie prywatnego archiwum sprawdzianów.'})) {
  if (!xml.includes('<key>'+key+'</key>')) xml = xml.replace('</dict>\n</plist>', '<key>'+key+'</key><string>'+reason+'</string>\n</dict>\n</plist>');
}
// nazwa pod ikoną na iPhonie
xml = xml.replace(/<key>CFBundleDisplayName<\/key>\s*<string>[^<]*<\/string>/, '<key>CFBundleDisplayName</key>\n\t<string>KlasaUp 4</string>');
if (!xml.includes('<key>CFBundleDisplayName</key>')) xml = xml.replace('</dict>\n</plist>', '<key>CFBundleDisplayName</key><string>KlasaUp 4</string>\n</dict>\n</plist>');
// język aplikacji: polski (App Store pokazuje języki z folderów .lproj i regionu deweloperskiego)
xml = xml.replace(/<key>CFBundleDevelopmentRegion<\/key>\s*<string>[^<]*<\/string>/, '<key>CFBundleDevelopmentRegion</key>\n\t<string>pl</string>');
if (!xml.includes('<key>CFBundleLocalizations</key>')) xml = xml.replace('</dict>\n</plist>', '<key>CFBundleLocalizations</key><array><string>pl</string><string>en</string></array>\n</dict>\n</plist>');
// tylko standardowe szyfrowanie (HTTPS) – App Store Connect nie pyta o eksport przy każdym buildzie
if (!xml.includes('<key>ITSAppUsesNonExemptEncryption</key>')) xml = xml.replace('</dict>\n</plist>', '<key>ITSAppUsesNonExemptEncryption</key><false/>\n</dict>\n</plist>');
// link klasaup4://dolacz?kod=… (kod QR zaproszenia do rodziny) otwiera aplikację; obsługa w JS przez @capacitor/app (appUrlOpen)
if (!xml.includes('<key>CFBundleURLTypes</key>')) xml = xml.replace('</dict>\n</plist>', '<key>CFBundleURLTypes</key><array><dict><key>CFBundleURLName</key><string>com.tomekkno.level4.join</string><key>CFBundleURLSchemes</key><array><string>klasaup4</string></array></dict></array>\n</dict>\n</plist>');
await writeFile(plist,xml);

// Apple App Store: minimum supported iOS version is 15.0.
// Capacitor generates this project on every CI build; update it before archive.
const project = new URL('./ios/App/App.xcodeproj/project.pbxproj', import.meta.url);
const pbx = await readFile(project, 'utf8');
if (!/IPHONEOS_DEPLOYMENT_TARGET\s*=\s*[\d.]+;/.test(pbx)) throw new Error('Missing iOS deployment target');
await writeFile(project, pbx.replace(/(IPHONEOS_DEPLOYMENT_TARGET\s*=\s*)([\d.]+);/g, (_, prefix, version) => prefix + (Number.parseFloat(version) < 15 ? '15.0' : version) + ';'));
// region deweloperski projektu: pl (zamiast en) + pl.lproj/InfoPlist.strings jako zasób aplikacji
{
  let px = await readFile(project, 'utf8');
  px = px.replace(/developmentRegion = [^;]+;/g, 'developmentRegion = pl;').replace(/knownRegions = \(([^)]*)\);/g, (_, r) => 'knownRegions = (' + [...new Set(['pl', 'en', 'Base', ...r.split(',').map(x => x.trim()).filter(x => x && x !== 'en')])].join(', ') + ', );');
  await writeFile(project, px);
  const { mkdir } = await import('node:fs/promises');
  await mkdir(file('pl.lproj/'), { recursive: true });
  await writeFile(file('pl.lproj/InfoPlist.strings'), '"CFBundleDisplayName" = "KlasaUp 4";\n"NSCameraUsageDescription" = "Aparat służy do odczytu kodów QR, zdjęć planu i sprawdzianów.";\n"NSFaceIDUsageDescription" = "Odblokowanie prywatnego archiwum sprawdzianów.";\n');
  await mkdir(file('en.lproj/'), { recursive: true });
  await writeFile(file('en.lproj/InfoPlist.strings'), `"CFBundleDisplayName" = "KlasaUp 4";
"NSPhotoLibraryAddUsageDescription" = "Save your class schedule QR code to Photos.";
"NSCameraUsageDescription" = "Scan QR codes and photograph schedules or tests.";
"NSFaceIDUsageDescription" = "Unlock your private test archive.";`);
  execSync(`ruby -e 'require "xcodeproj"; p = Xcodeproj::Project.open("App.xcodeproj"); t = p.targets.find { |x| x.name == "App" }; g = p.main_group.find_subpath("App", false); unless g.children.any? { |c| c.display_name == "InfoPlist.strings" }; vg = g.new_variant_group("InfoPlist.strings"); f = vg.new_reference("pl.lproj/InfoPlist.strings"); f.name = "pl"; f.last_known_file_type = "text.plist.strings"; en = vg.new_reference("en.lproj/InfoPlist.strings"); en.name = "en"; en.last_known_file_type = "text.plist.strings"; t.resources_build_phase.add_file_reference(vg); end; p.save'`, { cwd: new URL('./ios/App/', import.meta.url), stdio: 'inherit' });
}
const podfile = new URL('./ios/App/Podfile', import.meta.url);
let pods = await readFile(podfile, 'utf8');
pods = pods.replace(/(platform\s+:ios,\s*['"])([\d.]+)(['"])/, (_, prefix, version, suffix) => prefix + (Number.parseFloat(version) < 15 ? '15.0' : version) + suffix);
// Pody (Capacitor, Cordova) deklarują własne 14.0 – wymuś 15.0 w każdym celu i zainstaluj je ponownie.
const force = "  installer.pods_project.targets.each { |t| t.build_configurations.each { |c| c.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.0' if c.build_settings['IPHONEOS_DEPLOYMENT_TARGET'].to_f < 15 } }\n";
if (!pods.includes("build_settings['IPHONEOS_DEPLOYMENT_TARGET']")) {
  pods = /post_install do \|installer\|\n/.test(pods)
    ? pods.replace(/post_install do \|installer\|\n/, m => m + force)
    : pods + `\npost_install do |installer|\n${force}end\n`;
}
await writeFile(podfile, pods);
// Manifest prywatności Apple (UserDefaults: CA92.1, brak śledzenia i zbierania danych) – plik + wpis w projekcie Xcode.
await writeFile(file('PrivacyInfo.xcprivacy'), await readFile(new URL('./PrivacyInfo.xcprivacy', import.meta.url), 'utf8'));
execSync(`ruby -e 'require "xcodeproj"; p = Xcodeproj::Project.open("App.xcodeproj"); t = p.targets.find { |x| x.name == "App" }; g = p.main_group.find_subpath("App", false); unless g.files.any? { |f| f.path == "PrivacyInfo.xcprivacy" }; t.resources_build_phase.add_file_reference(g.new_reference("PrivacyInfo.xcprivacy")); p.save; end'`, { cwd: new URL('./ios/App/', import.meta.url), stdio: 'inherit' });
execSync('pod install', { cwd: new URL('./ios/App/', import.meta.url), stdio: 'inherit' });
