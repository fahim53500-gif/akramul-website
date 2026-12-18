import React, { useState } from 'react';
import {
  Power,
  VolumeX,
  Volume2,
  Volume1,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Home,
  List,
  Globe,
  Star,
  Sparkles,
  Maximize2,
  Download,
} from 'lucide-react';
import { PictureMode, RemoteAction } from '../types/tv';

interface SmartRemoteProps {
  tvPowerOn: boolean;
  isMuted: boolean;
  isFavorite: boolean;
  pictureMode: PictureMode;
  onAction: (action: RemoteAction) => void;
  onDigit: (digit: string) => void;
}

export const SmartRemote: React.FC<SmartRemoteProps> = ({
  tvPowerOn,
  isMuted,
  isFavorite,
  pictureMode,
  onAction,
  onDigit,
}) => {
  const [irFlash, setIrFlash] = useState(false);

  const triggerIr = () => {
    setIrFlash(true);
    window.setTimeout(() => setIrFlash(false), 140);
  };

  const handleBtn = (action: RemoteAction) => {
    triggerIr();
    onAction(action);
  };

  const handleNum = (num: string) => {
    triggerIr();
    onDigit(num);
  };

  return (
    <aside
      aria-label="Smart TV Remote Control"
      className="w-full lg:w-[292px] shrink-0 rounded-2xl bg-[#111624] border border-white/10 p-4 shadow-2xl flex flex-col gap-3.5 select-none"
    >
      {/* Top IR Blaster & Brand Row */}
      <div className="flex items-center justify-between px-1">
        <button
          type="button"
          onClick={() => handleBtn('POWER')}
          title="Power On / Off"
          aria-label="Power"
          className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all cursor-pointer active:scale-95 ${
            tvPowerOn
              ? 'bg-rose-500/15 border-rose-500/50 text-rose-400 hover:bg-rose-500/25'
              : 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/25'
          }`}
        >
          <Power className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center">
          <div
            className={`w-2 h-2 rounded-full transition-opacity duration-100 mb-1 ${
              irFlash ? 'bg-rose-500 opacity-100 shadow-[0_0_8px_#f43f5e]' : 'bg-slate-700 opacity-60'
            }`}
          />
          <span className="font-display text-[11px] font-bold tracking-wider text-slate-400">
            SAMIYA REMOTE
          </span>
        </div>

        <button
          type="button"
          onClick={() => handleBtn('MUTE')}
          title="Mute / Unmute"
          aria-label="Mute"
          className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all cursor-pointer active:scale-95 ${
            isMuted
              ? 'bg-amber-400 text-slate-950 border-amber-300'
              : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
          }`}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Number Pad 1-9, 0 */}
      <div className="grid grid-cols-3 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
          <button
            key={digit}
            type="button"
            onClick={() => handleNum(digit)}
            className="h-10 rounded-lg bg-[#1A2133] hover:bg-[#232C44] active:scale-95 border border-white/10 font-mono-tabular text-sm font-bold text-slate-100 transition-all cursor-pointer"
          >
            {digit}
          </button>
        ))}
        <button
          type="button"
          onClick={() => handleBtn('HOME')}
          title="Channel 001 (Samiya Welcome)"
          className="h-10 rounded-lg bg-amber-400/15 hover:bg-amber-400/25 active:scale-95 border border-amber-400/35 text-[11px] font-semibold text-amber-300 flex items-center justify-center gap-1 transition-all cursor-pointer"
        >
          <Home className="w-3.5 h-3.5" />
          <span>CH 1</span>
        </button>
        <button
          type="button"
          onClick={() => handleNum('0')}
          className="h-10 rounded-lg bg-[#1A2133] hover:bg-[#232C44] active:scale-95 border border-white/10 font-mono-tabular text-sm font-bold text-slate-100 transition-all cursor-pointer"
        >
          0
        </button>
        <button
          type="button"
          onClick={() => handleBtn('FAV')}
          title="Toggle Favorite Channel"
          className={`h-10 rounded-lg active:scale-95 border text-[11px] font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer ${
            isFavorite
              ? 'bg-amber-400 text-slate-950 border-amber-300'
              : 'bg-[#1A2133] hover:bg-[#232C44] text-slate-200 border-white/10'
          }`}
        >
          <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-slate-950' : ''}`} />
          <span>FAV</span>
        </button>
      </div>

      {/* Circular D-Pad Navigation */}
      <div className="flex items-center justify-center py-1">
        <div className="relative w-44 h-44 rounded-full bg-[#0C101B] border border-white/10 shadow-inner flex items-center justify-center">
          {/* UP */}
          <button
            type="button"
            onClick={() => handleBtn('UP')}
            aria-label="Remote Up"
            className="absolute top-1.5 left-1/2 -translate-x-1/2 w-12 h-11 rounded-t-full flex items-center justify-center text-slate-300 hover:text-amber-300 hover:bg-white/5 active:scale-95 cursor-pointer transition-all"
          >
            <ChevronUp className="w-6 h-6" />
          </button>

          {/* DOWN */}
          <button
            type="button"
            onClick={() => handleBtn('DOWN')}
            aria-label="Remote Down"
            className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-12 h-11 rounded-b-full flex items-center justify-center text-slate-300 hover:text-amber-300 hover:bg-white/5 active:scale-95 cursor-pointer transition-all"
          >
            <ChevronDown className="w-6 h-6" />
          </button>

          {/* LEFT */}
          <button
            type="button"
            onClick={() => handleBtn('LEFT')}
            aria-label="Remote Left"
            className="absolute left-1.5 top-1/2 -translate-y-1/2 w-11 h-12 rounded-l-full flex items-center justify-center text-slate-300 hover:text-amber-300 hover:bg-white/5 active:scale-95 cursor-pointer transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* RIGHT */}
          <button
            type="button"
            onClick={() => handleBtn('RIGHT')}
            aria-label="Remote Right"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-11 h-12 rounded-r-full flex items-center justify-center text-slate-300 hover:text-amber-300 hover:bg-white/5 active:scale-95 cursor-pointer transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* OK Center */}
          <button
            type="button"
            onClick={() => handleBtn('OK')}
            aria-label="OK / Select"
            className="w-16 h-16 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-display font-bold text-sm shadow-lg cursor-pointer transition-all flex items-center justify-center"
          >
            OK
          </button>
        </div>
      </div>

      {/* VOL & CH Rockers */}
      <div className="grid grid-cols-2 gap-3">
        {/* Volume Rocker */}
        <div className="flex flex-col rounded-xl bg-[#1A2133] border border-white/10 overflow-hidden">
          <button
            type="button"
            onClick={() => handleBtn('VOL_UP')}
            className="py-2.5 hover:bg-white/10 active:bg-white/15 text-slate-100 flex items-center justify-center gap-1 text-xs font-bold cursor-pointer transition-colors"
          >
            <Volume2 className="w-3.5 h-3.5 text-sky-300" />
            <span>VOL +</span>
          </button>
          <div className="h-px bg-white/10" />
          <button
            type="button"
            onClick={() => handleBtn('VOL_DOWN')}
            className="py-2.5 hover:bg-white/10 active:bg-white/15 text-slate-300 flex items-center justify-center gap-1 text-xs font-bold cursor-pointer transition-colors"
          >
            <Volume1 className="w-3.5 h-3.5 text-slate-400" />
            <span>VOL -</span>
          </button>
        </div>

        {/* Channel Rocker */}
        <div className="flex flex-col rounded-xl bg-[#1A2133] border border-white/10 overflow-hidden">
          <button
            type="button"
            onClick={() => handleBtn('CH_UP')}
            className="py-2.5 hover:bg-white/10 active:bg-white/15 text-slate-100 flex items-center justify-center gap-1 text-xs font-bold cursor-pointer transition-colors"
          >
            <ChevronUp className="w-4 h-4 text-amber-300" />
            <span>CH +</span>
          </button>
          <div className="h-px bg-white/10" />
          <button
            type="button"
            onClick={() => handleBtn('CH_DOWN')}
            className="py-2.5 hover:bg-white/10 active:bg-white/15 text-slate-300 flex items-center justify-center gap-1 text-xs font-bold cursor-pointer transition-colors"
          >
            <ChevronDown className="w-4 h-4 text-slate-400" />
            <span>CH -</span>
          </button>
        </div>
      </div>

      {/* Smart Function Keys */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => handleBtn('GUIDE')}
          className="h-10 rounded-lg bg-[#1A2133] hover:bg-[#232C44] active:scale-95 border border-white/10 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap"
        >
          <List className="w-3.5 h-3.5 text-amber-300" />
          <span>GUIDE</span>
        </button>

        <button
          type="button"
          onClick={() => handleBtn('COUNTRY')}
          className="h-10 rounded-lg bg-[#1A2133] hover:bg-[#232C44] active:scale-95 border border-white/10 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap"
        >
          <Globe className="w-3.5 h-3.5 text-sky-300" />
          <span>COUNTRY</span>
        </button>

        <button
          type="button"
          onClick={() => handleBtn('PICTURE')}
          className="h-10 rounded-lg bg-[#1A2133] hover:bg-[#232C44] active:scale-95 border border-white/10 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span className="uppercase">{pictureMode === 'hd-clear' ? 'HD+ CLEAR' : pictureMode}</span>
        </button>

        <button
          type="button"
          onClick={() => handleBtn('FULLSCREEN')}
          className="h-10 rounded-lg bg-[#1A2133] hover:bg-[#232C44] active:scale-95 border border-white/10 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap"
        >
          <Maximize2 className="w-3.5 h-3.5 text-slate-300" />
          <span>FULLSCREEN</span>
        </button>
      </div>

      {/* Download / Share Shortcut */}
      <button
        type="button"
        onClick={() => handleBtn('DOWNLOAD')}
        className="w-full h-10 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 text-xs font-semibold text-amber-300 flex items-center justify-center gap-2 cursor-pointer transition-colors"
      >
        <Download className="w-3.5 h-3.5" />
        <span>অ্যাপ ডাউনলোড ও শেয়ার লিংক</span>
      </button>
    </aside>
  );
};
