const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const config = require('../config/app');

// 用户模型 - 由管理员管理的用户
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, '用户名必填'],
      unique: true,
      trim: true,
      minlength: [3, '用户名至少3个字符'],
      maxlength: [30, '用户名不能超过30个字符'],
    },
    email: {
      type: String,
      required: [true, '邮箱必填'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, '请输入有效的邮箱'],
    },
    password: {
      type: String,
      required: [true, '密码必填'],
      minlength: [6, '密码至少6位'],
      select: false,
    },
    phone: {
      type: String,
      trim: true,
    },
    nickname: {
      type: String,
      trim: true,
      maxlength: [50, '昵称不能超过50个字符'],
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'banned'],
      default: 'active',
    },
  },
  { timestamps: true }
);

// 密码加密
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  if (this.password.startsWith('$2b$') || this.password.startsWith('$2a$')) return next();
  try {
    const salt = await bcrypt.genSalt(config.bcrypt.rounds);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

module.exports = mongoose.model('User', userSchema);
