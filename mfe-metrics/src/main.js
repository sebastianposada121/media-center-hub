import { mount as svelteMount, unmount as svelteUnmount } from 'svelte';
import App from './App.svelte';

let app = null;

export function mount(container, props = {}) {
  app = svelteMount(App, { target: container, props });
}

export function unmount() {
  if (app) {
    svelteUnmount(app);
    app = null;
  }
}
