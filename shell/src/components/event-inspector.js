import { MfeBus } from '../event-bus.js';

export function renderEventInspector() {
  const footer = document.createElement('footer');
  footer.className = 'bg-slate-900 border-t border-slate-800 p-4';
  footer.innerHTML = `
    <div class="max-w-7xl mx-auto">
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center gap-2">
          <i class="fa-solid fa-terminal text-purple-400 text-xs"></i>
          <h3 class="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Shell Global Event Bus Inspector (CustomEvents)
          </h3>
        </div>
        <button id="btn-clear-logs"
          class="text-[11px] text-slate-400 hover:text-slate-200 bg-slate-800 px-2 py-0.5 rounded">
          Limpiar consola
        </button>
      </div>
      <div id="event-logs"
        class="bg-slate-950 font-mono text-[11px] p-3 rounded-xl border border-slate-800 h-28 overflow-y-auto space-y-1.5 text-slate-400">
        <div class="text-purple-400">[SYSTEM] Event Bus inicializado. Escuchando eventos entre Microfrontends...</div>
      </div>
    </div>
  `;
  document.body.appendChild(footer);

  const logsContainer = footer.querySelector('#event-logs');
  const clearBtn = footer.querySelector('#btn-clear-logs');

  clearBtn.addEventListener('click', () => {
    logsContainer.innerHTML =
      '<div class="text-purple-400">[SYSTEM] Consola reiniciada.</div>';
  });

  MfeBus.onAny((eventName, detail) => {
    const time = new Date().toLocaleTimeString();
    const sourceColors = {
      MFE_PLAYER_STATE: 'text-cyan-400',
      MFE_CHANNEL_CHANGED: 'text-cyan-400',
      MFE_CHAT_MESSAGE_SENT: 'text-emerald-400',
      MFE_REACTION_TRIGGERED: 'text-emerald-400',
      MFE_REMINDER_ADDED: 'text-rose-400',
    };
    const sourceNames = {
      MFE_PLAYER_STATE: 'React (Player)',
      MFE_CHANNEL_CHANGED: 'React (Player)',
      MFE_CHAT_MESSAGE_SENT: 'Vue (Chat)',
      MFE_REACTION_TRIGGERED: 'Vue (Chat)',
      MFE_REMINDER_ADDED: 'Angular (Guía)',
    };
    const color = sourceColors[eventName] || 'text-slate-300';
    const source = sourceNames[eventName] || 'Unknown';

    const logItem = document.createElement('div');
    logItem.innerHTML = `
      <span class="text-slate-500">[${time}]</span>
      <span class="font-bold ${color}">${source}</span>
      emitió
      <span class="text-purple-300 font-bold">${eventName}</span>:
      <span class="text-slate-300">${JSON.stringify(detail)}</span>
    `;
    logsContainer.appendChild(logItem);
    logsContainer.scrollTop = logsContainer.scrollHeight;
  });
}
