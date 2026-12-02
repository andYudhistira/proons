import { useEffect, useState } from 'react';
import { createCustomDraft } from './customOrder';
import { restoreCustomDraft, saveCustomDraft } from './customDraftStorage';

export default function useCustomDraft() {
  const [draft, setDraft] = useState(createCustomDraft), [step, setStep] = useState(0), [restored, setRestored] = useState(false);
  useEffect(() => {
    try { const saved = restoreCustomDraft(window.sessionStorage); if (saved) { setDraft(saved.draft); setStep(saved.step); } } catch {}
    setRestored(true);
  }, []);
  useEffect(() => {
    if (!restored) return;
    try { saveCustomDraft(window.sessionStorage, draft, step); } catch {}
  }, [draft, step, restored]);
  return { draft, setDraft, step, setStep };
}
