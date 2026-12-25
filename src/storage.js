// OmniBard 2.0 - Хранение настроек, сцен, кампаний и пользовательских аудиофайлов

import { DEFAULT_SCENE, DEFAULT_VOLUMES, normalizeScene } from "./catalog.js";

const STORAGE_KEY_V2 = "omnibard-settings-v2";
const STORAGE_KEY_V1 = "omnibard-settings-v1";
const STORAGE_KEY_LEGACY = "dirizher-draft-v1";

const IDB_NAME = "omnibard-media-v2";
const IDB_STORE = "files";

export function loadAppState() {
  const fallback = {
    scene: { ...DEFAULT_SCENE },
    saved: [],
    volumes: { ...DEFAULT_VOLUMES },
    transition: 1.6,
    batterySaver: false,
    customMeta: {
      music: [],   // [{ id, title, composer, duration }]
      sfx: {}      // { [padId]: { name, custom: true, title?, category? } }
    }
  };
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY_V2) ||
      localStorage.getItem(STORAGE_KEY_V1) ||
      localStorage.getItem(STORAGE_KEY_LEGACY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const saved = Array.isArray(parsed.saved)
      ? parsed.saved.flatMap((item) => {
          if (!item || typeof item.id !== "string" || typeof item.name !== "string") return [];
          return [{
            ...normalizeScene(item),
            id: item.id,
            name: item.name,
            campaign: typeof item.campaign === "string" && item.campaign.trim() ? item.campaign.trim() : "Общие сцены"
          }];
        })
      : [];
    return {
      scene: normalizeScene(parsed.scene),
      saved,
      volumes: { ...DEFAULT_VOLUMES, ...(parsed.volumes || {}) },
      transition: typeof parsed.transition === "number" ? Math.max(0.4, Math.min(4, parsed.transition)) : 1.6,
      batterySaver: parsed.batterySaver === true,
      customMeta: {
        music: Array.isArray(parsed.customMeta?.music) ? parsed.customMeta.music : [],
        sfx: parsed.customMeta?.sfx && typeof parsed.customMeta.sfx === "object" ? parsed.customMeta.sfx : {}
      }
    };
  } catch {
    return fallback;
  }
}

export function saveAppState(state) {
  try {
    const payload = {
      version: 2,
      scene: state.scene,
      saved: state.saved,
      volumes: state.volumes,
      transition: state.transition,
      batterySaver: state.batterySaver,
      customMeta: state.customMeta
    };
    localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }
}

export function exportSettingsJson(state) {
  const payload = {
    app: "OmniBard",
    version: 2,
    exportedAt: new Date().toISOString(),
    volumes: state.volumes,
    transition: state.transition,
    saved: state.saved
  };
  return JSON.stringify(payload, null, 2);
}

export function parseImportedJson(text) {
  const parsed = JSON.parse(text);
  if (!parsed || !Array.isArray(parsed.saved)) {
    throw new Error("Файл не содержит списка сцен OmniBard.");
  }
  const importedScenes = parsed.saved.flatMap((item) => {
    if (!item || typeof item.name !== "string") return [];
    return [{
      ...normalizeScene(item),
      id: typeof item.id === "string" ? item.id : `imp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name: item.name.slice(0, 60),
      campaign: typeof item.campaign === "string" && item.campaign.trim() ? item.campaign.trim() : "Импортированные"
    }];
  });
  return {
    saved: importedScenes,
    volumes: parsed.volumes && typeof parsed.volumes === "object" ? { ...DEFAULT_VOLUMES, ...parsed.volumes } : null,
    transition: typeof parsed.transition === "number" ? Math.max(0.4, Math.min(4, parsed.transition)) : null
  };
}

// IndexedDB для хранения загруженных пользователем MP3/WAV/OGG
function openMediaDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB недоступна"));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveMediaBlob(key, blob) {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, "readwrite");
    tx.objectStore(IDB_STORE).put(blob, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadMediaBlob(key) {
  try {
    const db = await openMediaDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function deleteMediaBlob(key) {
  try {
    const db = await openMediaDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}
