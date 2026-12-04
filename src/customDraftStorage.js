import { createCustomDraft, customOptions, maximumCustomColors, validateCustomStep } from './customOrder.js';

export const customDraftKey = 'proons.custom-draft.v1';
export const draftLifetime = 24 * 60 * 60 * 1000;

export function restoreCustomDraft(storage, now = Date.now()) {
  try {
    const saved = JSON.parse(storage.getItem(customDraftKey));
    if (!saved || saved.version !== 1 || !Number.isFinite(saved.savedAt) || saved.savedAt > now + 60000 || now - saved.savedAt >= draftLifetime || !saved.draft || typeof saved.draft !== 'object') {
      storage.removeItem(customDraftKey); return null;
    }
    const draft = createCustomDraft();
    for (const key of Object.keys(draft)) {
      if (Array.isArray(draft[key])) {
        const values = Array.isArray(saved.draft[key]) ? saved.draft[key].map(value => key === 'branding' && value === 'Enamel detail' ? 'Enamel pin' : value) : [];
        draft[key] = [...new Set(values.filter(value => typeof value === 'string' && customOptions[key].includes(value)))];
        if (key === 'colors') draft[key] = draft[key].slice(0, maximumCustomColors);
        if (key === 'additionalFabrics') draft[key] = draft[key].slice(0, 1);
      } else if (typeof saved.draft[key] === 'string') draft[key] = saved.draft[key].slice(0, 800);
    }
    let step = Number.isInteger(saved.step) ? Math.max(0, Math.min(4, saved.step)) : 0;
    for (let index = 0; index < step; index++) if (Object.keys(validateCustomStep(index, draft)).length) { step = index; break; }
    return { draft, step };
  } catch { return null; }
}

export function saveCustomDraft(storage, draft, step, now = Date.now()) {
  try { storage.setItem(customDraftKey, JSON.stringify({ version: 1, savedAt: now, draft, step })); return true; } catch { return false; }
}
