/* Dopasowuje wygenerowany przez Capacitora projekt android/ (generowany od nowa przy każdym buildzie w CI):
   wersja, ikony, nazwa, przycisk Wstecz + mostek plików (MainActivity, AndroidFilesPlugin), podpis wydania, SDK 36. */
import { readFile, writeFile, cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const here = p => fileURLToPath(new URL(p, import.meta.url));
const cfg = JSON.parse(await readFile(here('./capacitor.config.json'), 'utf8'));
const app = here('./android/app/');
const pkgDir = `${app}src/main/java/${cfg.appId.replaceAll('.', '/')}/`;
const must = (ok, msg) => { if (!ok) throw new Error('configure-android: ' + msg); };

// 1) SDK: Google Play wymaga targetSdk 36 dla nowych aplikacji (od 31.08.2026)
const vars = here('./android/variables.gradle');
let v = await readFile(vars, 'utf8');
for (const k of ['compileSdkVersion', 'targetSdkVersion']) {
  const m = v.match(new RegExp(`${k}\\s*=\\s*(\\d+)`)); must(m, `brak ${k}`);
  if (+m[1] < 36) v = v.replace(m[0], `${k} = 36`);
}
await writeFile(vars, v);

// 2) wersja: versionName z VERSION, versionCode = numer przebiegu CI (rośnie przy każdym buildzie)
const gradleF = `${app}build.gradle`;
let g = await readFile(gradleF, 'utf8');
const versionName = (await readFile(here('./VERSION'), 'utf8')).trim();
const versionCode = parseInt(process.env.ANDROID_VERSION_CODE || process.env.GITHUB_RUN_NUMBER || '1', 10);
must(/versionCode\s*=?\s*\d+/.test(g) && /versionName\s*=?\s*"[^"]*"/.test(g), 'brak versionCode/versionName');
g = g.replace(/versionCode\s*=?\s*\d+/, `versionCode ${versionCode}`).replace(/versionName\s*=?\s*"[^"]*"/, `versionName "${versionName}"`);

// 3) podpis wydania – tylko gdy w środowisku jest klucz (sekrety CI); bez klucza powstaje build niepodpisany/debug
if (process.env.ANDROID_KEYSTORE && !g.includes('signingConfigs {')) {
  const rel = g.match(/buildTypes\s*\{\s*release\s*\{/); must(rel, 'brak buildTypes.release');
  g = g.replace(rel[0], `${rel[0]}\n            signingConfig signingConfigs.release`);
  g = g.replace(/android\s*\{/, m => `${m}
    signingConfigs {
        release {
            storeFile file(System.getenv("ANDROID_KEYSTORE"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }`);
}
await writeFile(gradleF, g);

// 4) kod natywny: przycisk Wstecz i mostek plików/wydruku
must(existsSync(`${pkgDir}MainActivity.java`), `brak MainActivity w ${pkgDir}`);
for (const f of ['MainActivity.java', 'AndroidFilesPlugin.java']) await cp(here(`./native/${f}`), pkgDir + f);

// 5) ikony (adaptacyjne + starsze) i nazwa pod ikoną
const res = `${app}src/main/res/`;
for (const d of ['mipmap-anydpi-v26']) await rm(res + d, { recursive: true, force: true });
await rm(`${res}drawable/ic_launcher_background.xml`, { force: true });
await rm(`${res}drawable-v24/ic_launcher_foreground.xml`, { force: true });
await cp(here('./res/'), res, { recursive: true });
const strings = `${res}values/strings.xml`;
let s = await readFile(strings, 'utf8');
s = s.replace(/(<string name="app_name">)[^<]*(<\/string>)/, `$1${cfg.appName}$2`).replace(/(<string name="title_activity_main">)[^<]*(<\/string>)/, `$1${cfg.appName}$2`);
await writeFile(strings, s);

// 6) FileProvider: katalog pamięci podręcznej „share” dla udostępnianych plików
await mkdir(`${res}xml`, { recursive: true });
await writeFile(`${res}xml/file_paths.xml`, `<?xml version="1.0" encoding="utf-8"?>
<paths xmlns:android="http://schemas.android.com/apk/res/android">
    <external-path name="my_images" path="." />
    <cache-path name="my_cache_images" path="." />
</paths>
`);
// 7) link klasaup4://dolacz?kod=… (kod QR zaproszenia do rodziny) otwiera aplikację – obsługa w JS przez @capacitor/app
{
  const mf = `${app}src/main/AndroidManifest.xml`; let x = await readFile(mf, 'utf8');
  if (!x.includes('android:scheme="klasaup4"')) {
    const act = x.match(/<activity[^>]*android:name="[^"]*MainActivity"[\s\S]*?<\/intent-filter>/); must(act, 'brak MainActivity z intent-filter w AndroidManifest.xml');
    x = x.replace(act[0], `${act[0]}
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="klasaup4" android:host="dolacz" />
            </intent-filter>`);
    await writeFile(mf, x);
  }
}
const manifest = await readFile(`${app}src/main/AndroidManifest.xml`, 'utf8');
must(manifest.includes('androidx.core.content.FileProvider') && manifest.includes('${applicationId}.fileprovider'), 'brak FileProvider w AndroidManifest.xml');
must(manifest.includes('android:scheme="klasaup4"'), 'brak linku klasaup4:// w AndroidManifest.xml');

console.log(`Android: ${cfg.appName} ${versionName} (${versionCode}), targetSdk 36, podpis: ${process.env.ANDROID_KEYSTORE ? 'klucz wydania' : 'brak (debug)'}`);
