import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import {
  Power,
  Volume2,
  VolumeX,
  RefreshCw,
  SkipForward,
  Star,
  Globe,
  Tv,
  Loader2,
} from 'lucide-react';
import { Channel, CountryInfo, PictureMode } from '../types/tv';
import { SamiyaChannelBroadcast } from './SamiyaChannelBroadcast';

interface TVViewportProps {
  tvPowerOn: boolean;
  currentChannel: Channel;
  channels: Channel[];
  countries: CountryInfo[];
  selectedCountry: string;
  volume: number;
  isMuted: boolean;
  pictureMode: PictureMode;
  numericBuffer: string;
  showInfoBanner: boolean;
  showVolumeOsd: boolean;
  overlayMode: 'none' | 'guide' | 'countries';
  focusedGuideIndex: number;
  favorites: string[];
  tributeSegment: number;
  isLoadingCountry: boolean;
  tvContainerRef: React.RefObject<HTMLDivElement | null>;
  onTributeSegmentChange: (idx: number) => void;
  onSelectChannel: (channel: Channel) => void;
  onSelectCountry: (countryCode: string) => void;
  onCloseOverlay: () => void;
  onNextChannel: () => void;
  onOpenDownload: () => void;
  onPowerOn: () => void;
}

const PICTURE_FILTER_CLASS: Record<PictureMode, string> = {
  'hd-clear': 'contrast-[1.08] saturate-[1.12] brightness-[1.03]',
  cinema: 'contrast-[1.12] saturate-[0.95] brightness-[0.98]',
  vivid: 'contrast-[1.14] saturate-[1.28] brightness-[1.06]',
  sports: 'contrast-[1.10] saturate-[1.18] brightness-[1.05]',
};

const PICTURE_LABEL: Record<PictureMode, string> = {
  'hd-clear': 'HD+ CLEAR',
  cinema: 'CINEMA PRO',
  vivid: 'VIVID HD+',
  sports: 'SPORTS 60FPS',
};

export const TVViewport: React.FC<TVViewportProps> = ({
  tvPowerOn,
  currentChannel,
  channels,
  countries,
  selectedCountry,
  volume,
  isMuted,
  pictureMode,
  numericBuffer,
  showInfoBanner,
  showVolumeOsd,
  overlayMode,
  focusedGuideIndex,
  favorites,
  tributeSegment,
  isLoadingCountry,
  tvContainerRef,
  onTributeSegmentChange,
  onSelectChannel,
  onSelectCountry,
  onCloseOverlay,
  onNextChannel,
  onOpenDownload,
  onPowerOn,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [streamStatus, setStreamStatus] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');
  const [retrySeed, setRetrySeed] = useState(0);

  // Sync volume & mute to video element
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = Math.min(1, Math.max(0, volume / 100));
    video.muted = isMuted;
  }, [volume, isMuted, currentChannel.id]);

  // Attach HLS stream whenever channel changes (excluding Channel 001 tribute)
  useEffect(() => {
    if (!tvPowerOn || currentChannel.isTributeChannel || !currentChannel.streamUrl) {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      setStreamStatus('idle');
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    setStreamStatus('loading');

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const url = currentChannel.streamUrl;

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        manifestLoadingTimeOut: 9000,
        manifestLoadingMaxRetry: 1,
      });
      hlsRef.current = hls;

      hls.loadSource(url);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.volume = Math.min(1, Math.max(0, volume / 100));
        video.muted = isMuted;
        video
          .play()
          .then(() => setStreamStatus('playing'))
          .catch(() => {
            // Autoplay fallback: start muted if browser blocked unmuted autoplay
            video.muted = true;
            video
              .play()
              .then(() => setStreamStatus('playing'))
              .catch(() => setStreamStatus('error'));
          });
      });

      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          setStreamStatus('error');
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url;
      video
        .play()
        .then(() => setStreamStatus('playing'))
        .catch(() => setStreamStatus('error'));
    } else {
      setStreamStatus('error');
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [tvPowerOn, currentChannel.id, currentChannel.streamUrl, currentChannel.isTributeChannel, retrySeed]);

  const isFavorite = favorites.includes(currentChannel.id);

  return (
    <div
      ref={tvContainerRef}
      className="relative w-full aspect-video rounded-2xl bg-[#05070B] border-[6px] border-[#181E2E] shadow-2xl overflow-hidden"
    >
      {/* Power Off Standby Screen */}
      {!tvPowerOn ? (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#030508] text-center p-6">
          <button
            type="button"
            onClick={onPowerOn}
            className="w-16 h-16 rounded-full bg-white/5 hover:bg-amber-400/15 border border-white/15 hover:border-amber-400/50 flex items-center justify-center text-slate-300 hover:text-amber-300 transition-colors cursor-pointer mb-4"
            aria-label="Turn TV On"
          >
            <Power className="w-7 h-7" />
          </button>
          <p className="font-display text-lg font-semibold text-slate-200">
            SAMIYA SMART LIVE TV+ · Standby
          </p>
          <p className="text-sm text-slate-400 mt-1">
            রিমোটের <span className="text-amber-300 font-medium">POWER</span> বাটনে চাপ দিয়ে টিভি চালু করুন
          </p>
        </div>
      ) : (
        <div className="relative w-full h-full animate-tv-power">
          {/* Channel 001 Tribute Broadcast OR Live HLS Video */}
          {currentChannel.isTributeChannel ? (
            <SamiyaChannelBroadcast
              volume={volume}
              isMuted={isMuted}
              externalSegmentIndex={tributeSegment}
              onSegmentChange={onTributeSegmentChange}
              onOpenDownload={onOpenDownload}
              onTuneWorldTV={onNextChannel}
            />
          ) : (
            <div className="relative w-full h-full bg-black">
              <video
                ref={videoRef}
                playsInline
                controls={false}
                className={`w-full h-full object-contain bg-black transition-[filter] duration-200 ${PICTURE_FILTER_CLASS[pictureMode]}`}
              />

              {/* Subtle Top-Right Broadcast Corner Mark for Live TV */}
              {streamStatus === 'playing' && (
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 rounded-md text-xs text-slate-100 pointer-events-none">
                  <span className="font-mono-tabular font-bold text-amber-300">
                    CH {currentChannel.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium truncate max-w-[180px] sm:max-w-xs">
                    {currentChannel.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-sky-300 font-semibold">{PICTURE_LABEL[pictureMode]}</span>
                </div>
              )}

              {/* Loading Overlay */}
              {streamStatus === 'loading' && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#060910]/90 text-center p-6">
                  <img
                    src="/src/assets/images/world_broadcast_poster_1797573128308.jpg"
                    alt="Connecting broadcast satellite"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
                  />
                  <div className="relative z-10 flex flex-col items-center">
                    <Loader2 className="w-9 h-9 text-amber-400 animate-spin mb-3" />
                    <p className="font-mono-tabular text-xs text-amber-300 tracking-wider mb-1">
                      TUNING CH {currentChannel.number} · {PICTURE_LABEL[pictureMode]}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {currentChannel.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      {currentChannel.countryName} · {currentChannel.category}
                    </p>
                  </div>
                </div>
              )}

              {/* Graceful Stream Error / Geo-Block Fallback */}
              {streamStatus === 'error' && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#060910]/95 text-center p-6">
                  <img
                    src="/src/assets/images/world_broadcast_poster_1797573128308.jpg"
                    alt="Broadcast Signal Standby"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
                  />
                  <div className="relative z-10 max-w-md space-y-3 bg-[#0D1322]/90 border border-white/10 rounded-xl p-5 backdrop-blur-md">
                    <p className="font-mono-tabular text-xs text-amber-300">
                      CH {currentChannel.number} · {currentChannel.countryName}
                    </p>
                    <h3 className="font-display text-lg font-bold text-white">
                      {currentChannel.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      এই চ্যানেলের লাইভ স্ট্রিমটি সাময়িকভাবে অফলাইন বা নেটওয়ার্ক রেস্ট্রিক্টেড। রিমোটের{' '}
                      <span className="text-amber-300 font-semibold">CH+</span> চেপে পরবর্তী চ্যানেলে যান অথবা পুনরায় চেষ্টা করুন।
                    </p>
                    <div className="flex items-center justify-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setRetrySeed((s) => s + 1)}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>পুনরায় চেষ্টা</span>
                      </button>
                      <button
                        type="button"
                        onClick={onNextChannel}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-slate-950 transition-colors cursor-pointer"
                      >
                        <SkipForward className="w-3.5 h-3.5" />
                        <span>পরবর্তী চ্যানেল (CH+)</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Numeric Channel Entry OSD (Top-Right) */}
          {numericBuffer && (
            <div className="absolute top-4 right-4 z-30 bg-black/85 border border-amber-400/50 rounded-lg px-4 py-2 shadow-lg pointer-events-none">
              <div className="text-[11px] text-slate-400 font-medium">CHANNEL TUNE</div>
              <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-amber-300 tracking-widest">
                {numericBuffer.padEnd(3, '_')}
              </div>
            </div>
          )}

          {/* Volume Bar OSD */}
          {showVolumeOsd && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-black/85 border border-white/15 rounded-lg px-4 py-2.5 min-w-[210px] shadow-xl pointer-events-none">
              {isMuted || volume === 0 ? (
                <VolumeX className="w-5 h-5 text-rose-400 shrink-0" />
              ) : (
                <Volume2 className="w-5 h-5 text-amber-400 shrink-0" />
              )}
              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-150"
                  style={{ width: `${isMuted ? 0 : volume}%` }}
                />
              </div>
              <span className="font-mono-tabular text-xs font-bold text-white w-9 text-right">
                {isMuted ? 'MUTE' : `${volume}%`}
              </span>
            </div>
          )}

          {/* Smart TV Channel Info Banner OSD (auto-hides) */}
          {showInfoBanner && !currentChannel.isTributeChannel && overlayMode === 'none' && (
            <div className="absolute bottom-4 inset-x-4 z-30 bg-[#0A0E18]/92 backdrop-blur-md border border-white/15 rounded-xl p-3.5 sm:p-4 flex items-center justify-between gap-4 shadow-2xl pointer-events-none">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="font-mono-tabular text-xl sm:text-2xl font-bold text-amber-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg shrink-0">
                  {currentChannel.number}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-display text-sm sm:text-base font-bold text-white truncate">
                      {currentChannel.name}
                    </h4>
                    {isFavorite && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300 mt-0.5 truncate">
                    <span>{currentChannel.countryName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentChannel.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-sky-300 font-semibold">{PICTURE_LABEL[pictureMode]}</span>
                  </div>
                </div>
              </div>
              <div className="hidden sm:block text-right text-xs text-slate-400 shrink-0">
                <div>রিমোট: CH+ / CH-</div>
                <div>Guide দেখতে OK চাপুন</div>
              </div>
            </div>
          )}

          {/* On-Screen Channel & Country Guide Overlay (Remote Navigable!) */}
          {overlayMode !== 'none' && (
            <div className="absolute inset-0 z-40 bg-[#070B14]/94 backdrop-blur-md flex flex-col p-4 sm:p-6">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  {overlayMode === 'countries' ? (
                    <Globe className="w-5 h-5 text-amber-400" />
                  ) : (
                    <Tv className="w-5 h-5 text-amber-400" />
                  )}
                  <h3 className="font-display text-base sm:text-lg font-bold text-white">
                    {overlayMode === 'countries'
                      ? 'দেশ নির্বাচন করুন (Select Country — Remote ↑↓ + OK)'
                      : `চ্যানেল গাইড (${channels.length} HD+ Channels — Remote ↑↓ + OK)`}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onCloseOverlay}
                  className="text-xs font-medium text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  বন্ধ করুন (ESC)
                </button>
              </div>

              {isLoadingCountry ? (
                <div className="flex-1 flex flex-col items-center justify-center text-slate-300 gap-2">
                  <Loader2 className="w-7 h-7 text-amber-400 animate-spin" />
                  <p className="text-sm">দেশের লাইভ চ্যানেল লোড হচ্ছে...</p>
                </div>
              ) : overlayMode === 'countries' ? (
                <div className="flex-1 overflow-y-auto tv-scroll grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 pt-4">
                  {countries.map((country, idx) => {
                    const isFocused = idx === focusedGuideIndex;
                    const isActive = country.code === selectedCountry;
                    return (
                      <button
                        key={country.code}
                        type="button"
                        onClick={() => onSelectCountry(country.code)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-lg text-left border transition-colors cursor-pointer ${
                          isFocused
                            ? 'bg-amber-400 text-slate-950 border-amber-300 font-semibold'
                            : isActive
                            ? 'bg-white/15 text-white border-amber-400/50'
                            : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <span className="text-xl shrink-0">{country.flag}</span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">{country.name}</div>
                          <div
                            className={`text-[11px] truncate ${
                              isFocused ? 'text-slate-800' : 'text-slate-400'
                            }`}
                          >
                            {country.nativeName}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto tv-scroll grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4">
                  {channels.map((ch, idx) => {
                    const isFocused = idx === focusedGuideIndex;
                    const isCurrent = ch.id === currentChannel.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => onSelectChannel(ch)}
                        className={`flex items-center justify-between gap-3 p-2.5 rounded-lg text-left border transition-colors cursor-pointer ${
                          isFocused
                            ? 'bg-amber-400 text-slate-950 border-amber-300'
                            : isCurrent
                            ? 'bg-white/15 text-white border-amber-400/50'
                            : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`font-mono-tabular text-xs font-bold px-2 py-1 rounded ${
                              isFocused
                                ? 'bg-slate-950 text-amber-300'
                                : 'bg-black/40 text-amber-300'
                            }`}
                          >
                            {ch.number}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-semibold truncate">{ch.name}</div>
                            <div
                              className={`text-[11px] truncate ${
                                isFocused ? 'text-slate-800' : 'text-slate-400'
                              }`}
                            >
                              {ch.countryName} · {ch.category}
                            </div>
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-semibold shrink-0 ${
                            isFocused ? 'text-slate-900' : 'text-sky-300'
                          }`}
                        >
                          {ch.quality}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
