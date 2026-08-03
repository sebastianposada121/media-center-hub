import { renderHeader } from './components/header.js';
import { renderEventInspector } from './components/event-inspector.js';
import { loadAllMfes, initDynamicRemotes } from './mfe-loader.js';
import { MfeBus } from './event-bus.js';
import { showToast } from './components/toast.js';

function renderLayout() {
  const main = document.createElement('main');
  main.className = 'flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6';

  const leftCol = document.createElement('div');
  leftCol.className = 'lg:col-span-2 flex flex-col gap-6';

  const mfePlayer = document.createElement('div');
  mfePlayer.id = 'mfe-player';
  mfePlayer.className =
    'bg-slate-900 border-2 border-cyan-500/30 rounded-2xl p-4 shadow-xl min-h-[300px]';

  const mfeMetrics = document.createElement('div');
  mfeMetrics.id = 'mfe-metrics';
  mfeMetrics.className =
    'bg-slate-900 border-2 border-orange-500/30 rounded-2xl p-4 shadow-xl';

  leftCol.appendChild(mfePlayer);
  leftCol.appendChild(mfeMetrics);

  const rightCol = document.createElement('div');
  rightCol.className = 'flex flex-col gap-6';

  const mfeChat = document.createElement('div');
  mfeChat.id = 'mfe-chat';
  mfeChat.className =
    'bg-slate-900 border-2 border-emerald-500/30 rounded-2xl p-4 shadow-xl flex flex-col min-h-[400px]';

  rightCol.appendChild(mfeChat);

  const bottomCol = document.createElement('div');
  bottomCol.className = 'lg:col-span-3';

  const mfeGuide = document.createElement('div');
  mfeGuide.id = 'mfe-guide';
  mfeGuide.className =
    'bg-slate-900 border-2 border-rose-500/30 rounded-2xl p-4 shadow-xl';

  bottomCol.appendChild(mfeGuide);

  main.appendChild(leftCol);
  main.appendChild(rightCol);
  main.appendChild(bottomCol);

  document.body.appendChild(main);
}

function setupReminderListener() {
  MfeBus.on('MFE_REMINDER_ADDED', (e) => {
    showToast(`Recordatorio configurado: ${e.detail.event}`, 'success');
  });
}

function init() {
  renderHeader();
  renderLayout();
  renderEventInspector();
  setupReminderListener();

  initDynamicRemotes();
  loadAllMfes();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
