# 模板二：管理后台（管理员 + 用户增删改查）

在模板一基础上，增加了用户管理模块（增删改查、分页、搜索、状态管理）。

## 技术栈

- **后端**: Node.js + Express + MongoDB (Mongoose)
- **前端**: Vue 3 + Vite + Element Plus
- **认证**: JWT (Access Token + Refresh Token)

## 项目结构

```
├── src/                    # 后端代码
│   ├── app.js              # 入口文件
│   ├── config/             # 配置（数据库、JWT等）
│   ├── controllers/
│   │   ├── admin.controller.js   # 管理员控制器
│   │   └── user.controller.js    # 用户增删改查
│   ├── middleware/         # 中间件（认证、角色、错误处理）
│   ├── models/
│   │   ├── Admin.js        # 管理员模型
│   │   └── User.js         # 用户模型
│   ├── routes/             # 路由
│   ├── scripts/            # 脚本（初始化管理员、生成测试用户）
│   ├── utils/              # 工具函数
│   └── validators/         # 输入验证
├── fed/                    # 前端代码
│   ├── src/views/          # 页面（Login、Dashboard、Users、Admins）
│   ├── src/layout/         # 布局组件
│   ├── src/router/         # 路由配置
│   └── src/utils/          # 工具函数（axios 封装）
├── .env.example            # 环境变量示例
└── package.json
```

## 快速开始

### 1. 安装依赖

```bash
# 后端依赖
npm install

# 前端依赖
cd fed && npm install
```

### 2. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env，配置 MongoDB 连接地址和 JWT 密钥
```

### 3. 初始化超级管理员

```bash
npm run init-admin
```

执行后会创建默认管理员：
- 用户名：`admin`
- 密码：`Admin@123456`

### 4. 生成测试用户（可选）

```bash
npm run seed-users
```

会生成 20 个测试用户，密码统一为 `123456`

### 5. 启动开发环境

```bash
# 终端1：启动后端
npm run dev

# 终端2：启动前端
cd fed && npm run dev
```

后端运行在 `http://localhost:3000`，前端运行在 `http://localhost:5173`

### 6. 生产部署

```bash
# 一键构建并启动
npm run deploy
```

会先构建前端，然后启动后端服务，前端通过 Express 静态文件托管。

## API 接口

### 管理员相关

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| POST | /api/admin/login | 管理员登录 | 公开 |
| POST | /api/admin/refresh | 刷新 Token | 公开 |
| POST | /api/admin/logout | 退出登录 | 需认证 |
| POST | /api/admin/admins | 创建管理员 | super_admin |
| GET | /api/admin/admins | 管理员列表 | super_admin |
| PUT | /api/admin/admins/:id | 更新管理员 | super_admin |

### 用户管理

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| GET | /api/admin/users | 用户列表（分页、搜索） | 需认证 |
| GET | /api/admin/users/:id | 用户详情 | 需认证 |
| POST | /api/admin/users | 创建用户 | 需认证 |
| PUT | /api/admin/users/:id | 更新用户 | 需认证 |
| DELETE | /api/admin/users/:id | 删除用户 | 需认证 |

### 用户列表查询参数

- `page` - 页码（默认 1）
- `limit` - 每页数量（默认 10）
- `status` - 状态筛选：active / inactive / banned
- `search` - 搜索用户名/邮箱/昵称

## 管理员角色

- `super_admin`：超级管理员，拥有所有权限（包括管理员管理）
- `admin`：普通管理员，可管理用户
- `operator`：运营人员，可管理用户

## 与模板一的区别

| 功能 | 模板一 | 模板二 |
|------|--------|--------|
| 管理员登录/认证 | ✅ | ✅ |
| 管理员 CRUD | ✅ | ✅ |
| 角色权限 | ✅ | ✅ |
| 用户 Model | ❌ | ✅ |
| 用户增删改查 | ❌ | ✅ |
| 用户分页搜索 | ❌ | ✅ |
| 前端用户管理页 | ❌ | ✅ |
