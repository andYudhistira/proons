import { photoUrls } from './imageAssets';
const urls = photoUrls('products/vol-1');
export function productPhotos(product) {
  const prefix=`${product.id}/`;
  const slots=Object.keys(urls).filter(key=>key.startsWith(prefix)&&/^\d+$/.test(key.slice(prefix.length)))
    .sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
  if(!slots.length)slots.push(...['01','02','03'].map(number=>`${prefix}${number}`));
  return slots.map((slot,index)=>({slot,src:urls[slot],alt:`${product.label} — product photo ${index+1}`}));
}

export function productCover(product) {
  const slot = `${product.id}/cover`;
  return urls[slot] ? {slot,src:urls[slot],alt:`${product.label} — collection cover`} : productPhotos(product)[0];
}
