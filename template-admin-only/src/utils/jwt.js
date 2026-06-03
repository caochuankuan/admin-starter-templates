const jwt = require('jsonwebtoken');
const config = require('../config/app');

// 生成 Access Token
const generateAccessToken = (payload, expiresIn) => {
  const options = {};
  if (expiresIn !== null) {
    options.expiresIn = expiresIn || config.jwt.expiresIn;
  }
  return jwt.sign(payload, config.jwt.secret, options);
};

// 生成 Refresh Token
const generateRefreshToken = (payload) => {
  return jwt.sign(payload, config.jwt.refreshSecret, { expiresIn: config.jwt.refreshExpiresIn });
};

// 验证 Access Token
const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.secret);
  } catch (error) {
    throw new Error('Invalid or expired access token');
  }
};

// 验证 Refresh Token
const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.refreshSecret);
  } catch (error) {
    throw new Error('Invalid or expired refresh token');
  }
};

// 从 header 提取 token
const extractTokenFromHeader = (authHeader) => {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  return authHeader.split(' ')[1];
};

module.exports = { generateAccessToken, generateRefreshToken, verifyAccessToken, verifyRefreshToken, extractTokenFromHeader };
