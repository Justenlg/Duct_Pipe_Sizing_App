/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { generateAndroidApkPackage, ApkConfig } from '../utils/apkGenerator';
import {
  Smartphone,
  Download,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  Copy,
  ExternalLink,
  ShieldCheck,
  Package,
  Layers,
  Settings,
  HelpCircle,
  Sparkles,
} from 'lucide-react';

export const AndroidApkTab: React.FC = () => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [currentUrl, setCurrentUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [isGeneratingZip, setIsGeneratingZip] = useState(false);
  const [showConfigOptions, setShowConfigOptions] = useState(false);

  const sharedAppUrl = 'https://ais-pre-g3z2l7tydsezfhqvwbnt6e-120844750199.europe-west1.run.app';

  // APK configuration options
  const [apkConfig, setApkConfig] = useState<ApkConfig>({
    packageId: 'com.endyflowcalc.hvac',
    appName: 'EndyFlowCalc - HVAC & Hydronic Sizer',
    launcherName: 'EndyFlowCalc',
    versionName: '1.0.0',
    versionCode: 1,
    hostUrl: sharedAppUrl,
    themeColor: '#0f172a',
    backgroundColor: '#0f172a',
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const origin = window.location.origin;
      const targetUrl = origin.includes('localhost') ? sharedAppUrl : (window.location.href.split('?')[0] || sharedAppUrl);
      setCurrentUrl(targetUrl);
      setApkConfig((prev) => ({ ...prev, hostUrl: targetUrl }));
    }
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl || sharedAppUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadApkPackage = async () => {
    try {
      setIsGeneratingZip(true);
      const zipBlob = await generateAndroidApkPackage(apkConfig);
      const downloadUrl = URL.createObjectURL(zipBlob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = 'EndyFlowCalc-Android-APK-Package.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      console.error('Failed to create APK package zip:', err);
    } finally {
      setIsGeneratingZip(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-blue-950 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-slate-800 rounded-2xl border border-slate-700 shadow-inner shrink-0">
              <img
                src="/public/assets/aistudio/endyflow_c47de3c5.png"
                alt="EndyFlowCalc Logo"
                className="w-14 h-14 rounded-xl object-contain bg-slate-900 p-1"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                  Android APK &amp; Mobile App Center
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-md uppercase tracking-wider">
                  Android 14 Ready
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                Install EndyFlowCalc directly onto your Android device as a native system WebAPK or download the complete Android Studio &amp; Bubblewrap APK package to generate standalone .apk files.
              </p>
            </div>
          </div>

          {/* Quick Direct Actions */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto">
            {isInstallable && !isInstalled && (
              <button
                type="button"
                onClick={install}
                className="w-full md:w-auto px-4 py-2.5 text-xs font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <Smartphone className="w-4 h-4 text-slate-950" />
                <span>1-Tap Install on Android</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleDownloadApkPackage}
              disabled={isGeneratingZip}
              className="w-full md:w-auto px-4 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isGeneratingZip ? 'Generating ZIP...' : 'Download APK Build Kit (.zip)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cloud Run / PWABuilder Context Banner */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold">
            Important Note on &quot;Your web host is blocking PWABuilder&quot;:
          </span>
          <p className="text-[11px] text-amber-800 leading-relaxed">
            PWABuilder uses remote Azure crawler bots to test websites. Google Cloud Run preview environments block automated bots for security.
            <strong> You do NOT need PWABuilder!</strong> Follow either <strong>Method 1 (Instant Phone WebAPK)</strong> or <strong>Method 2 (Local Bubblewrap APK Builder)</strong> below to have your Android app running immediately.
          </p>
        </div>
      </div>

      {/* 3 Installation & APK Generation Paths */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Method 1: Instant WebAPK on Android */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                METHOD 1 · EASIEST &amp; FASTEST
              </span>
              <Smartphone className="w-4 h-4 text-emerald-600" />
            </div>
            <h2 className="text-base font-bold text-slate-900">
              Direct Android WebAPK Install
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              When you open EndyFlowCalc in Google Chrome or Samsung Internet on Android, the operating system creates and installs an official signed <strong>Android WebAPK</strong> directly into your phone’s application drawer.
            </p>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs text-slate-700">
              <div className="font-semibold text-slate-900">How to do it on your phone:</div>
              <ol className="list-decimal list-inside space-y-1.5 text-[11px] text-slate-600">
                <li>Scan the QR code below or open the link on Android Chrome.</li>
                <li>Tap the <strong>three dots (⋮)</strong> at top right.</li>
                <li>Tap <strong>&quot;Install app&quot;</strong> (or &quot;Add to Home Screen&quot;).</li>
                <li>Confirm <strong>&quot;Install&quot;</strong>.</li>
              </ol>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-[11px] font-medium text-slate-600">
              No PC required · Installs in 5 seconds
            </span>
          </div>
        </div>

        {/* Method 2: Bubblewrap 1-Line CLI */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                METHOD 2 · STANDALONE .APK FILE
              </span>
              <Terminal className="w-4 h-4 text-blue-600" />
            </div>
            <h2 className="text-base font-bold text-slate-900">
              Build .APK with Bubblewrap
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Google&apos;s official Bubblewrap CLI uses the included manifest to compile a signed <code>.apk</code> or <code>.aab</code> binary file on your PC with zero Java knowledge.
            </p>

            <div className="p-3 bg-slate-900 text-slate-100 rounded-xl space-y-2 font-mono text-[11px] overflow-x-auto">
              <div className="text-slate-400 font-sans text-[10px]">Run in terminal:</div>
              <div className="text-emerald-400 select-all font-semibold">
                npx @bubblewrap/cli build
              </div>
              <div className="text-slate-400 text-[10px] pt-1">
                Generates <code className="text-blue-300">app-release-signed.apk</code>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={handleDownloadApkPackage}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Build Kit</span>
            </button>
            <span className="text-[10px] text-slate-400">Ready for sideloading</span>
          </div>
        </div>

        {/* Method 3: Full Android Studio Project */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">
                METHOD 3 · ANDROID STUDIO
              </span>
              <Package className="w-4 h-4 text-purple-600" />
            </div>
            <h2 className="text-base font-bold text-slate-900">
              Native Android Project
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Open the downloaded package directly in Android Studio. Includes <code>AndroidManifest.xml</code>, <code>build.gradle.kts</code>, and <code>MainActivity.kt</code> configured with hardware-accelerated WebView.
            </p>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs text-slate-700">
              <div className="font-semibold text-slate-900">Android Studio Steps:</div>
              <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-600">
                <li>Extract the downloaded ZIP.</li>
                <li>Click <strong>Open Project</strong> in Android Studio.</li>
                <li>Click <strong>Build &gt; Build APK(s)</strong>.</li>
              </ol>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-purple-600 shrink-0" />
            <span className="text-[11px] font-medium text-slate-600">
              Gradle 8.5 &amp; Android API 34
            </span>
          </div>
        </div>
      </div>

      {/* QR Code & Direct Mobile Access */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 shadow-inner shrink-0">
            <QRCodeSVG value={sharedAppUrl} size={130} level="M" />
          </div>

          <div className="space-y-2 text-center sm:text-left flex-1 min-w-0">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Scan with Android Phone Camera
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-blue-100 text-blue-800 rounded-md">
                Direct WebAPK
              </span>
            </div>
            <p className="text-xs text-slate-500 max-w-xl">
              Point your Android camera at the QR code to open EndyFlowCalc directly in Google Chrome or Samsung Internet.
            </p>
            <div className="p-2 bg-slate-100 rounded-lg border border-slate-200 text-xs font-mono text-slate-800 select-all truncate">
              {sharedAppUrl}
            </div>
            <div className="flex items-center gap-2 pt-1 justify-center sm:justify-start">
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? '✓ Link Copied!' : 'Copy Link'}</span>
              </button>
              <a
                href={sharedAppUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open URL in New Tab</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* APK Configuration Customizer */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-slate-700" />
            <h3 className="text-sm font-bold text-slate-900">
              Customize APK Package Settings (Optional)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowConfigOptions(!showConfigOptions)}
            className="text-xs text-blue-600 font-semibold hover:underline cursor-pointer"
          >
            {showConfigOptions ? '▲ Hide Settings' : '▼ Configure Package Details'}
          </button>
        </div>

        {showConfigOptions && (
          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block text-slate-600 font-semibold mb-1">Android Package ID</label>
              <input
                type="text"
                value={apkConfig.packageId}
                onChange={(e) => setApkConfig({ ...apkConfig, packageId: e.target.value })}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg font-mono text-xs focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-600 font-semibold mb-1">App Title</label>
              <input
                type="text"
                value={apkConfig.appName}
                onChange={(e) => setApkConfig({ ...apkConfig, appName: e.target.value })}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-600 font-semibold mb-1">Launcher Name</label>
              <input
                type="text"
                value={apkConfig.launcherName}
                onChange={(e) => setApkConfig({ ...apkConfig, launcherName: e.target.value })}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-600 font-semibold mb-1">Version Name &amp; Code</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={apkConfig.versionName}
                  onChange={(e) => setApkConfig({ ...apkConfig, versionName: e.target.value })}
                  className="w-20 p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 font-mono"
                  placeholder="1.0.0"
                />
                <input
                  type="number"
                  value={apkConfig.versionCode}
                  onChange={(e) => setApkConfig({ ...apkConfig, versionCode: parseInt(e.target.value) || 1 })}
                  className="w-16 p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 font-mono"
                  placeholder="1"
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Layers className="w-3.5 h-3.5 text-slate-400" />
            <span>Includes AndroidManifest.xml, build.gradle.kts, twa-manifest.json, and build scripts.</span>
          </div>

          <button
            type="button"
            onClick={handleDownloadApkPackage}
            disabled={isGeneratingZip}
            className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Configured APK Package</span>
          </button>
        </div>
      </div>
    </div>
  );
};
