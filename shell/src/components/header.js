export function renderHeader() {
  const header = document.createElement('header');
  header.className =
    'bg-slate-900/90 backdrop-blur border-b border-slate-800 sticky top-0 z-50 px-4 py-3';
  header.innerHTML = `
    <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center space-x-3">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <i class="fa-solid font-bold text-white text-lg fa-play"></i>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h1 class="font-bold text-lg leading-none tracking-tight">MediaCenter Hub</h1>
            <span class="px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full">Shell Host</span>
          </div>
          <p class="text-xs text-slate-400">Microfrontends integrados con Module Federation</p>
        </div>
      </div>
      <div class="flex items-center gap-2 text-xs flex-wrap" id="mfe-status-bar">
        <span class="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-[#61dafb]" id="status-player"></span>
          <span class="text-slate-300 font-medium">React (Player)</span>
        </span>
        <span class="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-[#42b883]" id="status-chat"></span>
          <span class="text-slate-300 font-medium">Vue (Chat)</span>
        </span>
        <span class="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-[#dd0031]" id="status-guide"></span>
          <span class="text-slate-300 font-medium">Angular (Guía)</span>
        </span>
        <span class="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-[#ff3e00]" id="status-metrics"></span>
          <span class="text-slate-300 font-medium">Svelte (Métricas)</span>
        </span>
      </div>
    </div>
  `;
  document.body.prepend(header);
}
