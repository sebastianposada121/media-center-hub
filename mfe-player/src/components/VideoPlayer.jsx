import { useState, useCallback, useRef, useEffect } from 'react';
import { MfeBus } from '../event-bus.js';

export default function VideoPlayer({ channel }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(75);
  const progressInterval = useRef(null);

  const togglePlayback = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      MfeBus.emit('MFE_PLAYER_STATE', {
        playing: next,
        timestamp: Date.now(),
      });
      return next;
    });
  }, []);

  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = setInterval(() => {
        setProgress((p) => (p >= 100 ? 0 : p + 0.5));
      }, 1000);
    } else {
      clearInterval(progressInterval.current);
    }
    return () => clearInterval(progressInterval.current);
  }, [isPlaying]);

  return (
    <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-slate-800 flex flex-col justify-between p-4 shadow-inner">
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />
      <div className="absolute inset-0 opacity-40 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 flex items-center justify-center transition-all duration-700">
        <div className="w-48 h-48 rounded-full bg-cyan-500/20 blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 flex justify-between items-start">
        <div className="flex items-center gap-2">
          <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" /> EN VIVO
          </span>
          <span className="text-sm font-semibold text-white drop-shadow">
            {channel.icon} {channel.name}
          </span>
        </div>
        <div className="bg-black/60 backdrop-blur px-2.5 py-1 rounded-md text-xs text-slate-300 border border-white/10">
          HD 1080p60
        </div>
      </div>

      <div className="relative z-10 self-center text-center">
        <button
          onClick={togglePlayback}
          className="w-16 h-16 rounded-full bg-cyan-500/20 border-2 border-cyan-400 text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-all flex items-center justify-center shadow-lg hover:scale-105 active:scale-95"
        >
          <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'} text-2xl ${!isPlaying ? 'ml-1' : ''}`} />
        </button>
      </div>

      <div className="relative z-10 space-y-2">
        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-cyan-400 h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-xs text-slate-300">
          <div className="flex items-center gap-3">
            <button onClick={togglePlayback} className="hover:text-cyan-400 transition-colors">
              <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'}`} />
            </button>
            <button className="hover:text-cyan-400 transition-colors">
              <i className="fa-solid fa-volume-high" />
            </button>
            <span>01:42:10 / 02:30:00</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-cyan-400/80 font-mono">
              Emite: MFE_PLAYER_STATE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
