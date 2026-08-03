import { useState, useCallback } from 'react';
import { MfeBus } from '../event-bus.js';

const CHANNELS = [
  { id: '1', name: 'CyberSports Final', icon: '🎮' },
  { id: '2', name: 'Music Beats Live', icon: '🎵' },
  { id: '3', name: 'Tech Conference', icon: '🚀' },
];

export default function ChannelSelector({ activeChannel, onChannelChange }) {
  const handleChannelClick = useCallback(
    (channel) => {
      onChannelChange(channel);
      MfeBus.emit('MFE_CHANNEL_CHANGED', {
        channelId: channel.id,
        channelName: `${channel.icon} ${channel.name}`,
      });
    },
    [onChannelChange]
  );

  return (
    <div className="mt-4 flex gap-2 items-center overflow-x-auto pb-1 text-xs">
      <span className="text-slate-400 whitespace-nowrap">Canal Activo:</span>
      {CHANNELS.map((ch) => (
        <button
          key={ch.id}
          onClick={() => handleChannelClick(ch)}
          className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all ${
            activeChannel.id === ch.id
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }`}
        >
          {ch.icon} {ch.name}
        </button>
      ))}
    </div>
  );
}
