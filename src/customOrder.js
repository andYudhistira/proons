import { contact } from './siteConfig.js';

export const minimumCustomQuantity = 6; // Existing client FAQ.
export const maximumCustomColors = 2;
export const customSteps = ['Your apron', 'Colors & details', 'Quantity & timing', 'Your details', 'Review'];
// Keep the numbered choices stable when replacing the source photos.
export const customColorSwatches = [
  '01-Snow-White.png',
  '02-Cream.png',
  '03-Natural.png',
  '04-Stone.png',
  '05-Taupe.png',
  '06-Medium-Brown.png',
  '07-Dark-Brown.png',
  '08-Black.png',
  '09-Dark-Grey.png',
  '10-Sage.png',
  '11-Grey.png',
  '12-Sky-Blue.png',
  '13-Sea-Blue.png',
  '14-Navy-Blue.png',
  '15-Sea-Green.png',
  '16-Pale-Blue.png',
  '17-Bright-Olive.png',
  '18-Lime-Green.png',
  '19-Corn-Silk.png',
  '20-Sweet-Orange.png',
  '21-Bright-Pink.png',
  '22-Chili-Red.png',
  '23-Pure-Red.png',
  '24-Crimson.png',
].map(file => {
  const number = file.slice(0, 2);
  return { id: `swatch-${number}`, label: `#${Number(number)}`, image: `/products/${file}` };
});
export const customFabricPreferences = [
  { label: 'Black stripe', image: '/products/fabric preferences/Black Stripe.png' },
  { label: 'Red stripe', image: '/products/fabric preferences/Red Stripe.png' },
];
export const customOptions = {
  style: ['Full apron', 'Waist apron', 'A different design'],
  colors: customColorSwatches.map(swatch => swatch.label),
  additionalFabrics: customFabricPreferences.map(fabric => fabric.label),
  branding: ['Embroidery', 'Screen printing', 'Enamel pin', 'No branding', 'Help me choose'],
};
export const createCustomDraft = () => ({
  style: '', colors: [], additionalFabrics: [], trim: '', branding: [],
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
  }
  if (step === 1) {
    if (!draft.colors.length || draft.colors.length > maximumCustomColors || draft.colors.some(color => !customOptions.colors.includes(color))) errors.colors = `Please choose 1 or ${maximumCustomColors} color preferences.`;
    if (draft.additionalFabrics.length > 1 || draft.additionalFabrics.some(fabric => !customOptions.additionalFabrics.includes(fabric))) errors.additionalFabrics = 'Please choose no more than one additional fabric.';
    if (!draft.branding.length || draft.branding.some(option => !customOptions.branding.includes(option))) errors.branding = 'Please choose a branding preference.';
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
  return [
    { title: 'Your apron', step: 0, rows: [['Style', draft.style]] },
    { title: 'Colors & details', step: 1, rows: [['Color preferences', draft.colors.join(', ')], ['Additional fabric preferences', draft.additionalFabrics.join(', ') || 'None'], ['Strap / trim colors', draft.trim.trim() || 'Help me choose'], ['Branding', draft.branding.join(', ')]] },
    { title: 'Quantity & timing', step: 2, rows: [['Quantity', `${draft.quantity} pcs`], ['Preferred delivery date', draft.date || 'Flexible'], ['Project notes', draft.notes.trim() || 'None']] },
    { title: 'Your details', step: 3, rows: [['Name', draft.name.trim()], ['Business / team', draft.company.trim() || 'Not specified'], ['WhatsApp', draft.phone.trim()], ['Email', draft.email.trim() || 'Not provided'], ['Delivery city', draft.city.trim()]] },
  ];
}

export function customOrderUrl(draft) {
  const sections = customOrderSummary(draft).map(section => `${section.title.toUpperCase()}\n${section.rows.map(([label, value]) => `${label}: ${value}`).join('\n')}`);
  const message = `Hi PROONS! I’d like to discuss a custom-made apron order.\n\n${sections.join('\n\n')}\n\nCould you help confirm the available options, quote, and production timeline? Thank you!`;
  return `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
