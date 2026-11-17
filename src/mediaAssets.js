import { photoUrls } from './imageAssets';
export const mediaPhotoUrls = photoUrls('media');
export function clientPhotos(client) {
  const prefix = `clients/${client.id}/`;
  const slots = Object.keys(mediaPhotoUrls).filter(slot => slot.startsWith(prefix) && /^\d+$/.test(slot.slice(prefix.length)))
    .sort((a,b) => a.localeCompare(b, undefined, {numeric:true}));
  if (!slots.length && mediaPhotoUrls[`${prefix}cover`]) slots.push(`${prefix}cover`);
  if (!slots.length) slots.push(...['01','02','03'].map(n => `${prefix}${n}`));
  return slots.map((slot, index) => ({slot, label:client.name, alt:`${client.name} — portfolio photo ${index+1}`}));
}
export function clientCover(client) {
  return {slot:`clients/${client.id}/cover`, fallbackSlot:clientPhotos(client)[0].slot, label:client.name, alt:`${client.name} wearing PROONS`};
}
export function eventPhotos(event) {
  const prefix = `events/${event.id}/gallery/`;
  return Object.keys(mediaPhotoUrls)
    .filter(slot => slot.startsWith(prefix) && /^\d+$/.test(slot.slice(prefix.length)))
    .sort((a,b) => a.localeCompare(b, undefined, {numeric:true}))
    .map((slot,index) => ({slot, label:event.title, alt:`${event.title} — event photo ${index+1}`}));
}
