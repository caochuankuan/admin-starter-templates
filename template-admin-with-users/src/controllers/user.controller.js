const User = require('../models/User');
const { success, error, paginated } = require('../utils/response');
const { createUserValidator, updateUserValidator } = require('../validators/user.validator');

// 获取用户列表（分页、搜索）
exports.getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // 构建查询条件
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.search) {
      filter.$or = [
        { username: { $regex: req.query.search, $options: 'i' } },
        { email: { $regex: req.query.search, $options: 'i' } },
        { nickname: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    const total = await User.countDocuments(filter);
    const users = await User.find(filter).select('-password').skip(skip).limit(limit);

    return paginated(res, users, { page, limit, total }, '获取用户列表成功');
  } catch (err) {
    console.error('Get users error:', err);
    return error(res, '获取用户列表失败', 500);
  }
};

// 获取用户详情
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return error(res, '用户不存在', 404);
    return success(res, user, '获取用户详情成功');
  } catch (err) {
    console.error('Get user error:', err);
    return error(res, '获取用户详情失败', 500);
  }
};

// 创建用户
exports.createUser = async (req, res) => {
  try {
    const { error: validationError, value } = createUserValidator(req.body);
    if (validationError) return error(res, validationError.details[0].message, 400);

    const { username, email } = value;

    // 检查重复
    const existing = await User.findOne({ $or: [{ username }, { email }] });
    if (existing) {
      return error(res, existing.username === username ? '用户名已存在' : '邮箱已存在', 409);
    }

    const user = new User(value);
    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;
    return success(res, userResponse, '用户创建成功', 201);
  } catch (err) {
    console.error('Create user error:', err);
    return error(res, '创建用户失败', 500);
  }
};

// 更新用户
exports.updateUser = async (req, res) => {
  try {
    const { error: validationError, value } = updateUserValidator(req.body);
    if (validationError) return error(res, validationError.details[0].message, 400);

    const user = await User.findById(req.params.id);
    if (!user) return error(res, '用户不存在', 404);

    if (value.email !== undefined) user.email = value.email;
    if (value.phone !== undefined) user.phone = value.phone;
    if (value.nickname !== undefined) user.nickname = value.nickname;
    if (value.status !== undefined) user.status = value.status;

    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;
    return success(res, userResponse, '用户更新成功');
  } catch (err) {
    console.error('Update user error:', err);
    return error(res, '更新用户失败', 500);
  }
};

// 删除用户
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return error(res, '用户不存在', 404);
    return success(res, null, '用户删除成功');
  } catch (err) {
    console.error('Delete user error:', err);
    return error(res, '删除用户失败', 500);
  }
};
