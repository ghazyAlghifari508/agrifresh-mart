import bcrypt from 'bcryptjs';

export const users = [
  {
    name: 'Admin Utama',
    email: 'admin@agrimarket.id',
    phone: '081234567890',
    passwordHash: '123456', // will be hashed in seeder
    role: 'admin',
    isVerified: true,
  },
  {
    name: 'Budi Petani',
    email: 'budi@gmail.com',
    phone: '081234567891',
    passwordHash: '123456',
    role: 'seller',
    isVerified: true,
  },
  {
    name: 'Rahmat Distributor',
    email: 'rahmat@gmail.com',
    phone: '081234567892',
    passwordHash: '123456',
    role: 'seller',
    isVerified: true,
  },
  {
    name: 'Siti Pembeli',
    email: 'siti@gmail.com',
    phone: '081234567893',
    passwordHash: '123456',
    role: 'buyer',
    isVerified: true,
  },
];
