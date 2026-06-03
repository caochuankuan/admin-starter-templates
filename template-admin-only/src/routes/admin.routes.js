const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const adminAuthMiddleware = require('../middleware/admin.middleware');
const roleMiddleware = require('../middleware/role.middleware');

// 公开路由
router.post('/login', adminController.login);
router.post('/refresh', adminController.refresh);

// 需要认证的路由
router.post('/logout', adminAuthMiddleware, adminController.logout);

// 仅 super_admin 可访问
router.post('/admins', adminAuthMiddleware, roleMiddleware(['super_admin']), adminController.createAdmin);
router.get('/admins', adminAuthMiddleware, roleMiddleware(['super_admin']), adminController.getAdmins);
router.put('/admins/:id', adminAuthMiddleware, roleMiddleware(['super_admin']), adminController.updateAdmin);

module.exports = router;
