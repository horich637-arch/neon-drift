NEON DRIFT - app project (Windows / macOS / Android / iOS)
=========================================================
Title: Neon Drift   Icon: race car on a synthwave sunset (already generated for every platform)
The game runs fully offline inside its own native window. No browser UI, no address bar.

WHAT YOU GET
 www/            the game (single offline file)
 build/          icons: icon.ico (Windows), icon.icns (Mac), icon.png
 assets/         icon + splash sources for Android and iOS
 main.js         desktop app shell (Electron)
 capacitor.config.json  phone app shell (Capacitor)

EASIEST WAY (no tools on your computer): GitHub builds everything
 1. Create a free GitHub account and a new repository, upload this whole folder.
 2. Open the "Actions" tab, run "Build Neon Drift apps".
 3. After a few minutes download from the run page:
      NeonDrift-Windows  -> Neon Drift Setup.exe + portable .exe
      NeonDrift-Mac      -> Neon Drift.dmg
      NeonDrift-Android  -> app-debug.apk (copy to phone and open it)
      NeonDrift-iOS-simulator -> test build for the Xcode simulator

OR BUILD ON YOUR OWN COMPUTER (install Node.js 20 first: nodejs.org)
 Windows : double-click build-windows.bat   -> dist\Neon Drift Setup.exe
 Mac     : double-click build-mac.command   -> dist/Neon Drift.dmg
           (build on the platform you want: a Mac is needed for .dmg)
 Android : needs Android Studio (SDK) installed, then run build-android.sh
 Test now: npm install, then npm start  (opens the game as a desktop app)

IMPORTANT, HONEST NOTES
 - Android: the APK is a debug build. Phones show an "install unknown apps" prompt. For the
   Play Store you need a signed release build (Android Studio > Build > Generate Signed Bundle).
 - iPhone/iPad: Apple only allows installing signed apps. You need a Mac with Xcode and an
   Apple Developer account (free account = 7-day test installs, paid = App Store/TestFlight).
   Run: npx cap add ios, npx capacitor-assets generate --ios, npx cap open ios, then Run.
 - Mac/Windows apps are unsigned, so Windows SmartScreen / macOS Gatekeeper will warn once
   ("More info > Run anyway" / right-click > Open). Signing needs paid developer certificates.
 - Controls on phones: touch buttons appear automatically. Multiplayer rooms only connect
   players inside the same app/device; real online play would need a game server.
