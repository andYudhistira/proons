import { contact } from './siteConfig.js';

export const minimumCustomQuantity = 6; // Existing client FAQ.
export const customSteps = ['Your apron', 'Colors & details', 'Quantity & timing', 'Your details', 'Review'];
// Numbered color swatches follow the original image file order.
export const customColorSwatches = Array.from({ length: 24 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  return { id: `swatch-${number}`, label: `#${index + 1}`, image: `/products/swatch-${number}.png` };
});
export const customOptions = {
  style: ['Full apron', 'Waist apron', 'A different design', 'Help me choose'],
  fabric: ['Fabric Combination', 'Polyester blend', 'Another fabric', 'Help me choose'],
  colors: [...customColorSwatches.map(swatch => swatch.label), 'A custom palette', 'Help me choose'],
  branding: ['Embroidery', 'Screen printing', 'Enamel detail', 'No branding', 'Help me choose'],
};
export const createCustomDraft = () => ({
  style: '', fabric: '', otherFabric: '', colors: [], palette: '', trim: '', branding: [],
  quantity: '', date: '', notes: '', name: '', company: '', phone: '', email: '', city: '',
});

export function toggleCustomChoice(values, value, exclusive = ['Help me choose', 'No branding']) {
  if (values.includes(value)) return values.filter(item => item !== value);
  return exclusive.includes(value) ? [value] : [...values.filter(item => !exclusive.includes(item)), value];
}

export function deliveryDateToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const part = type => parts.find(part => part.type === type).value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function validDeliveryDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function validateCustomStep(step, draft, today = deliveryDateToday()) {
  const errors = {};
  if (step === 0) {
    if (!customOptions.style.includes(draft.style)) errors.style = 'Please choose an apron style.';
    if (!customOptions.fabric.includes(draft.fabric)) errors.fabric = 'Please choose a fabric preference.';
    if (draft.fabric === 'Another fabric' && !draft.otherFabric.trim()) errors.otherFabric = 'Tell us which fabric you have in mind.';
  }
  if (step === 1) {
    if (!draft.colors.length || draft.colors.some(color => !customOptions.colors.includes(color))) errors.colors = 'Please choose at least one color preference.';
    if (draft.colors.includes('A custom palette') && !draft.palette.trim()) errors.palette = 'Describe your preferred colors.';
    if (!draft.branding.length) errors.branding = 'Please choose a branding preference.';
  }
  if (step === 2) {
    if (draft.date && !validDeliveryDate(draft.date)) errors.date = 'Please enter a valid delivery date.';
    else if (draft.date && draft.date < today) errors.date = 'Please choose today or a future delivery date.';
    if (!/^\d+$/.test(draft.quantity) || !Number.isSafeInteger(Number(draft.quantity)) || Number(draft.quantity) < minimumCustomQuantity) {
      errors.quantity = `Please enter a whole number of ${minimumCustomQuantity} or more.`;
    }
  }
  if (step === 3) {
    if (!draft.name.trim()) errors.name = 'Please enter your name.';
    const digits = draft.phone.replace(/\D/g, '');
    if (!/^\+?[\d\s().-]+$/.test(draft.phone.trim()) || digits.length < 8 || digits.length > 15) errors.phone = 'Please enter a valid WhatsApp number, including your country code.';
    if (draft.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = 'Please enter a valid email address or leave this blank.';
    if (!draft.city.trim()) errors.city = 'Please enter your delivery city.';
  }
  return errors;
}

export function customOrderSummary(draft) {
  const fabric = draft.fabric === 'Another fabric' ? `Another fabric: ${draft.otherFabric.trim()}` : draft.fabric;
  const colors = draft.colors.map(color => color === 'A custom palette' ? `Custom palette: ${draft.palette.trim()}` : color).join(', ');
  return [
    { title: 'Your apron', step: 0, rows: [['Style', draft.style], ['Fabric preference', fabric]] },
    { title: 'Colors & details', step: 1, rows: [['Color preferences', colors], ['Strap / trim colors', draft.trim.trim() || 'Help me choose'], ['Branding', draft.branding.join(', ')]] },
    { title: 'Quantity & timing', step: 2, rows: [['Quantity', `${draft.quantity} pcs`], ['Preferred delivery date', draft.date || 'Flexible'], ['Project notes', draft.notes.trim() || 'None']] },
    { title: 'Your details', step: 3, rows: [['Name', draft.name.trim()], ['Business / team', draft.company.trim() || 'Not specified'], ['WhatsApp', draft.phone.trim()], ['Email', draft.email.trim() || 'Not provided'], ['Delivery city', draft.city.trim()]] },
  ];
}

export function customOrderUrl(draft) {
  const sections = customOrderSummary(draft).map(section => `${section.title.toUpperCase()}\n${section.rows.map(([label, value]) => `${label}: ${value}`).join('\n')}`);
  const message = `Hi PROONS! I’d like to discuss a custom-made apron order.\n\n${sections.join('\n\n')}\n\nCould you help confirm the available options, quote, and production timeline? Thank you!`;
  return `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
