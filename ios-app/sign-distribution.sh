#!/usr/bin/env bash
set -euo pipefail
umask 077
: "${APPLE_TEAM_ID:?Missing team}" "${IOS_CERTIFICATE_P12:?Missing certificate}" "${IOS_CERTIFICATE_PASSWORD:?Missing password}" "${IOS_PROVISIONING_PROFILE:?Missing profile}"
tmp=$(mktemp -d)
keychain="$tmp/signing.keychain-db"
password=$(openssl rand -hex 24)
cleanup(){ security delete-keychain "$keychain" >/dev/null 2>&1 || true; rm -rf "$tmp"; }
trap cleanup EXIT
printf '%s' "$IOS_CERTIFICATE_P12" | tr -d '[:space:]' | base64 -D > "$tmp/cert.p12"
printf '%s' "$IOS_PROVISIONING_PROFILE" | tr -d '[:space:]' | base64 -D > "$tmp/profile.mobileprovision"
security create-keychain -p "$password" "$keychain"
security set-keychain-settings -lut 21600 "$keychain"
security unlock-keychain -p "$password" "$keychain"
security import "$tmp/cert.p12" -k "$keychain" -P "$IOS_CERTIFICATE_PASSWORD" -T /usr/bin/codesign -T /usr/bin/security
security set-key-partition-list -S apple-tool:,apple: -s -k "$password" "$keychain"
security list-keychains -d user -s "$keychain" login.keychain-db
security cms -D -i "$tmp/profile.mobileprovision" > "$tmp/profile.plist"
uuid=$(/usr/libexec/PlistBuddy -c 'Print :UUID' "$tmp/profile.plist")
export PROFILE_UUID="$uuid" PROFILE_PLIST="$tmp/profile.plist"
python3 - <<'PY'
import os, plistlib, subprocess, hashlib, datetime
with open(os.environ['PROFILE_PLIST'],'rb') as f: p=plistlib.load(f)
assert p['Entitlements']['application-identifier']==os.environ['APPLE_TEAM_ID']+'.com.tomekkno.level4', 'Profile bundle/team mismatch'
assert p['ExpirationDate']>datetime.datetime.utcnow(), 'Profile expired'
assert not p.get('ProvisionedDevices') and not p.get('ProvisionsAllDevices') and not p['Entitlements'].get('get-task-allow'), 'Not an App Store distribution profile'
identities=subprocess.check_output(['security','find-identity','-v','-p','codesigning'],text=True)
assert any(hashlib.sha1(c).hexdigest().upper() in identities for c in p['DeveloperCertificates']), 'Certificate does not match profile or private key unavailable'
print('Distribution profile and signing identity match')
PY
mkdir -p "$HOME/Library/MobileDevice/Provisioning Profiles" "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles"
cp "$tmp/profile.mobileprovision" "$HOME/Library/MobileDevice/Provisioning Profiles/$uuid.mobileprovision"
cp "$tmp/profile.mobileprovision" "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles/$uuid.mobileprovision"
# wersja w App Store (musi się zgadzać z wersją w App Store Connect) – ios-app/VERSION
export APP_VERSION="$(tr -d '[:space:]' < "$(dirname "$0")/VERSION")"
test -n "$APP_VERSION"
# Configure signing only for the application target, not CocoaPods frameworks.
ruby -rxcodeproj -e '
p=Xcodeproj::Project.open("ios/App/App.xcodeproj")
t=p.targets.find{|x| x.name=="App"} or abort "App target missing"
t.build_configurations.each do |c|
  next unless c.name=="Release"
  c.build_settings.merge!({"CODE_SIGN_STYLE"=>"Manual","CODE_SIGN_IDENTITY"=>"Apple Distribution","DEVELOPMENT_TEAM"=>ENV.fetch("APPLE_TEAM_ID"),"PROVISIONING_PROFILE_SPECIFIER"=>ENV.fetch("PROFILE_UUID"),"MARKETING_VERSION"=>ENV.fetch("APP_VERSION"),"CURRENT_PROJECT_VERSION"=>"#{ENV.fetch("GITHUB_RUN_NUMBER")}.#{ENV.fetch("GITHUB_RUN_ATTEMPT","1")}"})
end
p.root_object.attributes["TargetAttributes"] ||= {}
(p.root_object.attributes["TargetAttributes"][t.uuid] ||= {})["ProvisioningStyle"]="Manual"
p.save
'
xcodebuild -workspace ios/App/App.xcworkspace -scheme App -configuration Release -destination 'generic/platform=iOS' -archivePath "$RUNNER_TEMP/Level4.xcarchive" archive
cat > "$tmp/export.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
<key>method</key><string>app-store-connect</string>
<key>teamID</key><string>$APPLE_TEAM_ID</string>
<key>signingStyle</key><string>manual</string>
<key>signingCertificate</key><string>Apple Distribution</string>
<key>provisioningProfiles</key><dict><key>com.tomekkno.level4</key><string>$uuid</string></dict>
<key>manageAppVersionAndBuildNumber</key><false/>
</dict></plist>
PLIST
xcodebuild -exportArchive -archivePath "$RUNNER_TEMP/Level4.xcarchive" -exportPath "$RUNNER_TEMP/level4-export" -exportOptionsPlist "$tmp/export.plist"
