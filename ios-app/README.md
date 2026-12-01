# LEVEL 4 – iOS

Initial Capacitor integration. On macOS with Xcode, Node 22 and Bun:

```sh
cd v2
bun run build.ts
bun test
cd ../ios-app
npm install
npm run ios:init
npm run ios:open
```

Subsequent updates: rebuild v2, then `npm run ios:sync`. In Xcode set the Apple development team, marketing version 0.1.0 and unique build number. Register `com.tomekkno.level4` in Apple Developer and create the matching App Store Connect record before archiving/uploading. Do not commit credentials. Web and iOS localStorage are separate; export a backup in the web app and import in iOS. Validate offline operation, backup transfer, all subjects, accessibility and sharing before TestFlight. Existing icons are provisional pending rebrand. Native project generation, signing and upload are not yet verified.
