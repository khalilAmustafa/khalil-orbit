export const CRT_PRESETS = ['authentic', 'performance', 'off'];
const STORAGE_KEY = 'khalil_crt_preset';

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function resolveInitialCrtPreset(searchString = '', { defaultPreset = 'authentic', storageKey = STORAGE_KEY } = {}) {
  let preset = defaultPreset;

  try {
    const urlParam = new URLSearchParams(searchString).get('preset');
    if (urlParam && CRT_PRESETS.includes(urlParam.toLowerCase())) {
      return urlParam.toLowerCase();
    }
  } catch {
    // Ignore malformed query strings
  }

  try {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(storageKey);
      if (stored && CRT_PRESETS.includes(stored)) {
        preset = stored;
      }
    }
  } catch {
    // Ignore storage privacy restrictions
  }

  if (prefersReducedMotion() && preset === 'authentic') {
    return 'performance';
  }

  return preset;
}

export function saveCrtPresetPreference(preset, storageKey = STORAGE_KEY) {
  if (!CRT_PRESETS.includes(preset)) return;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(storageKey, preset);
    }
  } catch {
    // Ignore storage privacy restrictions
  }
}
