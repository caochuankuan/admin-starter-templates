/**
 * 初始化超级管理员
 * 使用: node src/scripts/initAdmin.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('../config/database');
const config = require('../config/app');

const createSuperAdmin = async () => {
  try {
    await connectDB();

    const existing = await mongoose.connection.db.collection('admins').findOne({ role: 'super_admin' });
    if (existing) {
      console.log('超级管理员已存在:', existing.username);
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash('Admin@123456', config.bcrypt.rounds);
    await mongoose.connection.db.collection('admins').insertOne({
      username: 'admin',
      password: hashedPassword,
      email: 'admin@example.com',
      role: 'super_admin',
      permissions: ['all'],
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log('✅ 超级管理员创建成功');
    console.log('用户名: admin');
    console.log('密码: Admin@123456');
    console.log('⚠️  请在首次登录后修改密码');
    process.exit(0);
  } catch (error) {
    console.error('❌ 创建失败:', error.message);
    process.exit(1);
  }
};

createSuperAdmin();
