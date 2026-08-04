# MediaCenter Hub — Orquestación de Microfrontends

> Proyecto de prueba (generado con IA) que demuestra cómo orquestar **microfrontends** escritos en 4 frameworks distintos dentro de un único shell, usando **Module Federation** y un **event bus** global.

El objetivo es mostrar una arquitectura real de microfrontends: un *shell host* que integra módulos remotos desarrollados de forma independiente (React, Vue 3, Angular y Svelte), todos comunicándose entre sí y sirviéndose desde un **mismo origen** a través de un proxy gateway.

<img width="1678" height="977" alt="image" src="https://github.com/user-attachments/assets/e6d2641d-7822-4b89-8d6e-40f4ac91a845" />

## Arquitectura

```
                         ┌───────────────────────────────┐
                         │       ORBIT-TUI (Gateway)      │
                         │        http://localhost:2999    │
                         └───────────────┬───────────────┘
                                         │  un único origen
         ┌───────────────┬───────────────┼───────────────┬───────────────┐
         │               │               │               │               │
   ┌─────▼────┐   ┌──────▼───┐   ┌──────▼───┐   ┌───────▼──┐   ┌────────▼────┐
   │  Shell   │   │ mfe-player│   │ mfe-chat │   │ mfe-guide│   │ mfe-metrics │
   │  JS puro │   │  React    │   │  Vue 3   │   │ Angular  │   │  Svelte     │
   │  :3000   │   │  :3001    │   │  :3002    │   │ :4200    │   │  :3004      │
   │ /shell/  │   │/mfe-player│   │/mfe-chat │   │/mfe-guide│   │/mfe-metrics │
   └──────────┘   └───────────┘   └──────────┘   └──────────┘   └─────────────┘
```

El **shell** carga cada microfrontend de forma remota mediante Module Federation (`loadRemote("mfe_*/App")`) y los monta en contenedores propios. Cada MFE expone un `mount(container)` y se ejecuta dentro del DOM del shell.

## Estructura del repositorio

| Carpeta       | Framework         | Puertos | Deploy path   | Tipo                          |
|---------------|-------------------|---------|---------------|-------------------------------|
| `shell/`      | Vanilla JS        | 3000    | `/shell/`     | Host (consumer de remotes)    |
| `mfe-player/` | React             | 3001    | `/mfe-player/`| Remote (Module Federation)    |
| `mfe-chat/`   | Vue 3             | 3002    | `/mfe-chat/`  | Remote (Module Federation)    |
| `mfe-metrics/`| Svelte            | 3004    | `/mfe-metrics/`| Remote (Module Federation)  |
| `mfe-guide/`  | Angular (+ webpack)| 4200   | `/mfe-guide/` | Remote servido estáticamente  |

- Los proyectos Vite usan el plugin [`@module-federation/vite`](https://www.npmjs.com/package/@module-federation/vite).
- El guide usa [`@angular-architects/module-federation`](https://www.npmjs.com/package/@angular-architects/module-federation) (webpack) y se sirve como estático con `serve.py`.

## Requisitos

- Node.js ≥ 18 y npm (por proyecto, cada uno tiene su propio `package.json`).
- Python 3 (para servir el `mfe-guide`).
- Opcional: [ORBIT-TUI](https://github.com/sebastianposada121/orbit-tui) (gateway Go) para orquestar y exponer todo bajo un único origen.

## Puesta en marcha

### Modo recomendado: con el gateway (un único origen)

1. Instala dependencias de cada proyecto:

   ```bash
   cd shell && npm install
   cd ../mfe-player && npm install
   cd ../mfe-chat && npm install
   cd ../mfe-metrics && npm install
   cd ../mfe-guide && npm install
   ```

2. Genera el build estático del guide (lo sirve `serve.py`):

   ```bash
   cd mfe-guide
   npx ng build --output-path=dist/mfe-guide-gw --base-href=/mfe-guide/
   ```

3. Levanta el gateway (desde el repo `orbit-tui`) indicando el directorio base de los proyectos:

   ```bash
   go run main.go ../media-center-hub
   ```

   En la TUI: `s` para arrancar todos los servicios y `o` para abrir el proxy.

4. Abre `http://localhost:2999/shell/`. El shell carga los 4 microfrontends desde el mismo origen (`/mfe-*/remoteEntry.js`) y se muestra `[Shell] 4/4 MFEs loaded` en la consola.

### Modo standalone (desarrollo por MFE)

Cada proyecto arranca solo con su base configurada por entorno:

```bash
cd shell && MF_BASE=/shell/ npm run dev                 # http://localhost:3000/shell/
cd mfe-player && MF_BASE=/mfe-player/ npm run dev       # http://localhost:3001/mfe-player/
cd mfe-chat && MF_BASE=/mfe-chat/ npm run dev           # http://localhost:3002/mfe-chat/
cd mfe-metrics && MF_BASE=/mfe-metrics/ npm run dev     # http://localhost:3004/mfe-metrics/
cd mfe-guide && PORT=4200 python3 serve.py              # http://localhost:4200/mfe-guide/
```

> En este modo cada MFE queda en un origen distinto; el shell espera los remotes bajo el **mismo origen** de la página. Para desarrollo multi-origen usa el override `window.__MF_CONFIG__.origin` (ver sección Base URL dinámica).

## Configuración

Las variables de entorno controlan la base (deploy path) de cada proyecto:

| Variable   | Uso                                          | Ejemplo                  |
|------------|----------------------------------------------|--------------------------|
| `MF_BASE`  | Base URL de Vite (Vite `base`)               | `MF_BASE=/mfe-player/`   |
| `PORT`     | Puerto del servidor estático (`serve.py`)    | `PORT=4200`              |
| `PREFIX`   | Prefijo de deploy del guide (`serve.py`)     | `PREFIX=/mfe-guide`      |

El gateway ORBIT-TUI lee un `config.json` con los comandos y puertos de cada proyecto (variables inline por proyecto), por ejemplo:

```jsonc
{
  "proxy_port": 2999,
  "projects": {
    "shell":      { "port": 3000, "command": "MF_BASE=/shell/ npm run dev" },
    "mfe-player": { "port": 3001, "command": "MF_BASE=/mfe-player/ npm run dev" },
    "mfe-chat":   { "port": 3002, "command": "MF_BASE=/mfe-chat/ npm run dev" },
    "mfe-metrics":{ "port": 3004, "command": "MF_BASE=/mfe-metrics/ npm run dev" },
    "mfe-guide":  { "port": 4200, "command": "PORT=4200 python3 .../serve.py" }
  }
}
```

## Base URL dinámica

Los remotes del shell usan **entries relativas** (`/mfe-player/remoteEntry.js`, etc.) que Module Federation resuelve en tiempo de ejecución contra `window.location.origin`:

```js
// shell/vite.config.js
{ type: 'module', name: 'mfe_player', entry: '/mfe-player/remoteEntry.js' }
```

Esto hace que el origen sea **dinámico**: cambiar el puerto del gateway, desplegar en S3 o en Docker **no requiere reconfigurar nada**, siempre que todos los MFEs se sirvan bajo el mismo origen y en sus paths canónicos (`/shell/`, `/mfe-player/`, …).

Además, `shell/src/mfe-loader.js` re-registra los remotes en el runtime antes de montar, permitiendo un override explícito por host:

```js
window.__MF_CONFIG__ = { origin: 'https://cdn.midominio.com' };
```

### Deploy en S3 o Docker

1. Build de cada proyecto con su `MF_BASE` (deploy path).
2. Sube cada carpeta de build a su ruta (`/shell/`, `/mfe-player/`, …) en el mismo host/CDN.
3. Sin más configuración: el shell resuelve el origen automáticamente.

## Comunicación entre microfrontends (Event Bus)

Los MFEs se comunican entre sí mediante `CustomEvent` globales en `window`, independientes del framework:

| Evento                    | Emisor            | Consumidor      |
|---------------------------|-------------------|-----------------|
| `MFE_PLAYER_STATE`        | mfe-player (React)| shell, metrics  |
| `MFE_CHANNEL_CHANGED`     | mfe-player (React)| shell, chat     |
| `MFE_CHAT_MESSAGE_SENT`   | mfe-chat (Vue)    | shell, metrics  |
| `MFE_REACTION_TRIGGERED`  | mfe-chat (Vue)    | shell, metrics  |
| `MFE_REMINDER_ADDED`      | mfe-guide (Angular)| shell          |

El shell incluye un **inspector del event bus** (abajo en la página) que loguea cada evento en tiempo real y muestra su origen.

## Notas

- Proyecto de **demostración/estudio**: los datos (canales, mensajes, métricas) son simulados.
- El `mfe-guide` se sirve como estático (`serve.py`) a propósito, para ilustrar la integración de un MFE Angular (webpack) con los MFE Vite (ESM).
- Generado con asistencia de IA como material de práctica sobre arquitectura de microfrontends.
