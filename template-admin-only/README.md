# 模板一：管理后台（仅管理员）

纯管理员系统模板，包含管理员登录、管理员 CRUD、角色权限控制。无用户模块。

## 技术栈

- **后端**: Node.js + Express + MongoDB (Mongoose)
- **前端**: Vue 3 + Vite + Element Plus
- **认证**: JWT (Access Token + Refresh Token)

## 项目结构

```
├── src/                    # 后端代码
│   ├── app.js              # 入口文件
│   ├── config/             # 配置（数据库、JWT等）
│   ├── controllers/        # 控制器
│   ├── middleware/         # 中间件（认证、角色、错误处理）
│   ├── models/             # 数据模型
│   ├── routes/             # 路由
│   ├── scripts/            # 脚本（初始化管理员）
│   ├── utils/              # 工具函数
│   └── validators/         # 输入验证
├── fed/                    # 前端代码
│   ├── src/views/          # 页面（Login、Dashboard、Admins）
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

### 4. 启动开发环境

```bash
# 终端1：启动后端
npm run dev

# 终端2：启动前端
cd fed && npm run dev
```

后端运行在 `http://localhost:3000`，前端运行在 `http://localhost:5173`

### 5. 生产部署

```bash
# 一键构建并启动
npm run deploy
```

会先构建前端，然后启动后端服务，前端通过 Express 静态文件托管。

## API 接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| POST | /api/admin/login | 管理员登录 | 公开 |
| POST | /api/admin/refresh | 刷新 Token | 公开 |
| POST | /api/admin/logout | 退出登录 | 需认证 |
| POST | /api/admin/admins | 创建管理员 | super_admin |
| GET | /api/admin/admins | 管理员列表 | super_admin |
| PUT | /api/admin/admins/:id | 更新管理员 | super_admin |

## 管理员角色

- `super_admin`：超级管理员，拥有所有权限
- `admin`：普通管理员
- `operator`：运营人员
