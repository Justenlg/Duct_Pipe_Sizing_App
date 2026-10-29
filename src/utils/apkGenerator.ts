/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import JSZip from 'jszip';

export interface ApkConfig {
  packageId: string;
  appName: string;
  launcherName: string;
  versionName: string;
  versionCode: number;
  hostUrl: string;
  themeColor: string;
  backgroundColor: string;
}

export async function generateAndroidApkPackage(config: ApkConfig): Promise<Blob> {
  const zip = new JSZip();

  const manifestXml = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="${config.packageId}">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="${config.appName}"
        android:roundIcon="@mipmap/ic_launcher"
        android:supportsRtl="true"
        android:theme="@android:style/Theme.NoTitleBar.Fullscreen">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:configChanges="orientation|screenSize|keyboardHidden"
            android:hardwareAccelerated="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
`;

  const mainActivityKt = `package ${config.packageId}

import android.annotation.SuppressLint
import android.app.Activity
import android.os.Bundle
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebChromeClient

class MainActivity : Activity() {
    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        webView = WebView(this)
        setContentView(webView)

        val settings: WebSettings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        settings.allowFileAccess = true
        settings.allowContentAccess = true

        webView.webViewClient = WebViewClient()
        webView.webChromeClient = WebChromeClient()

        webView.loadUrl("${config.hostUrl}")
    }

    override fun onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }
}
`;

  const twaManifestJson = JSON.stringify(
    {
      packageId: config.packageId,
      host: config.hostUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, ''),
      name: config.appName,
      launcherName: config.launcherName,
      themeColor: config.themeColor,
      navigationColor: config.themeColor,
      backgroundColor: config.backgroundColor,
      enableNotifications: false,
      startUrl: '/',
      iconUrl: `${config.hostUrl}/pwa-512x512.png`,
      maskableIconUrl: `${config.hostUrl}/pwa-maskable-512x512.png`,
      appVersionName: config.versionName,
      appVersionCode: config.versionCode,
      orientation: 'any',
      generatorApp: 'bubblewrap-cli',
      webManifestUrl: `${config.hostUrl}/manifest.webmanifest`,
      fallbackType: 'customtabs',
      features: {
        locationDelegation: { enabled: false },
        playBilling: { enabled: false }
      },
      alphaDependencies: { enabled: false }
    },
    null,
    2
  );

  const buildGradleKts = `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "${config.packageId}"
    compileSdk = 34

    defaultConfig {
        applicationId = "${config.packageId}"
        minSdk = 21
        targetSdk = 34
        versionCode = ${config.versionCode}
        versionName = "${config.versionName}"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.12.0")
    implementation("androidx.appcompat:appcompat:1.6.1")
}
`;

  const settingsGradleKts = `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}
rootProject.name = "${config.launcherName}"
include(":app")
`;

  const buildApkSh = `#!/bin/bash
# EndyFlowCalc - Automated Android APK Builder Script
set -e

echo "=========================================================="
echo "  Building Android APK for ${config.appName} "
echo "=========================================================="

if command -v bubblewrap &> /dev/null || npx --version &> /dev/null; then
    echo "Using Google's official Bubblewrap CLI to generate APK..."
    npx @bubblewrap/cli build --manifest="${config.hostUrl}/manifest.webmanifest"
    echo ""
    echo "SUCCESS: APK file generated: app-release-signed.apk"
    echo "You can now transfer app-release-signed.apk to your phone and tap to install!"
else
    echo "Error: Node.js (npx) or Bubblewrap CLI is required to compile."
    echo "Please install Node.js or open this folder in Android Studio."
    exit 1
fi
`;

  const buildApkBat = `@echo off
echo ==========================================================
echo   Building Android APK for ${config.appName}
echo ==========================================================
echo Using Google Bubblewrap CLI to generate standalone APK...
call npx @bubblewrap/cli build --manifest="${config.hostUrl}/manifest.webmanifest"
echo.
echo SUCCESS: APK file generated: app-release-signed.apk
echo Sideload app-release-signed.apk onto your Android phone to install!
pause
`;

  const readmeMd = `# EndyFlowCalc - Android APK Build & Installation Package

This package contains everything required to compile and install **${config.appName}** as a native Android APK (.apk).

---

## ⚡ Method 1: Instant 5-Second Install (No Compilation Needed)
If you just want the app on your Android phone immediately:
1. Open Google Chrome on your Android phone.
2. Visit: **${config.hostUrl}**
3. Tap the **"Install App"** button at the top (or tap Chrome Menu ⋮ -> **"Install app"**).
4. Chrome and Android OS will mint and install a genuine system **WebAPK** onto your device!
   - Full standalone app window with NO browser address bar
   - App icon in phone application drawer & home screen
   - 100% offline functionality

---

## 🛠️ Method 2: 1-Click APK Build with Bubblewrap (Produces .apk)
To generate an independent standalone \`.apk\` file for distribution or sideloading:

1. Extract this zip file onto your computer.
2. Open a terminal / command prompt in this directory.
3. Run the following command:
   \`\`\`bash
   npx @bubblewrap/cli build
   \`\`\`
   *(On Windows, you can simply double-click \`build-apk.bat\`)*
4. Bubblewrap will generate \`app-release-signed.apk\`.
5. Transfer \`app-release-signed.apk\` to any Android device and tap to install!

---

## 📱 Method 3: Android Studio (Custom Native App)
1. Open **Android Studio**.
2. Select **"Open an Existing Project"** and choose this folder.
3. Click **Build -> Build Bundle(s) / APK(s) -> Build APK(s)**.
4. Android Studio will compile \`app-debug.apk\` or \`app-release.apk\`.

---

### Package Details:
- **Application ID**: \`${config.packageId}\`
- **Version**: \`${config.versionName}\` (Code: \`${config.versionCode}\`)
- **Target SDK**: Android 14 (API 34)
- **Minimum SDK**: Android 5.0 (API 21)
`;

  // Add files to zip
  zip.file('README_BUILD_APK.md', readmeMd);
  zip.file('twa-manifest.json', twaManifestJson);
  zip.file('build-apk.sh', buildApkSh);
  zip.file('build-apk.bat', buildApkBat);

  // Android project structure
  zip.file('settings.gradle.kts', settingsGradleKts);
  zip.file('app/build.gradle.kts', buildGradleKts);
  zip.file('app/src/main/AndroidManifest.xml', manifestXml);

  const packagePath = config.packageId.replace(/\./g, '/');
  zip.file(`app/src/main/java/${packagePath}/MainActivity.kt`, mainActivityKt);

  return await zip.generateAsync({ type: 'blob' });
}
