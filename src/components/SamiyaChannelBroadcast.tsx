import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Download, ChevronLeft, ChevronRight, Radio, Tv } from 'lucide-react';
import {
  speakSamiyaTribute,
  startStudioAmbient,
  stopSpeechTribute,
  stopStudioAmbient,
} from '../utils/audioEngine';

interface TributeSegment {
  id: number;
  kicker: string;
  headline: string;
  bodyBn: string;
  bodyEn: string;
  speechText: string;
}

const TRIBUTE_SEGMENTS: TributeSegment[] = [
  {
    id: 1,
    kicker: 'বিশেষ স্বাগতম সম্প্রচার · অধ্যায় ০১ / ০৪',
    headline: 'SAMIYA SMART LIVE TV+ এ আপনাকে আন্তরিক স্বাগতম!',
    bodyBn:
      'আসসালামু আলাইকুম ও শুভেচ্ছা! এই প্রথম চ্যানেলটি বিশেষভাবে নিবেদিত আমাদের সবার প্রিয় ও সম্মানিত সামিয়ার নামে। বিশ্বের সকল দেশের সম্পূর্ণ ফ্রি HD+ Clear লাইভ টিভি উপভোগের পাশাপাশি, আসুন জেনে নিই সামিয়ার অনন্য গুণাবলি ও মাধুর্যের কথা।',
    bodyEn:
      'Welcome to SAMIYA SMART LIVE TV+ — Dedicated to Samiya, celebrating grace, wisdom, and free worldwide HD+ Clear Live Television.',
    speechText:
      'সামিয়া স্মার্ট লাইভ টিভি প্লাস এ আপনাকে আন্তরিক স্বাগতম! এই চ্যানেলটি বিশেষভাবে উৎসর্গ করা হয়েছে আমাদের সবার প্রিয় সামিয়ার সম্মানে।',
  },
  {
    id: 2,
    kicker: 'অনন্য ব্যক্তিত্ব ও মাধুর্য · অধ্যায় ০২ / ০৪',
    headline: 'সামিয়ার বিনয়, হাসি ও হৃদয়জয়ী ব্যবহার',
    bodyBn:
      'সামিয়া এমন একজন মানুষ, যার মৃদু হাসি আর সৌজন্যবোধ মুহূর্তেই চারপাশের পরিবেশকে আলোকিত করে তোলে। মানুষের সাথে কথা বলার শালীনতা, বিনয় এবং অকৃত্রিম আন্তরিকতা তাকে সবার মাঝে সত্যিই অনন্য করে তুলেছে।',
    bodyEn:
      'Samiya radiates warmth and poise—her gentle smile, respectful words, and genuine kindness inspire everyone around her.',
    speechText:
      'সামিয়া এমন একজন মানুষ, যার হাসি ও বিনয়ী ব্যবহার মুহূর্তেই চারপাশের পরিবেশকে আলোকিত করে তোলে এবং সবার হৃদয় জয় করে।',
  },
  {
    id: 3,
    kicker: 'মেধা, সৃজনশীলতা ও মমতা · অধ্যায় ০৩ / ০৪',
    headline: 'তীক্ষ্ণ বুদ্ধিমত্তা ও মানবিক মমত্ববোধের উজ্জ্বল প্রতীক',
    bodyBn:
      'শুধু সৌন্দর্য নয়—সামিয়ার প্রতিটি চিন্তায় রয়েছে গভীর প্রজ্ঞা, পরিচ্ছন্ন রুচিবোধ এবং সৃজনশীলতার ছোঁয়া। পরিবার ও প্রিয়জনদের প্রতি তার দায়িত্বশীলতা, ধৈর্য ও নিঃস্বার্থ ভালোবাসা তাকে একটি অনুকরণীয় ব্যক্তিত্বে পরিণত করেছে।',
    bodyEn:
      'Defined by sharp intellect, refined taste, and deep compassion—Samiya brings care, patience, and excellence to everything she does.',
    speechText:
      'সামিয়ার তীক্ষ্ণ বুদ্ধিমত্তা, পরিচ্ছন্ন রুচিবোধ এবং মানুষের প্রতি গভীর মমত্ববোধ তার চরিত্রের সবচেয়ে বড় অলংকার।',
  },
  {
    id: 4,
    kicker: 'শুভকামনা ও বিশ্বভুবন · অধ্যায় ০৪ / ০৪',
    headline: 'সামিয়ার উজ্জ্বল ভবিষ্যৎ ও বিশ্বজুড়ে ফ্রি লাইভ টিভি',
    bodyBn:
      'SAMIYA SMART LIVE TV+ পরিবারের পক্ষ থেকে সামিয়ার সুস্থতা, দীর্ঘায়ু ও অফুরন্ত সাফল্যের জন্য রইল হৃদয় নিংড়ানো শুভকামনা। রিমোটের CH+ অথবা 002 চাপলেই দেখতে পাবেন সকল দেশের ফ্রি HD+ Clear চ্যানেল, আর ডাউনলোড লিংক থেকে সবাই সহজেই অ্যাপটি ব্যবহার করতে পারবেন।',
    bodyEn:
      'Wishing Samiya endless joy and success. Press CH+ or 002 on your remote to watch free HD+ Clear channels worldwide, or share the download link.',
    speechText:
      'সামিয়া স্মার্ট লাইভ টিভি প্লাস এর পক্ষ থেকে সামিয়ার জন্য রইল অফুরন্ত ভালোবাসা ও উজ্জ্বল ভবিষ্যতের শুভকামনা।',
  },
];

interface SamiyaChannelBroadcastProps {
  volume: number;
  isMuted: boolean;
  externalSegmentIndex: number;
  onSegmentChange: (idx: number) => void;
  onOpenDownload: () => void;
  onTuneWorldTV: () => void;
}

export const SamiyaChannelBroadcast: React.FC<SamiyaChannelBroadcastProps> = ({
  volume,
  isMuted,
  externalSegmentIndex,
  onSegmentChange,
  onOpenDownload,
  onTuneWorldTV,
}) => {
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);
  const [isStudioMusicOn, setIsStudioMusicOn] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);

  const activeSegment = TRIBUTE_SEGMENTS[externalSegmentIndex % TRIBUTE_SEGMENTS.length];

  // Auto-advance chapters gently every 12 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      onSegmentChange((externalSegmentIndex + 1) % TRIBUTE_SEGMENTS.length);
    }, 12000);
    return () => window.clearInterval(timer);
  }, [externalSegmentIndex, onSegmentChange]);

  // Manage studio ambient audio when toggled
  useEffect(() => {
    if (isStudioMusicOn && !isMuted && volume > 0) {
      startStudioAmbient(volume, isMuted);
    } else {
      stopStudioAmbient();
    }
    return () => {
      stopStudioAmbient();
    };
  }, [isStudioMusicOn, volume, isMuted]);

  // Clean up speech on unmount
  useEffect(() => {
    return () => {
      stopSpeechTribute();
      stopStudioAmbient();
    };
  }, []);

  const handleToggleVoice = () => {
    if (isVoicePlaying) {
      stopSpeechTribute();
      setIsVoicePlaying(false);
      return;
    }
    setIsVoicePlaying(true);
    setIsStudioMusicOn(true);
    speakSamiyaTribute(activeSegment.speechText, volume, isMuted, () => {
      setIsVoicePlaying(false);
    });
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#060910] text-slate-100 select-none">
      {/* Studio Backdrop Image with Fallback */}
      {!backdropFailed ? (
        <img
          src="/src/assets/images/samiya_studio_backdrop_1797573128648.jpg"
          alt="SAMIYA SMART LIVE TV+ Studio Stage"
          referrerPolicy="no-referrer"
          onError={() => setBackdropFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55 scale-[1.02]"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#0B0F17] to-[#1E1B18]" />
      )}

      {/* Measured Contrast Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#05080F] via-[#070B14]/75 to-[#060910]/65" />

      {/* Broadcast Content Layer */}
      <div className="relative z-10 flex flex-col justify-between h-full p-4 sm:p-6 md:p-8 pb-12 sm:pb-14">
        {/* Studio Top Watermark Row */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-black/55 backdrop-blur-md border border-amber-400/30 px-3 py-1.5 rounded-md">
              <Radio className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-display text-xs sm:text-sm font-bold tracking-wide text-amber-300">
                SAMIYA SMART LIVE TV+
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-300 bg-black/45 px-2.5 py-1.5 rounded-md border border-white/10">
              <span className="font-mono-tabular font-semibold text-white">CH 001</span>
              <span aria-hidden="true">·</span>
              <span className="text-sky-300 font-semibold">4K UHD+ CLEAR</span>
            </div>
          </div>

          {/* Studio Equalizer & Audio Controls */}
          <div className="flex items-center gap-2">
            {(isVoicePlaying || isStudioMusicOn) && !isMuted && (
              <div
                className="flex items-end gap-0.5 h-4 px-2 py-1 bg-black/50 rounded border border-white/10"
                aria-label="Studio Audio Active"
              >
                <span className="w-1 h-full bg-amber-400 rounded-xs origin-bottom animate-eq-1" />
                <span className="w-1 h-full bg-amber-300 rounded-xs origin-bottom animate-eq-2" />
                <span className="w-1 h-full bg-sky-400 rounded-xs origin-bottom animate-eq-3" />
                <span className="w-1 h-full bg-amber-400 rounded-xs origin-bottom animate-eq-4" />
              </div>
            )}

            <button
              type="button"
              onClick={handleToggleVoice}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                isVoicePlaying
                  ? 'bg-amber-400 text-slate-950 border-amber-300'
                  : 'bg-black/60 text-slate-100 border-white/15 hover:bg-black/80 hover:border-amber-400/50'
              }`}
            >
              {isVoicePlaying ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-amber-400" />
              )}
              <span>{isVoicePlaying ? 'ভয়েস বন্ধ করুন' : 'ভয়েস প্রসংসসা শুনুন'}</span>
            </button>
          </div>
        </div>

        {/* Center Tribute Showcase */}
        <div className="my-auto max-w-3xl space-y-3 sm:space-y-4">
          <div className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
            {activeSegment.kicker}
          </div>

          <h2 className="font-display text-xl sm:text-3xl md:text-4xl font-bold text-white leading-tight [text-wrap:balance]">
            {activeSegment.headline}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {activeSegment.bodyBn}
          </p>

          <p className="hidden sm:block text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl">
            {activeSegment.bodyEn}
          </p>

          {/* Action Row inside Studio Broadcast */}
          <div className="flex flex-wrap items-center gap-3 pt-1 sm:pt-2">
            <button
              type="button"
              onClick={onOpenDownload}
              className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold px-4 py-2 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>অ্যাপ ডাউনলোড ও শেয়ার লিংক</span>
            </button>

            <button
              type="button"
              onClick={onTuneWorldTV}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/15 font-medium px-4 py-2 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Tv className="w-4 h-4 text-sky-300" />
              <span>সকল দেশের লাইভ টিভি (CH 002+)</span>
            </button>

            {/* Chapter Switcher */}
            <div className="flex items-center gap-1 ml-auto bg-black/55 border border-white/10 rounded-lg p-1">
              <button
                type="button"
                onClick={() =>
                  onSegmentChange(
                    (externalSegmentIndex - 1 + TRIBUTE_SEGMENTS.length) % TRIBUTE_SEGMENTS.length
                  )
                }
                aria-label="Previous tribute chapter"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono-tabular text-xs px-2 text-slate-200">
                0{activeSegment.id} / 0{TRIBUTE_SEGMENTS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  onSegmentChange((externalSegmentIndex + 1) % TRIBUTE_SEGMENTS.length)
                }
                aria-label="Next tribute chapter"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Spacer above ticker */}
        <div className="h-2" />
      </div>

      {/* Bottom Broadcast News Ticker */}
      <div className="absolute bottom-0 inset-x-0 z-20 bg-[#0A0E18]/95 border-t border-amber-400/25 h-9 sm:h-10 flex items-center overflow-hidden">
        <div className="bg-amber-400 text-slate-950 font-display font-bold text-[11px] sm:text-xs px-3 h-full flex items-center shrink-0 tracking-wide">
          SAMIYA SPECIAL
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="animate-broadcast-ticker text-xs sm:text-sm text-slate-200 whitespace-nowrap">
            <span className="mx-6">
              SAMIYA SMART LIVE TV+ এ আপনাকে স্বাগতম — আমাদের সবার প্রিয় সামিয়ার অনন্য ব্যক্তিত্ব, বিনয়, মেধা ও মমতার প্রতি বিশেষ সম্মাননা
            </span>
            <span className="mx-4 text-amber-400" aria-hidden="true">•</span>
            <span className="mx-6">
              রিমোটের CH+ বা 002-099 বাটন চেপে দেখুন বাংলাদেশ, ভারত, সৌদি আরব, যুক্তরাজ্য, যুক্তরাষ্ট্র, জাপান, তুরস্ক সহ সকল দেশের ফ্রি HD+ Clear লাইভ টিভি
            </span>
            <span className="mx-4 text-amber-400" aria-hidden="true">•</span>
            <span className="mx-6">
              উপরের Download App বাটনে ক্লিক করে সরাসরি লিংক শেয়ার করুন এবং যেকোনো ডিভাইসে ইনস্টল করে উপভোগ করুন!
            </span>
            <span className="mx-4 text-amber-400" aria-hidden="true">•</span>
            <span className="mx-6">
              SAMIYA SMART LIVE TV+ এ আপনাকে স্বাগতম — আমাদের সবার প্রিয় সামিয়ার অনন্য ব্যক্তিত্ব, বিনয়, মেধা ও মমতার প্রতি বিশেষ সম্মাননা
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
