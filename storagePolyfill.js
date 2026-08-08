// Reimplements the window.storage API (get/set/delete/list) that the app
// was originally built against inside Claude, backed by the browser's
// localStorage instead. This means the App.jsx code needs no changes to
// run standalone.

function keyFor(key, shared) {
  return `tasting-log:${shared ? "shared" : "personal"}:${key}`;
}

window.storage = {
  async get(key, shared = false) {
    const raw = localStorage.getItem(keyFor(key, shared));
    if (raw === null) return null;
    return { key, value: raw, shared };
  },

  async set(key, value, shared = false) {
    try {
      localStorage.setItem(keyFor(key, shared), value);
      return { key, value, shared };
    } catch (e) {
      return null;
    }
  },

  async delete(key, shared = false) {
    localStorage.removeItem(keyFor(key, shared));
    return { key, deleted: true, shared };
  },

  async list(prefix = "", shared = false) {
    const base = `tasting-log:${shared ? "shared" : "personal"}:`;
    const full = base + prefix;
    const keys = Object.keys(localStorage)
      .filter((k) => k.startsWith(full))
      .map((k) => k.slice(base.length));
    return { keys, prefix, shared };
  },
};
