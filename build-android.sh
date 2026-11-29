#!/bin/bash
cd "$(dirname "$0")"
npm install && npx cap add android
sed -i.bak 's|<activity|<activity android:screenOrientation="sensorLandscape"|' android/app/src/main/AndroidManifest.xml
npx capacitor-assets generate --android && npx cap sync android
cd android && ./gradlew assembleDebug
echo "Done. APK: android/app/build/outputs/apk/debug/app-debug.apk"
