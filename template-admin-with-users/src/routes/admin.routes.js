const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const userController = require('../controllers/user.controller');
const adminAuthMiddleware = require('../middleware/admin.middleware');
const roleMiddleware = require('../middleware/role.middleware');

// 公开路由
router.post('/login', adminController.login);
router.post('/refresh', adminController.refresh);

// 需要认证的路由
router.post('/logout', adminAuthMiddleware, adminController.logout);

// 用户管理（所有管理员可访问）
router.get('/users', adminAuthMiddleware, userController.getUsers);
router.get('/users/:id', adminAuthMiddleware, userController.getUserById);
router.post('/users', adminAuthMiddleware, userController.createUser);
router.put('/users/:id', adminAuthMiddleware, userController.updateUser);
router.delete('/users/:id', adminAuthMiddleware, userController.deleteUser);

// 管理员管理（仅 super_admin）
router.post('/admins', adminAuthMiddleware, roleMiddleware(['super_admin']), adminController.createAdmin);
router.get('/admins', adminAuthMiddleware, roleMiddleware(['super_admin']), adminController.getAdmins);
router.put('/admins/:id', adminAuthMiddleware, roleMiddleware(['super_admin']), adminController.updateAdmin);

module.exports = router;
