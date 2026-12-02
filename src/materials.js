// Color-specific product content from the client draft, pages 18–20.
// Model filenames stay separate from the new product-photo gallery in public/products/vol-1/.
export const collections = [
  {
    id: 'truffle', label: 'Truffle', edition: 'VOL. I', price: 'IDR 450.000',
    description: 'If you’d rather spend hours in a cozy café than chase the crowd, this one’s for you.\n\nYou’re thoughtful, dependable, and the kind of person who makes others feel at ease without even trying.',
    chip: { body: '#a69c86', trim: '#aab158' },
    metadata: {}, files: ['Truffle 1.png', 'Truffle 2.png', 'Truffle 3.png', 'Truffle 4.png'],
  },
  {
    id: 'sage-berry', label: 'Sage Berry', edition: 'VOL. I', price: 'IDR 450.000',
    description: 'If Berry’s ice cream is your favorite, this one’s probably yours.\n\nYou’re the person who stays calm when things get messy. You find comfort in simple things, notice the little details, and believe that confidence never has to be loud.',
    chip: { body: '#b3b9ae', trim: '#a14742' },
    metadata: {}, files: ['Sage Berry 1.png', 'Sage Berry 2.png', 'Sage Berry 3.png', 'Sage Berry 4.png'],
  },
  {
    id: 'pomegranate', label: 'Pomegranate', edition: 'VOL. I', price: 'IDR 450.000',
    description: 'If trying something new sounds more exciting than playing it safe, this one’s yours.\n\nYou’re driven by curiosity, fueled by passion, and never afraid to stand out.',
    chip: { body: '#a14742', trim: '#e9e0cf' },
    metadata: {}, files: ['Pomegranate 1.png', 'Pomegranate 2.png', 'Pomegranate 3.png', 'Pomegranate 4.png'],
  },
];
export const productColorOrder = ['pomegranate', 'sage-berry', 'truffle'];
export const materials = collections.flatMap(collection => collection.files.map((file, i) => ({
  id: `${collection.id}-${i + 1}`, collectionId: collection.id, label: collection.label,
  pose: i + 1, code: collection.id, color: collection.label,
  description: collection.description, metadata: collection.metadata,
  image: `/products/models/${file}`,
})));
export const logo = '/assets/PROONS-LOGO.png';
