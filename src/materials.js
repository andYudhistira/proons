// One editable collection per color. Every pose shares this description/metadata.
export const collections = [
  { id: 'truffle', label: 'Truffle', description: '', metadata: {}, files: ['Truffle 1.png', 'Truffle 2.png', 'Truffle 3.png'] },
  { id: 'sage-berry', label: 'Sage Berry', description: '', metadata: {}, files: ['Sage Berry 1.png', 'Sage Berry 2.png', 'Sage Berry 3.png'] },
  { id: 'pomegranate', label: 'Pomegranate', description: '', metadata: {}, files: ['Pomegranate 1.png', 'Pomegranate 2.png', 'Pomegranate 3.png'] },
];
export const materials = collections.flatMap(collection => collection.files.map((file, i) => ({
  id: `${collection.id}-${i + 1}`, collectionId: collection.id, label: collection.label,
  pose: i + 1, code: collection.id, color: collection.label,
  description: collection.description, metadata: collection.metadata,
  image: `/products/models/${file}`,
})));
export const logo = '/assets/PROONS-LOGO.png';
