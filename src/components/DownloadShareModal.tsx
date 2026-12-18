import React, { useState } from 'react';
import {
  X,
  Copy,
  Check,
  Download,
  Share2,
  Smartphone,
  Monitor,
  Tv,
  FileDown,
} from 'lucide-react';
import { Channel } from '../types/tv';
import {
  downloadM3UPlaylist,
  downloadPortableLauncher,
  getShareableAppUrl,
  usePWAInstall,
} from '../hooks/usePWAInstall';

interface DownloadShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  channels: Channel[];
}

export const DownloadShareModal: React.FC<DownloadShareModalProps> = ({
  isOpen,
  onClose,
  channels,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [copied, setCopied] = useState(false);
  const [installSuccess, setInstallSuccess] = useState(false);
  const shareUrl = getShareableAppUrl();

  if (!isOpen) return null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback select
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'SAMIYA SMART LIVE TV+',
          text: 'SAMIYA SMART LIVE TV+ — বিশ্বের সকল দেশের ফ্রি HD+ Clear লাইভ টিভি এবং সামিয়া স্পেশাল চ্যানেল দেখুন!',
          url: shareUrl,
        });
      } catch {
        // User cancelled share
      }
    } else {
      handleCopyLink();
    }
  };

  const handleInstallApp = async () => {
    const ok = await install();
    if (ok) {
      setInstallSuccess(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
    >
      <div className="w-full max-w-xl rounded-2xl bg-[#101522] border border-white/15 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <h2 id="download-modal-title" className="font-display text-lg font-bold text-white">
              SAMIYA SMART LIVE TV+ · ডাউনলোড ও শেয়ার
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              এই লিংকটি শেয়ার করুন যাতে যে কেউ ঢুকে সরাসরি ব্যবহার ও ডাউনলোড করতে পারে
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* 1. Shareable Direct Link */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-amber-300">
              সবার জন্য ডাইরেক্ট অ্যাপ ও ডাউনলোড লিংক (Direct Shareable Link)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                onFocus={(e) => e.target.select()}
                className="flex-1 bg-[#080B12] border border-white/15 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-mono-tabular text-slate-200 focus:outline-none focus:border-amber-400"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'কপি হয়েছে' : 'লিংক কপি'}</span>
              </button>
              <button
                type="button"
                onClick={handleNativeShare}
                title="Share Link"
                className="p-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/10 transition-colors cursor-pointer shrink-0"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="h-px bg-white/10" />

          {/* 2. App Installation (PWA) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Smartphone className="w-4 h-4 text-sky-400" />
                <span>মোবাইল ও কম্পিউটারে সরাসরি ইনস্টল করুন (Install App)</span>
              </div>
            </div>

            {isInstalled || installSuccess ? (
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3.5 text-xs sm:text-sm text-emerald-300">
                SAMIYA SMART LIVE TV+ আপনার ডিভাইসে সফলভাবে ইনস্টল করা আছে!
              </div>
            ) : isInstallable ? (
              <button
                type="button"
                onClick={handleInstallApp}
                className="w-full flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold py-3 px-4 rounded-xl text-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>এখনই ইনস্টল করুন (Install SAMIYA SMART LIVE TV+)</span>
              </button>
            ) : isIOS ? (
              <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 text-xs text-slate-300 space-y-1">
                <p className="font-semibold text-white">iPhone / iPad (Safari) ইনস্টল নির্দেশিকা:</p>
                <p>১. Safari-এর নিচে থাকা <strong>Share</strong> আইকনে ট্যাপ করুন।</p>
                <p>২. নিচে স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন করুন।</p>
              </div>
            ) : (
              <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 text-xs text-slate-300">
                Chrome / Edge ব্রাউজারের অ্যাড্রেস বারের ডানে থাকা <strong>Install App</strong> আইকন থেকে অথবা নিচের পোর্টেবল অ্যাপ ডাউনলোড বাটন ব্যবহার করে সরাসরি আপনার ডিভাইসে সেভ করুন।
              </div>
            )}
          </div>

          {/* 3. Direct File Downloads (Portable App Launcher + M3U Playlist) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => downloadPortableLauncher(shareUrl)}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-[#161D2F] hover:bg-[#1E273E] border border-white/10 text-left transition-colors cursor-pointer"
            >
              <Monitor className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs sm:text-sm font-semibold text-white flex items-center gap-1.5">
                  <span>পোর্টেবল সফটওয়্যার</span>
                  <FileDown className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Windows / Mac / Android শর্টকাট ফাইল (.html) ডাউনলোড করুন
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => downloadM3UPlaylist(channels)}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-[#161D2F] hover:bg-[#1E273E] border border-white/10 text-left transition-colors cursor-pointer"
            >
              <Tv className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs sm:text-sm font-semibold text-white flex items-center gap-1.5">
                  <span>IPTV প্লেলিস্ট (.m3u)</span>
                  <FileDown className="w-3.5 h-3.5 text-sky-400" />
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  VLC বা Smart TV-তে দেখার জন্য {channels.length} টি চ্যানেল ডাউনলোড
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
