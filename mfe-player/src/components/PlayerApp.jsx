import { useState } from 'react';
import VideoPlayer from './VideoPlayer.jsx';
import ChannelSelector from './ChannelSelector.jsx';

const DEFAULT_CHANNEL = { id: '1', name: 'CyberSports Final', icon: '🎮' };

export default function PlayerApp() {
  const [activeChannel, setActiveChannel] = useState(DEFAULT_CHANNEL);

  return (
    <section className="p-0">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#61dafb]" />
          <h2 className="text-sm font-semibold text-cyan-300 uppercase tracking-wider">
            MFE 1: Player Module
          </h2>
        </div>
        <span className="text-xs bg-cyan-950/80 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded-full flex items-center gap-1">
          <i className="fa-brands fa-react text-[#61dafb]" /> React Component
        </span>
      </div>
      <VideoPlayer channel={activeChannel} />
      <ChannelSelector activeChannel={activeChannel} onChannelChange={setActiveChannel} />
    </section>
  );
}
