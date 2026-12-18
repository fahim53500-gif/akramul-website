/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Search, Star, Globe, Tv, WifiOff } from 'lucide-react';
import {
  COUNTRIES,
  CURATED_CHANNELS,
  SAMIYA_CHANNEL,
  assignChannelNumbers,
  fetchCountryChannels,
} from './data/channels';
import { Channel, PictureMode, RemoteAction } from './types/tv';
import { TVViewport } from './components/TVViewport';
import { SmartRemote } from './components/SmartRemote';
import { DownloadShareModal } from './components/DownloadShareModal';
import { playPowerOnChime, playRemoteClick, stopSpeechTribute, stopStudioAmbient } from './utils/audioEngine';

const FAVORITES_STORAGE_KEY = 'samiya_smart_tv_favorites_v1';
const PICTURE_MODES: PictureMode[] = ['hd-clear', 'cinema', 'vivid', 'sports'];

export default function App() {
  const [tvPowerOn, setTvPowerOn] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState<string>('ALL');
  const [channels, setChannels] = useState<Channel[]>(() => assignChannelNumbers(CURATED_CHANNELS));
  const [currentChannelId, setCurrentChannelId] = useState<string>(SAMIYA_CHANNEL.id);
  const [isLoadingCountry, setIsLoadingCountry] = useState(false);

  const [volume, setVolume] = useState<number>(80);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [pictureMode, setPictureMode] = useState<PictureMode>('hd-clear');

  const [numericBuffer, setNumericBuffer] = useState<string>('');
  const [showInfoBanner, setShowInfoBanner] = useState<boolean>(false);
  const [showVolumeOsd, setShowVolumeOsd] = useState<boolean>(false);
  const [overlayMode, setOverlayMode] = useState<'none' | 'guide' | 'countries'>('none');
  const [focusedGuideIndex, setFocusedGuideIndex] = useState<number>(0);
  const [tributeSegment, setTributeSegment] = useState<number>(0);

  const [activeNavTab, setActiveNavTab] = useState<'ch1' | 'world' | 'guide' | 'favorites'>('ch1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isDownloadOpen, setIsDownloadOpen] = useState<boolean>(false);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [SAMIYA_CHANNEL.id];
    } catch {
      return [SAMIYA_CHANNEL.id];
    }
  });

  const tvContainerRef = useRef<HTMLDivElement | null>(null);
  const infoTimerRef = useRef<number | null>(null);
  const volTimerRef = useRef<number | null>(null);
  const digitTimerRef = useRef<number | null>(null);

  // Sync favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota issues
    }
  }, [favorites]);

  // Monitor online/offline state for PWA awareness
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const currentChannel = useMemo(() => {
    return channels.find((c) => c.id === currentChannelId) || channels[0] || SAMIYA_CHANNEL;
  }, [channels, currentChannelId]);

  const currentChannelIndex = useMemo(() => {
    const idx = channels.findIndex((c) => c.id === currentChannel.id);
    return idx >= 0 ? idx : 0;
  }, [channels, currentChannel.id]);

  const triggerInfoBanner = useCallback(() => {
    if (infoTimerRef.current) window.clearTimeout(infoTimerRef.current);
    setShowInfoBanner(true);
    infoTimerRef.current = window.setTimeout(() => {
      setShowInfoBanner(false);
    }, 4500);
  }, []);

  const triggerVolumeOsd = useCallback(() => {
    if (volTimerRef.current) window.clearTimeout(volTimerRef.current);
    setShowVolumeOsd(true);
    volTimerRef.current = window.setTimeout(() => {
      setShowVolumeOsd(false);
    }, 2200);
  }, []);

  const tuneToChannel = useCallback(
    (channel: Channel) => {
      setCurrentChannelId(channel.id);
      setOverlayMode('none');
      setActiveNavTab(channel.isTributeChannel ? 'ch1' : 'world');
      triggerInfoBanner();
    },
    [triggerInfoBanner]
  );

  const handleSelectCountry = useCallback(
    async (countryCode: string) => {
      setSelectedCountry(countryCode);
      setIsLoadingCountry(true);
      const list = await fetchCountryChannels(countryCode);
      setChannels(list);
      setIsLoadingCountry(false);
      setOverlayMode('none');
      setFocusedGuideIndex(0);

      // Tune to first country channel (002) if user picked a specific country, else stay or tune
      if (countryCode !== 'ALL' && list.length > 1) {
        tuneToChannel(list[1]);
      } else if (list.length > 0) {
        tuneToChannel(list[0]);
      }
    },
    [tuneToChannel]
  );

  const stepChannel = useCallback(
    (delta: number) => {
      if (channels.length === 0) return;
      const nextIdx = (currentChannelIndex + delta + channels.length) % channels.length;
      tuneToChannel(channels[nextIdx]);
    },
    [channels, currentChannelIndex, tuneToChannel]
  );

  const toggleFavorite = useCallback((channelId: string) => {
    setFavorites((prev) =>
      prev.includes(channelId) ? prev.filter((id) => id !== channelId) : [...prev, channelId]
    );
  }, []);

  const handleFullscreen = useCallback(() => {
    const el = tvContainerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const handleRemoteAction = useCallback(
    (action: RemoteAction) => {
      if (action === 'POWER') {
        setTvPowerOn((prev) => {
          const next = !prev;
          if (next) {
            playPowerOnChime(volume, isMuted);
            triggerInfoBanner();
          } else {
            stopSpeechTribute();
            stopStudioAmbient();
            setOverlayMode('none');
          }
          return next;
        });
        return;
      }

      if (!tvPowerOn) return;
      playRemoteClick(isMuted);

      switch (action) {
        case 'MUTE':
          setIsMuted((prev) => !prev);
          triggerVolumeOsd();
          break;

        case 'VOL_UP':
          setIsMuted(false);
          setVolume((v) => Math.min(100, v + 10));
          triggerVolumeOsd();
          break;

        case 'VOL_DOWN':
          setVolume((v) => Math.max(0, v - 10));
          triggerVolumeOsd();
          break;

        case 'CH_UP':
          stepChannel(1);
          break;

        case 'CH_DOWN':
          stepChannel(-1);
          break;

        case 'HOME':
          tuneToChannel(SAMIYA_CHANNEL);
          break;

        case 'GUIDE':
          setOverlayMode((prev) => {
            const next = prev === 'guide' ? 'none' : 'guide';
            if (next === 'guide') setFocusedGuideIndex(currentChannelIndex);
            return next;
          });
          break;

        case 'COUNTRY':
          setOverlayMode((prev) => {
            const next = prev === 'countries' ? 'none' : 'countries';
            if (next === 'countries') {
              const idx = COUNTRIES.findIndex((c) => c.code === selectedCountry);
              setFocusedGuideIndex(idx >= 0 ? idx : 0);
            }
            return next;
          });
          break;

        case 'FAV':
          toggleFavorite(currentChannel.id);
          triggerInfoBanner();
          break;

        case 'PICTURE':
          setPictureMode((prev) => {
            const idx = PICTURE_MODES.indexOf(prev);
            return PICTURE_MODES[(idx + 1) % PICTURE_MODES.length];
          });
          triggerInfoBanner();
          break;

        case 'FULLSCREEN':
          handleFullscreen();
          break;

        case 'DOWNLOAD':
          setIsDownloadOpen(true);
          break;

        case 'UP':
          if (overlayMode === 'guide') {
            setFocusedGuideIndex((i) => (i - 1 + channels.length) % channels.length);
          } else if (overlayMode === 'countries') {
            setFocusedGuideIndex((i) => (i - 1 + COUNTRIES.length) % COUNTRIES.length);
          } else {
            stepChannel(1);
          }
          break;

        case 'DOWN':
          if (overlayMode === 'guide') {
            setFocusedGuideIndex((i) => (i + 1) % channels.length);
          } else if (overlayMode === 'countries') {
            setFocusedGuideIndex((i) => (i + 1) % COUNTRIES.length);
          } else {
            stepChannel(-1);
          }
          break;

        case 'LEFT':
          if (overlayMode === 'guide') {
            setFocusedGuideIndex((i) => Math.max(0, i - 1));
          } else if (overlayMode === 'countries') {
            setFocusedGuideIndex((i) => Math.max(0, i - 1));
          } else if (currentChannel.isTributeChannel) {
            setTributeSegment((s) => (s - 1 + 4) % 4);
          } else {
            setVolume((v) => Math.max(0, v - 10));
            triggerVolumeOsd();
          }
          break;

        case 'RIGHT':
          if (overlayMode === 'guide') {
            setFocusedGuideIndex((i) => Math.min(channels.length - 1, i + 1));
          } else if (overlayMode === 'countries') {
            setFocusedGuideIndex((i) => Math.min(COUNTRIES.length - 1, i + 1));
          } else if (currentChannel.isTributeChannel) {
            setTributeSegment((s) => (s + 1) % 4);
          } else {
            setVolume((v) => Math.min(100, v + 10));
            triggerVolumeOsd();
          }
          break;

        case 'OK':
          if (overlayMode === 'guide') {
            const picked = channels[focusedGuideIndex];
            if (picked) tuneToChannel(picked);
          } else if (overlayMode === 'countries') {
            const pickedCountry = COUNTRIES[focusedGuideIndex];
            if (pickedCountry) handleSelectCountry(pickedCountry.code);
          } else {
            setFocusedGuideIndex(currentChannelIndex);
            setOverlayMode('guide');
          }
          break;
      }
    },
    [
      tvPowerOn,
      volume,
      isMuted,
      overlayMode,
      channels,
      focusedGuideIndex,
      currentChannel,
      currentChannelIndex,
      selectedCountry,
      stepChannel,
      tuneToChannel,
      toggleFavorite,
      handleFullscreen,
      handleSelectCountry,
      triggerInfoBanner,
      triggerVolumeOsd,
    ]
  );

  const commitNumericChannel = useCallback(
    (digits: string) => {
      const targetNum = parseInt(digits, 10);
      if (isNaN(targetNum)) return;
      const padded = String(targetNum).padStart(3, '0');
      const found = channels.find((c) => c.number === padded);
      if (found) {
        tuneToChannel(found);
      } else if (targetNum >= 1 && targetNum <= channels.length) {
        tuneToChannel(channels[targetNum - 1]);
      }
      setNumericBuffer('');
    },
    [channels, tuneToChannel]
  );

  const handleDigitPress = useCallback(
    (digit: string) => {
      if (!tvPowerOn) return;
      playRemoteClick(isMuted);

      setNumericBuffer((prev) => {
        const next = (prev + digit).slice(0, 3);
        if (digitTimerRef.current) window.clearTimeout(digitTimerRef.current);

        if (next.length === 3) {
          window.setTimeout(() => commitNumericChannel(next), 180);
        } else {
          digitTimerRef.current = window.setTimeout(() => {
            commitNumericChannel(next);
          }, 1150);
        }
        return next;
      });
    },
    [tvPowerOn, isMuted, commitNumericChannel]
  );

  // Full Physical Keyboard Remote Shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleDigitPress(e.key);
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          handleRemoteAction('UP');
          break;
        case 'ArrowDown':
          e.preventDefault();
          handleRemoteAction('DOWN');
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handleRemoteAction('LEFT');
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleRemoteAction('RIGHT');
          break;
        case 'Enter':
          e.preventDefault();
          handleRemoteAction('OK');
          break;
        case 'Escape':
          setOverlayMode('none');
          setIsDownloadOpen(false);
          break;
        case 'm':
        case 'M':
          handleRemoteAction('MUTE');
          break;
        case 'g':
        case 'G':
          handleRemoteAction('GUIDE');
          break;
        case 'c':
        case 'C':
          handleRemoteAction('COUNTRY');
          break;
        case 'f':
        case 'F':
          handleRemoteAction('FULLSCREEN');
          break;
        case '+':
        case '=':
          handleRemoteAction('VOL_UP');
          break;
        case '-':
        case '_':
          handleRemoteAction('VOL_DOWN');
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigitPress, handleRemoteAction]);

  const displayedDirectoryChannels = useMemo(() => {
    let list = channels;
    if (activeNavTab === 'favorites') {
      list = channels.filter((c) => favorites.includes(c.id));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.countryName.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.number.includes(q)
      );
    }
    return list;
  }, [channels, activeNavTab, favorites, searchQuery]);

  const activeCountryInfo = useMemo(() => {
    return COUNTRIES.find((c) => c.code === selectedCountry) || COUNTRIES[0];
  }, [selectedCountry]);

  return (
    <div className="min-h-screen bg-[#080B12] text-slate-100 flex flex-col">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#080B12]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              tuneToChannel(SAMIYA_CHANNEL);
            }}
            className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            SAMIYA SMART LIVE <span className="text-amber-400">TV+</span>
          </a>

          {/* Zone 2: 4 Concise Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <button
              type="button"
              onClick={() => {
                setActiveNavTab('ch1');
                tuneToChannel(SAMIYA_CHANNEL);
              }}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 border-b-2 ${
                activeNavTab === 'ch1' && currentChannel.isTributeChannel
                  ? 'text-amber-300 border-amber-400'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Channel 001
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveNavTab('world');
                setOverlayMode('countries');
              }}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 border-b-2 ${
                activeNavTab === 'world'
                  ? 'text-amber-300 border-amber-400'
                  : 'border-transparent hover:text-white'
              }`}
            >
              All Countries
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveNavTab('guide');
                setFocusedGuideIndex(currentChannelIndex);
                setOverlayMode('guide');
              }}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 border-b-2 ${
                activeNavTab === 'guide'
                  ? 'text-amber-300 border-amber-400'
                  : 'border-transparent hover:text-white'
              }`}
            >
              TV Guide
            </button>

            <button
              type="button"
              onClick={() => setActiveNavTab('favorites')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 border-b-2 ${
                activeNavTab === 'favorites'
                  ? 'text-amber-300 border-amber-400'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Favorites
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsDownloadOpen(true)}
              className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold px-4 py-2 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download App</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Broadcast Console */}
      <main id="top" className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-8">
        {/* Primary TV Viewport + Remote Control Row */}
        <section aria-label="Live TV Player and Remote Control" className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Left: 16:9 Smart TV Screen + Active Channel Bar */}
          <div className="w-full flex-1 min-w-0 space-y-4">
            <TVViewport
              tvPowerOn={tvPowerOn}
              currentChannel={currentChannel}
              channels={channels}
              countries={COUNTRIES}
              selectedCountry={selectedCountry}
              volume={volume}
              isMuted={isMuted}
              pictureMode={pictureMode}
              numericBuffer={numericBuffer}
              showInfoBanner={showInfoBanner}
              showVolumeOsd={showVolumeOsd}
              overlayMode={overlayMode}
              focusedGuideIndex={focusedGuideIndex}
              favorites={favorites}
              tributeSegment={tributeSegment}
              isLoadingCountry={isLoadingCountry}
              tvContainerRef={tvContainerRef}
              onTributeSegmentChange={setTributeSegment}
              onSelectChannel={tuneToChannel}
              onSelectCountry={handleSelectCountry}
              onCloseOverlay={() => setOverlayMode('none')}
              onNextChannel={() => stepChannel(1)}
              onOpenDownload={() => setIsDownloadOpen(true)}
              onPowerOn={() => handleRemoteAction('POWER')}
            />

            {/* Clean Unboxed Active Broadcast Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-1 pt-1">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono-tabular font-bold text-amber-300">
                    CH {currentChannel.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentChannel.countryName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentChannel.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-sky-300 font-semibold">{currentChannel.quality}</span>
                </div>
                <h1 className="font-display text-lg sm:text-xl font-bold text-white truncate mt-0.5">
                  {currentChannel.name}
                </h1>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleFavorite(currentChannel.id)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#121726] hover:bg-[#1B2236] border border-white/10 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Star
                    className={`w-3.5 h-3.5 ${
                      favorites.includes(currentChannel.id)
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <span>{favorites.includes(currentChannel.id) ? 'Saved' : 'Favorite'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOverlayMode('countries')}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#121726] hover:bg-[#1B2236] border border-white/10 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Globe className="w-3.5 h-3.5 text-sky-400" />
                  <span>
                    {activeCountryInfo.flag} {activeCountryInfo.name}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive Smart TV Remote */}
          <SmartRemote
            tvPowerOn={tvPowerOn}
            isMuted={isMuted}
            isFavorite={favorites.includes(currentChannel.id)}
            pictureMode={pictureMode}
            onAction={handleRemoteAction}
            onDigit={handleDigitPress}
          />
        </section>

        {/* Country Selector & Worldwide HD+ Clear Channel Directory */}
        <section aria-label="Worldwide Channels Directory" className="space-y-5 pt-2 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                সকল দেশের ফ্রি লাইভ টিভি চ্যানেল ({channels.length})
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                যেকোনো দেশ সিলেক্ট করুন অথবা রিমোটের নম্বর বাটন (001–{String(channels.length).padStart(3, '0')}) চেপে চ্যানেল পরিবর্তন করুন
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="চ্যানেল বা দেশ খুঁজুন..."
                className="w-full bg-[#101522] border border-white/10 focus:border-amber-400/60 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Country Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto tv-scroll pb-2">
            {COUNTRIES.map((country) => {
              const isSelected = country.code === selectedCountry;
              return (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => handleSelectCountry(country.code)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 border-amber-300 font-semibold'
                      : 'bg-[#101522] text-slate-300 border-white/10 hover:bg-[#171E30] hover:text-white'
                  }`}
                >
                  <span>{country.flag}</span>
                  <span>{country.name}</span>
                </button>
              );
            })}
          </div>

          {/* Channel Grid */}
          {isLoadingCountry ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-20 rounded-xl bg-[#101522] border border-white/5 animate-pulse"
                />
              ))}
            </div>
          ) : displayedDirectoryChannels.length === 0 ? (
            <div className="rounded-xl bg-[#101522] border border-white/10 p-8 text-center">
              <Tv className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-200">কোনো চ্যানেল পাওয়া যায়নি</p>
              <p className="text-xs text-slate-400 mt-1">
                সার্চ ফিল্টার পরিবর্তন করুন অথবা অন্য কোনো দেশ নির্বাচন করুন।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {displayedDirectoryChannels.map((ch) => {
                const isActive = ch.id === currentChannel.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => tuneToChannel(ch)}
                    className={`group flex items-start justify-between gap-3 p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#182034] border-amber-400/60'
                        : 'bg-[#101522] border-white/10 hover:bg-[#151C2E] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`font-mono-tabular text-xs font-bold px-2 py-1 rounded-md shrink-0 ${
                          isActive
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-[#080B12] text-amber-300 border border-white/10'
                        }`}
                      >
                        {ch.number}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white truncate group-hover:text-amber-200 transition-colors">
                          {ch.name}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1 truncate">
                          <span>{ch.countryName}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-sky-300/90 font-medium">{ch.quality}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-white/10 mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            SAMIYA SMART LIVE TV+ · Free Worldwide HD+ Clear Television
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => tuneToChannel(SAMIYA_CHANNEL)}
              className="hover:text-amber-300 transition-colors cursor-pointer"
            >
              Channel 001 (Samiya Special)
            </button>
            <button
              type="button"
              onClick={() => setIsDownloadOpen(true)}
              className="hover:text-amber-300 transition-colors cursor-pointer"
            >
              Download & Share Link
            </button>
          </div>
        </div>
      </footer>

      {/* Offline Connectivity Indicator (PWA Requirement) */}
      {!isOnline && (
        <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-xl">
          <WifiOff className="w-4 h-4" />
          <span>Offline Mode — ইন্টারনেট সংযোগ বিচ্ছিন্ন</span>
        </div>
      )}

      {/* Download & Share Modal */}
      <DownloadShareModal
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
        channels={channels}
      />
    </div>
  );
}
