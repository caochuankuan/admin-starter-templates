const { verifyAccessToken, extractTokenFromHeader } = require('../utils/jwt');
const Admin = require('../models/Admin');
const { error } = require('../utils/response');

// 管理员认证中间件
const adminAuthMiddleware = async (req, res, next) => {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);
    if (!token) return error(res, '请提供有效的认证 Token', 401);

    const decoded = verifyAccessToken(token);
    const admin = await Admin.findById(decoded.id);
    if (!admin) return error(res, '管理员不存在', 404);
    if (!admin.isActive) return error(res, '账户已被禁用', 403);

    req.admin = admin;
    next();
  } catch (err) {
    if (err.message.includes('Invalid or expired')) return error(res, 'Token 已过期，请重新登录', 401);
    return error(res, '认证失败', 500);
  }
};

module.exports = adminAuthMiddleware;
