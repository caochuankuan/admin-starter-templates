const Admin = require('../models/Admin');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../utils/jwt');
const { success, error } = require('../utils/response');
const { adminLoginValidator, createAdminValidator, updateAdminValidator } = require('../validators/admin.validator');

// 管理员登录
exports.login = async (req, res) => {
  try {
    const { error: validationError, value } = adminLoginValidator(req.body);
    if (validationError) return error(res, validationError.details[0].message, 400);

    const { username, password } = value;
    const admin = await Admin.findByCredentials(username);
    if (!admin) return error(res, '用户名或密码错误', 401);
    if (admin.isLocked()) return error(res, '账户已被临时锁定，请稍后再试', 423);
    if (!admin.isActive) return error(res, '账户已被禁用', 403);

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      await admin.incrementLoginAttempts();
      return error(res, '用户名或密码错误', 401);
    }

    await admin.resetLoginAttempts();
    admin.lastLoginAt = new Date();
    admin.lastLoginIp = req.ip || req.connection.remoteAddress;
    await admin.save();

    const accessToken = generateAccessToken({ id: admin._id, type: 'admin' });
    const refreshToken = generateRefreshToken({ id: admin._id, type: 'admin' });

    const adminResponse = admin.toObject();
    delete adminResponse.password;

    return success(res, { admin: adminResponse, accessToken, refreshToken }, '登录成功');
  } catch (err) {
    console.error('Admin login error:', err);
    return error(res, '登录失败', 500);
  }
};

// 刷新 Token
exports.refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return error(res, '缺少 refreshToken', 400);

    const decoded = verifyRefreshToken(refreshToken);
    if (decoded.type !== 'admin') return error(res, '无效的 token 类型', 401);

    const admin = await Admin.findById(decoded.id);
    if (!admin) return error(res, '管理员不存在', 404);
    if (!admin.isActive) return error(res, '账户已被禁用', 403);

    const accessToken = generateAccessToken({ id: admin._id, type: 'admin' });
    return success(res, { accessToken }, 'Token 刷新成功');
  } catch (err) {
    if (err.message.includes('Invalid or expired')) return error(res, 'Token 已过期，请重新登录', 401);
    return error(res, 'Token 刷新失败', 500);
  }
};

// 管理员登出
exports.logout = async (req, res) => {
  return success(res, null, '退出登录成功');
};

// 创建管理员（仅 super_admin）
exports.createAdmin = async (req, res) => {
  try {
    const { error: validationError, value } = createAdminValidator(req.body);
    if (validationError) return error(res, validationError.details[0].message, 400);

    const { username, password, email, role, permissions } = value;
    const existingAdmin = await Admin.findOne({ username });
    if (existingAdmin) return error(res, '用户名已存在', 409);

    const admin = new Admin({ username, password, email, role, permissions });
    await admin.save();

    const adminResponse = admin.toObject();
    delete adminResponse.password;
    return success(res, adminResponse, '管理员创建成功', 201);
  } catch (err) {
    console.error('Create admin error:', err);
    return error(res, '创建管理员失败', 500);
  }
};

// 获取管理员列表（仅 super_admin）
exports.getAdmins = async (req, res) => {
  try {
    const admins = await Admin.find().select('-password');
    return success(res, admins, '获取管理员列表成功');
  } catch (err) {
    console.error('Get admins error:', err);
    return error(res, '获取管理员列表失败', 500);
  }
};

// 更新管理员（仅 super_admin）
exports.updateAdmin = async (req, res) => {
  try {
    const { error: validationError, value } = updateAdminValidator(req.body);
    if (validationError) return error(res, validationError.details[0].message, 400);

    const admin = await Admin.findById(req.params.id);
    if (!admin) return error(res, '管理员不存在', 404);

    if (value.email !== undefined) admin.email = value.email;
    if (value.role !== undefined) admin.role = value.role;
    if (value.permissions !== undefined) admin.permissions = value.permissions;
    if (value.isActive !== undefined) admin.isActive = value.isActive;

    await admin.save();

    const adminResponse = admin.toObject();
    delete adminResponse.password;
    return success(res, adminResponse, '管理员信息更新成功');
  } catch (err) {
    console.error('Update admin error:', err);
    return error(res, '更新管理员信息失败', 500);
  }
};
