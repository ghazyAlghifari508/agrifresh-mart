export const products = [
  {
    name: 'Bayam Hijau Segar Asli Lembang',
    slug: 'bayam-hijau-segar-asli-lembang',
    description: 'Bayam hijau segar langsung dipanen dari kebun Lembang. Kualitas terjamin tanpa pestisida berbahaya.',
    images: ['https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800'],
    productType: 'hasil_panen',
    unit: 'ikat',
    stock: 100,
    minOrderQty: 10,
    weight: 250,
    pricing: {
      basePrice: 2500,
      wholesaleTiers: [
        { minQty: 50, price: 2000 },
        { minQty: 100, price: 1800 },
      ],
    },
    attributes: {
      variety: 'Cabut',
      origin: 'Lembang, Jawa Barat',
      isOrganic: true,
    },
    tags: ['bayam', 'sayuran', 'segar', 'organik'],
  },
  {
    name: 'Pupuk Urea Non-Subsidi 50Kg',
    slug: 'pupuk-urea-non-subsidi-50kg',
    description: 'Pupuk Urea berkualitas untuk membantu pertumbuhan tanaman padi dan jagung Anda.',
    images: ['https://images.unsplash.com/photo-1627920769851-f2bc329a27c0?auto=format&fit=crop&q=80&w=800'],
    productType: 'saprodi',
    unit: 'karung',
    stock: 50,
    minOrderQty: 1,
    weight: 50000,
    pricing: {
      basePrice: 350000,
      wholesaleTiers: [
        { minQty: 10, price: 340000 },
      ],
    },
    attributes: {
      origin: 'Malang, Jawa Timur',
      isOrganic: false,
    },
    tags: ['pupuk', 'urea', 'saprodi'],
  },
];
