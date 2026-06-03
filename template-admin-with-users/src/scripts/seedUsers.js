/**
 * 生成测试用户
 * 使用: node src/scripts/seedUsers.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('../config/database');
const config = require('../config/app');

const seedUsers = async () => {
  try {
    await connectDB();
    const hashedPassword = await bcrypt.hash('123456', config.bcrypt.rounds);

    const users = [];
    for (let i = 1; i <= 20; i++) {
      const statuses = ['active', 'active', 'inactive', 'banned'];
      users.push({
        username: `user${String(i).padStart(4, '0')}`,
        email: `user${i}@test.com`,
        password: hashedPassword,
        nickname: `测试用户${i}`,
        phone: `138${String(i).padStart(8, '0')}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(),
      });
    }

    const result = await mongoose.connection.db.collection('users').insertMany(users);
    console.log(`✅ 成功生成 ${result.insertedCount} 个测试用户`);
    console.log('密码统一为: 123456');
    process.exit(0);
  } catch (error) {
    console.error('❌ 生成失败:', error.message);
    process.exit(1);
  }
};

seedUsers();
