import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

import connectDB from './config/db.js';
import User from './models/User.js';
import Store from './models/Store.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

import { users } from './data/users.js';
import { categories } from './data/categories.js';
import { products } from './data/products.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    // 1. Bersihkan database
    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await Store.deleteMany();
    await User.deleteMany();

    console.log('Data Cleared!');

    // 2. Hash password user manual (karena kita insert pake array)
    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const salt = await bcrypt.genSalt(12);
        const passwordHash = await bcrypt.hash(user.passwordHash, salt);
        return { ...user, passwordHash };
      })
    );

    // 3. Masukkan Users
    const createdUsers = await User.insertMany(hashedUsers);
    
    // Identifikasi penjual
    const budiId = createdUsers[1]._id;
    const rahmatId = createdUsers[2]._id;

    // 4. Masukkan Toko
    const createdStores = await Store.insertMany([
      {
        userId: budiId,
        storeType: 'petani',
        name: 'Kebun Pak Budi',
        slug: 'kebun-pak-budi',
        province: 'Jawa Barat',
        city: 'Bandung Barat',
        fullAddress: 'Lembang',
        verificationStatus: 'approved',
      },
      {
        userId: rahmatId,
        storeType: 'distributor_saprodi',
        name: 'Sumber Tani Makmur',
        slug: 'sumber-tani-makmur',
        province: 'Jawa Timur',
        city: 'Malang',
        fullAddress: 'Batu, Malang',
        verificationStatus: 'approved',
      }
    ]);

    // 5. Masukkan Kategori
    const createdCategories = await Category.insertMany(categories);

    // 6. Hubungkan Produk dengan Kategori & Toko
    const sayuranId = createdCategories[0]._id;
    const pupukId = createdCategories[3]._id;

    const sampleProducts = [
      {
        ...products[0],
        storeId: createdStores[0]._id,
        categoryId: sayuranId,
      },
      {
        ...products[1],
        storeId: createdStores[1]._id,
        categoryId: pupukId,
      }
    ];

    // 7. Masukkan Produk
    await Product.insertMany(sampleProducts);

    console.log('Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await Store.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error with data destruction: ${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
