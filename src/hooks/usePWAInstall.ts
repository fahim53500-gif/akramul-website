import { useEffect, useState } from 'react';
import { Channel } from '../types/tv';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}

export function getShareableAppUrl(): string {
  if (typeof window === 'undefined') return '';
  return window.location.origin;
}

export function downloadM3UPlaylist(channels: Channel[]) {
  const lines = ['#EXTM3U x-tvg-name="SAMIYA SMART LIVE TV+"'];
  channels.forEach((ch) => {
    if (!ch.streamUrl) return;
    lines.push(
      `#EXTINF:-1 tvg-id="${ch.id}" tvg-chno="${ch.number}" group-title="${ch.countryName} · ${ch.category}",${ch.number} ${ch.name} (${ch.quality})`
    );
    lines.push(ch.streamUrl);
  });

  const blob = new Blob([lines.join('\n')], { type: 'audio/x-mpegurl;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'SAMIYA-SMART-LIVE-TV-Plus-Channels.m3u';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadPortableLauncher(appUrl: string) {
  const safeUrl = appUrl.replace(/"/g, '&quot;');
  const htmlContent = `<!doctype html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SAMIYA SMART LIVE TV+ Launcher</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #080B12; color: #F8FAFC; display: grid; place-items: center; min-height: 100vh; text-align: center; padding: 24px; }
    .card { max-width: 480px; background: #111726; border: 1px solid rgba(229,169,60,0.35); border-radius: 16px; padding: 32px; }
    h1 { margin: 0 0 12px; font-size: 24px; color: #E5A93C; }
    p { color: #CBD5E1; line-height: 1.6; margin: 0 0 24px; }
    a { display: inline-block; background: #E5A93C; color: #080B12; font-weight: 700; padding: 12px 24px; border-radius: 10px; text-decoration: none; }
  </style>
  <script>
    window.setTimeout(function () { window.location.href = "${safeUrl}"; }, 1200);
  </script>
</head>
<body>
  <div class="card">
    <h1>SAMIYA SMART LIVE TV+</h1>
    <p>আপনাকে সরাসরি SAMIYA SMART LIVE TV+ লাইভ টিভিতে নিয়ে যাওয়া হচ্ছে... (HD+ Clear Worldwide Live TV)</p>
    <a href="${safeUrl}">এখনই লাইভ টিভি চালু করুন (Open Live TV)</a>
  </div>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'SAMIYA-SMART-LIVE-TV-Plus.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
