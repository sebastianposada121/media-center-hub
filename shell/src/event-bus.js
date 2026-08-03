export const MfeBus = {
  emit(eventName, detail = {}) {
    window.dispatchEvent(new CustomEvent(eventName, { detail }));
  },

  on(eventName, callback) {
    window.addEventListener(eventName, callback);
    return () => window.removeEventListener(eventName, callback);
  },

  onAny(callback) {
    const handler = (e) => callback(e.type, e.detail);
    const events = [
      'MFE_PLAYER_STATE',
      'MFE_CHANNEL_CHANGED',
      'MFE_CHAT_MESSAGE_SENT',
      'MFE_REACTION_TRIGGERED',
      'MFE_REMINDER_ADDED',
    ];
    events.forEach((evt) => window.addEventListener(evt, handler));
    return () => events.forEach((evt) => window.removeEventListener(evt, handler));
  },
};
