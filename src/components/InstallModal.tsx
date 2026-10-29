/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import {
  AlertTriangle,
  CheckCircle,
  Copy,
  ExternalLink,
  Smartphone,
  Monitor,
  Apple,
  Package,
  Download,
  Info,
} from 'lucide-react';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstallModal: React.FC<InstallModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [currentUrl, setCurrentUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [activePlatform, setActivePlatform] = useState<'android' | 'windows' | 'ios' | 'packages'>('android');
  const [showCliSnippet, setShowCliSnippet] = useState(false);

  const sharedAppUrl = 'https://ais-pre-g3z2l7tydsezfhqvwbnt6e-120844750199.europe-west1.run.app';

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const origin = window.location.origin;
      const targetUrl = origin.includes('localhost') ? sharedAppUrl : (window.location.href.split('?')[0] || sharedAppUrl);
      setCurrentUrl(targetUrl);
      const ua = navigator.userAgent.toLowerCase();
      if (/iphone|ipad|ipod/.test(ua)) {
        setActivePlatform('ios');
      } else if (/windows/.test(ua)) {
        setActivePlatform('windows');
      }
    }
  }, []);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    const urlToCopy = currentUrl || sharedAppUrl;
    navigator.clipboard.writeText(urlToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const pwaBuilderUrl = `https://www.pwabuilder.com/reportcard?site=${encodeURIComponent(currentUrl || sharedAppUrl)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-4 sm:p-6 border border-slate-200 space-y-4 my-auto animate-in fade-in duration-200">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-3">
            <img
              src="/public/assets/aistudio/endyflow_c47de3c5.png"
              alt="EndyFlowCalc Logo"
              className="w-11 h-11 rounded-xl object-contain bg-slate-900 p-1 shadow-xs border border-slate-200"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Install EndyFlowCalc on Mobile &amp; PC
              </h2>
              <p className="text-xs text-slate-500">
                Progressive Web App, Android (.apk), Windows (.msix) &amp; iOS
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer text-lg leading-none"
            title="Close dialog"
          >
            ✕
          </button>
        </div>

        {/* PWABuilder Explanation Callout if users encountered the crawler block */}
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-amber-950">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Seeing &quot;Your web host is blocking PWABuilder&quot;?</span>
          </div>
          <p className="text-[11px] text-amber-800 leading-relaxed">
            Google Cloud Run preview hosts protect development environments by blocking external automated cloud crawler bots.
            <strong> Good news: You do NOT need PWABuilder to install EndyFlowCalc!</strong> You can install it directly onto your phone in seconds using Chrome or Safari below.
          </p>
        </div>

        {/* 1-Tap Direct Browser Install Banner */}
        {isInstallable && !isInstalled && (
          <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
            <div>
              <div className="text-xs font-bold text-blue-950 flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Direct 1-Tap Installation Ready</span>
              </div>
              <div className="text-[11px] text-blue-800 mt-0.5">
                Install EndyFlowCalc directly into your device app drawer with offline support.
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                const res = await install();
                if (res) onClose();
              }}
              className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shadow-sm cursor-pointer"
            >
              Install App Now
            </button>
          </div>
        )}

        {isInstalled && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 rounded-xl flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">App Installed:</span> You are running the standalone version of EndyFlowCalc.
          </div>
        )}

        {/* Platform Selection Tabs */}
        <div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl mb-3 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setActivePlatform('android')}
              className={`flex-1 py-1.5 px-2.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer ${
                activePlatform === 'android'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
              <span>Android (Phone)</span>
            </button>
            <button
              type="button"
              onClick={() => setActivePlatform('ios')}
              className={`flex-1 py-1.5 px-2.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer ${
                activePlatform === 'ios'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Apple className="w-3.5 h-3.5 text-slate-800" />
              <span>iPhone / iPad</span>
            </button>
            <button
              type="button"
              onClick={() => setActivePlatform('windows')}
              className={`flex-1 py-1.5 px-2.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer ${
                activePlatform === 'windows'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5 text-blue-600" />
              <span>Windows (PC)</span>
            </button>
            <button
              type="button"
              onClick={() => setActivePlatform('packages')}
              className={`flex-1 py-1.5 px-2.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer ${
                activePlatform === 'packages'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-blue-700 bg-blue-50 hover:bg-blue-100'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>.APK &amp; .MSIX</span>
            </button>
          </div>

          {/* Android Tab */}
          {activePlatform === 'android' && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-3 text-slate-700">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Direct Android Install (No PWABuilder Needed):</span>
                <span className="px-2 py-0.5 text-[10px] bg-emerald-100 text-emerald-800 rounded-md font-semibold">
                  Recommended
                </span>
              </div>
              <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                <li>
                  Scan the <strong>QR code</strong> below or open this link on your phone in <strong>Google Chrome</strong> or <strong>Samsung Internet</strong>:
                  <div className="mt-1 p-1.5 bg-white border border-slate-200 rounded text-[11px] font-mono text-blue-700 select-all truncate">
                    {sharedAppUrl}
                  </div>
                </li>
                <li>
                  Inside the app, tap the top <strong>&quot;Install App&quot;</strong> button, or tap the <strong>three dots (⋮)</strong> at the top right of Chrome.
                </li>
                <li>
                  Select <strong>&quot;Install app&quot;</strong> (or <strong>&quot;Add to Home screen&quot;</strong>).
                </li>
                <li>
                  Confirm <strong>&quot;Install&quot;</strong>. EndyFlowCalc will appear with its official app icon in your phone&apos;s app drawer and home screen, and works 100% offline!
                </li>
              </ol>
            </div>
          )}

          {/* iOS Tab */}
          {activePlatform === 'ios' && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-3 text-slate-700">
              <div className="font-bold text-slate-900">Install on iPhone &amp; iPad:</div>
              <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                <li>
                  Open the app link in <strong>Safari</strong> (Apple requires Safari for PWA home screen installs):
                  <div className="mt-1 p-1.5 bg-white border border-slate-200 rounded text-[11px] font-mono text-blue-700 select-all truncate">
                    {sharedAppUrl}
                  </div>
                </li>
                <li>
                  Tap the <strong>Share button</strong> (the square with an upward arrow at the bottom of Safari).
                </li>
                <li>
                  Scroll down the share sheet and tap <strong>&quot;Add to Home Screen&quot;</strong> (➕).
                </li>
                <li>
                  Tap <strong>&quot;Add&quot;</strong> at top right. The app opens full-screen with no browser navigation bars!
                </li>
              </ol>
            </div>
          )}

          {/* Windows Tab */}
          {activePlatform === 'windows' && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-3 text-slate-700">
              <div className="font-bold text-slate-900">Install on Windows 10/11:</div>
              <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                <li>
                  Open this link in <strong>Microsoft Edge</strong> or <strong>Google Chrome</strong>.
                </li>
                <li>
                  Click the <strong>App Available / Install (⊕)</strong> icon on the right side of the URL address bar, or tap the top &quot;Install App&quot; button.
                </li>
                <li>
                  Click <strong>Install</strong>. EndyFlowCalc will launch as a standalone desktop window and can be pinned to your <strong>Taskbar</strong> and <strong>Start Menu</strong>.
                </li>
              </ol>
            </div>
          )}

          {/* Packages Tab (.apk & .msix) */}
          {activePlatform === 'packages' && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-3.5 text-slate-700">
              <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg text-[11px] text-blue-900 leading-relaxed space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Why does PWABuilder say &quot;web host is blocking PWABuilder&quot;?</span>
                </div>
                <p>
                  PWABuilder relies on an automated cloud crawler in Azure to fetch public URLs. Cloud Run preview environments block automated bots.
                </p>
                <p className="font-semibold text-blue-950">
                  To get an APK or MSIX file without running into bot blocks, use one of the two options below:
                </p>
              </div>

              {/* Option A: Bubblewrap CLI */}
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <span>Option A: Build APK locally with Bubblewrap (No bot block)</span>
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded">
                    Official Google Tool
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Google&apos;s official Bubblewrap CLI uses the pre-configured <code className="bg-slate-100 px-1 rounded">twa-manifest.json</code> to build a signed Android APK/AAB directly on your computer:
                </p>
                <button
                  type="button"
                  onClick={() => setShowCliSnippet(!showCliSnippet)}
                  className="text-xs text-blue-600 hover:underline font-semibold cursor-pointer"
                >
                  {showCliSnippet ? '▼ Hide CLI command' : '► Show CLI command (1-line build)'}
                </button>
                {showCliSnippet && (
                  <pre className="p-2.5 bg-slate-900 text-slate-100 rounded-lg text-[11px] font-mono overflow-x-auto">
                    npx @bubblewrap/cli build --manifest={sharedAppUrl}/manifest.json
                  </pre>
                )}
                <div className="pt-1">
                  <a
                    href="/twa-manifest.json"
                    download="twa-manifest.json"
                    className="inline-flex items-center gap-1 text-[11px] text-blue-600 hover:underline font-medium"
                  >
                    <Download className="w-3 h-3" />
                    Download twa-manifest.json
                  </a>
                </div>
              </div>

              {/* Option B: Custom Domain / Deployment */}
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-2">
                <div className="font-bold text-slate-900">
                  Option B: Deploy to Custom Domain for PWABuilder
                </div>
                <p className="text-[11px] text-slate-600">
                  If you deploy the app to your own domain or free static hosting (such as Firebase Hosting, Vercel, Netlify, or Cloudflare Pages), there is zero bot blocking. PWABuilder will scan and package it with 100% success.
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <a
                    href="/manifest.json"
                    download="manifest.json"
                    className="inline-flex items-center gap-1 text-[11px] text-slate-700 hover:text-slate-900 underline font-medium"
                  >
                    <Download className="w-3 h-3" />
                    Download manifest.json
                  </a>
                  <a
                    href="/AppxManifest.xml"
                    download="AppxManifest.xml"
                    className="inline-flex items-center gap-1 text-[11px] text-slate-700 hover:text-slate-900 underline font-medium"
                  >
                    <Download className="w-3 h-3" />
                    Download AppxManifest.xml
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* QR Code Section for Scanning from Phone */}
        <div className="p-3 sm:p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row items-center gap-4">
          <div className="p-2 bg-white rounded-xl border border-slate-200 shadow-xs shrink-0">
            <QRCodeSVG value={sharedAppUrl} size={110} level="M" />
          </div>
          <div className="space-y-1.5 text-center sm:text-left flex-1 min-w-0">
            <div className="text-xs font-bold text-slate-900">Scan QR Code with your phone camera</div>
            <p className="text-[11px] text-slate-500 leading-normal">
              Opens EndyFlowCalc directly on your Android or iPhone for instant installation without PWABuilder.
            </p>
            <div className="p-1.5 bg-slate-100 rounded-md border border-slate-200 text-[11px] font-mono text-slate-800 truncate select-all">
              {sharedAppUrl}
            </div>
            <div className="flex items-center gap-2 pt-1 justify-center sm:justify-start">
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                <span>{copied ? '✓ Copied Link!' : 'Copy Link'}</span>
              </button>
              <a
                href={sharedAppUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Open URL</span>
              </a>
            </div>
          </div>
        </div>

        {/* Benefits banner */}
        <div className="grid grid-cols-3 gap-2 text-center text-[11px] text-slate-500 pt-1">
          <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
            <span className="font-bold text-slate-800 block">Offline Capable</span>
            Works with no internet
          </div>
          <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
            <span className="font-bold text-slate-800 block">Zero App Store Wait</span>
            Installs in 2 seconds
          </div>
          <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
            <span className="font-bold text-slate-800 block">Full Standalone</span>
            No browser URL bar
          </div>
        </div>

        {/* Close Button */}
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
