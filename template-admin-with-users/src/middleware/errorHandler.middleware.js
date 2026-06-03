const { error } = require('../utils/response');

// 全局错误处理中间件
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return error(res, 'Validation failed', 400, errors);
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return error(res, `${field} already exists`, 409);
  }
  if (err.name === 'JsonWebTokenError') return error(res, 'Invalid token', 401);
  if (err.name === 'TokenExpiredError') return error(res, 'Token expired', 401);

  return error(res, err.message || 'Internal Server Error', err.statusCode || 500);
};

module.exports = errorHandler;
