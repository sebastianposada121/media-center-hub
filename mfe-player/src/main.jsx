import React from 'react';
import ReactDOM from 'react-dom/client';
import PlayerApp from './components/PlayerApp.jsx';

let root = null;

export function mount(container, props = {}) {
  root = ReactDOM.createRoot(container);
  root.render(
    <React.StrictMode>
      <PlayerApp {...props} />
    </React.StrictMode>
  );
}

export function unmount() {
  if (root) {
    root.unmount();
    root = null;
  }
}
