// Official PROONS channels supplied by the client.
export const siteUrl = 'https://www.proons-on.com';
export const instagramHandle = '@proons__';
export const contact = {
  whatsapp: '+6285101159427',
  whatsappUrl: 'https://wa.me/6285101159427',
  email: 'proonsapron@gmail.com',
  emailUrl: 'mailto:proonsapron@gmail.com',
  instagram: instagramHandle,
  instagramUrl: `https://www.instagram.com/${instagramHandle.replace('@','')}/`,
};

export function productOrderUrl(productLabel) {
  const message = `Hi PROONS! I’d love to get the ${productLabel} apron. Is it available?`;
  return `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
