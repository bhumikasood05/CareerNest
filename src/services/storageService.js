/**
 * Low-level safe LocalStorage adapter.
 * Keeps serialization and error handling centralized.
 */
const PREFIX = 'careernest_v1_';

export const storageService = {
  get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(PREFIX + key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  remove(key) {
    try {
      window.localStorage.removeItem(PREFIX + key);
      return true;
    } catch {
      return false;
    }
  },
};
