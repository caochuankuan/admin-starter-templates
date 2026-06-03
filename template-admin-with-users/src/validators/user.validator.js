const Joi = require('joi');

// 创建用户验证
const createUserValidator = (data) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(30).alphanum().required().messages({
      'string.min': '用户名至少3个字符',
      'string.max': '用户名不能超过30个字符',
      'any.required': '请输入用户名',
    }),
    email: Joi.string().email().required().messages({
      'string.email': '请输入有效的邮箱',
      'any.required': '请输入邮箱',
    }),
    password: Joi.string().min(6).required().messages({
      'string.min': '密码至少6位',
      'any.required': '请输入密码',
    }),
    phone: Joi.string().optional().allow(''),
    nickname: Joi.string().max(50).optional().allow(''),
    status: Joi.string().valid('active', 'inactive', 'banned').default('active'),
  });
  return schema.validate(data);
};

// 更新用户验证
const updateUserValidator = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().optional(),
    phone: Joi.string().optional().allow(''),
    nickname: Joi.string().max(50).optional().allow(''),
    status: Joi.string().valid('active', 'inactive', 'banned').optional(),
  });
  return schema.validate(data);
};

module.exports = { createUserValidator, updateUserValidator };
