const MFE_REGISTRY = {
  player: {
    containerId: 'mfe-player',
    fallbackColor: 'border-cyan-500/30',
    fallbackLabel: 'React Player',
    fallbackFramework: 'React',
  },
  chat: {
    containerId: 'mfe-chat',
    fallbackColor: 'border-emerald-500/30',
    fallbackLabel: 'Vue Chat',
    fallbackFramework: 'Vue 3',
  },
  guide: {
    containerId: 'mfe-guide',
    fallbackColor: 'border-rose-500/30',
    fallbackLabel: 'Angular Guide',
    fallbackFramework: 'Angular',
  },
  metrics: {
    containerId: 'mfe-metrics',
    fallbackColor: 'border-orange-500/30',
    fallbackLabel: 'Svelte Metrics',
    fallbackFramework: 'Svelte',
  },
};

const loadedMfes = new Map();

function getFederationRuntime() {
  const instances = globalThis.__FEDERATION__?.__INSTANCES__ || [];
  return (
    instances.find((i) => i.options.name === 'mediacenter_shell') ||
    instances[0] ||
    null
  );
}

const DYNAMIC_REMOTES = [
  { name: 'mfe_player', deployPath: 'mfe-player' },
  { name: 'mfe_chat', deployPath: 'mfe-chat' },
  { name: 'mfe_guide', deployPath: 'mfe-guide' },
  { name: 'mfe_metrics', deployPath: 'mfe-metrics' },
];

export function initDynamicRemotes() {
  const runtime = getFederationRuntime();
  if (!runtime || typeof runtime.registerRemotes !== 'function') {
    return false;
  }

  const origin = window.__MF_CONFIG__?.origin || window.location.origin;

  runtime.registerRemotes(
    DYNAMIC_REMOTES.map(({ name, deployPath }) => ({
      name,
      type: 'module',
      entry: `${origin}/${deployPath}/remoteEntry.js`,
    })),
    { force: true }
  );

  return true;
}

function resolveRemoteName(runtime, alias) {
  const remotes = runtime?.options?.remotes;
  if (Array.isArray(remotes)) {
    const match = remotes.find(
      (r) =>
        r.name === alias ||
        r.name?.endsWith(`__${alias}`) ||
        r.name?.includes(alias)
    );
    return match?.name || alias;
  }
  const key = Object.keys(remotes || {}).find(
    (k) => k === alias || k.endsWith(`__${alias}`) || k.includes(alias)
  );
  return key || alias;
}

function renderFallback(config, error = '') {
  const container = document.getElementById(config.containerId);
  if (!container) return;
  container.innerHTML = `
    <div class="flex flex-col items-center justify-center py-10 border-2 border-dashed ${config.fallbackColor} rounded-2xl bg-slate-900/50">
      <div class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center mb-3">
        <i class="fa-solid fa-plug text-slate-500"></i>
      </div>
      <p class="text-sm font-semibold text-slate-400">${config.fallbackLabel}</p>
      <p class="text-xs text-slate-500 mt-1">No disponible — ejecuta en puerto correspondiente</p>
      ${error ? `<p class="text-[10px] text-red-400/70 mt-1 font-mono px-4 text-center break-all">${error}</p>` : ''}
    </div>
  `;
}

export async function loadMfe(name, props = {}, attempts = 3) {
  const config = MFE_REGISTRY[name];
  if (!config) {
    console.error(`[Shell] Unknown MFE: ${name}`);
    return null;
  }

  const container = document.getElementById(config.containerId);
  if (!container) {
    console.error(`[Shell] Container #${config.containerId} not found`);
    return null;
  }

  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const runtime = getFederationRuntime();
      if (!runtime) {
        throw new Error(`Federation runtime no inicializado`);
      }

      const remoteName = resolveRemoteName(runtime, `mfe_${name}`);
      const module = await runtime.loadRemote(`${remoteName}/App`);
      if (!module || typeof module.mount !== 'function') {
        throw new Error(`El remote "${name}" no exporta mount()`);
      }

      await module.mount(container, props);

      loadedMfes.set(name, module);

      const statusDot = document.getElementById(`status-${name}`);
      if (statusDot) {
        statusDot.classList.add('animate-pulse');
      }

      console.log(`[Shell] MFE "${name}" loaded successfully`);
      return module;
    } catch (err) {
      lastError = err;
      if (attempt < attempts) {
        console.warn(`[Shell] Intento ${attempt}/${attempts} falló para "${name}":`, err.message);
        await new Promise((resolve) => setTimeout(resolve, 700 * attempt));
      }
    }
  }
  console.warn(`[Shell] Failed to load MFE "${name}":`, lastError.message);
  renderFallback(config, lastError.message);
  const statusDot = document.getElementById(`status-${name}`);
  if (statusDot) {
    statusDot.classList.remove('animate-pulse');
    statusDot.classList.add('opacity-30');
  }
  return null;
}

export async function loadAllMfes() {
  const names = Object.keys(MFE_REGISTRY);
  const results = await Promise.allSettled(
    names.map((name) => loadMfe(name))
  );
  const loaded = results.filter((r) => r.status === 'fulfilled' && r.value).length;
  console.log(`[Shell] ${loaded}/${names.length} MFEs loaded`);
  return results;
}

export function getLoadedMfes() {
  return loadedMfes;
}
