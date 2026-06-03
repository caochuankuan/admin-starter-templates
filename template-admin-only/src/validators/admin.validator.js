const Joi = require('joi');

// 管理员登录验证
const adminLoginValidator = (data) => {
  const schema = Joi.object({
    username: Joi.string().required().messages({ 'any.required': '请输入用户名' }),
    password: Joi.string().required().messages({ 'any.required': '请输入密码' }),
  });
  return schema.validate(data);
};

// 创建管理员验证
const createAdminValidator = (data) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(30).alphanum().required().messages({
      'string.min': '用户名至少3个字符',
      'string.max': '用户名不能超过30个字符',
      'string.alphanum': '用户名只能包含字母和数字',
      'any.required': '请输入用户名',
    }),
    password: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).required().messages({
      'string.min': '密码至少8位',
      'string.pattern.base': '密码必须包含大小写字母和数字',
      'any.required': '请输入密码',
    }),
    email: Joi.string().email().optional().allow(''),
    role: Joi.string().valid('super_admin', 'admin', 'operator').default('admin'),
    permissions: Joi.array().items(Joi.string()).optional().default([]),
  });
  return schema.validate(data);
};

// 更新管理员验证
const updateAdminValidator = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().optional().allow(''),
    role: Joi.string().valid('super_admin', 'admin', 'operator').optional(),
    permissions: Joi.array().items(Joi.string()).optional(),
    isActive: Joi.boolean().optional(),
  });
  return schema.validate(data);
};

module.exports = { adminLoginValidator, createAdminValidator, updateAdminValidator };
