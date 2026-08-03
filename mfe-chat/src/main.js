import { createApp } from 'vue';
import App from './App.vue';

let app = null;

export function mount(container, props = {}) {
  app = createApp(App);
  app.mount(container);
}

export function unmount() {
  if (app) {
    app.unmount();
    app = null;
  }
}
