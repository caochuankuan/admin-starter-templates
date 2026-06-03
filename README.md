# 项目模板

全栈管理后台模板，开箱即用，适合快速建站。

## 模板列表

| 模板 | 目录 | 说明 |
|------|------|------|
| 模板一 | `template-admin-only/` | 纯管理员系统（登录、管理员 CRUD、角色权限） |
| 模板二 | `template-admin-with-users/` | 管理员 + 用户增删改查（分页、搜索、状态管理） |

## 技术栈

- **后端**: Node.js + Express + MongoDB (Mongoose)
- **前端**: Vue 3 + Vite + Element Plus
- **认证**: JWT (Access Token + Refresh Token)
- **数据库**: 支持 MongoDB / Azure Cosmos DB (MongoDB API)

## 如何使用

### 模板一（纯管理员）

```bash
# 1. 复制模板到新项目
cp -r template-admin-only ../my-new-project
cd ../my-new-project

# 2. 安装依赖
npm install
cd fed && npm install && cd ..

# 3. 配置环境变量
cp .env.example .env
vim .env

# 4. 初始化管理员
npm run init-admin

# 5. 启动开发
npm run dev            # 后端
cd fed && npm run dev  # 前端（新终端）

# 6. 生产部署（一键构建+启动）
npm run deploy
```

### 模板二（管理员 + 用户管理）

```bash
# 1. 复制模板到新项目
cp -r template-admin-with-users ../my-new-project
cd ../my-new-project

# 2. 安装依赖
npm install
cd fed && npm install && cd ..

# 3. 配置环境变量
cp .env.example .env
vim .env

# 4. 初始化管理员
npm run init-admin

# 5. 生成测试用户（可选）
npm run seed-users

# 6. 启动开发
npm run dev            # 后端
cd fed && npm run dev  # 前端（新终端）

# 7. 生产部署（一键构建+启动）
npm run deploy
```

## 模板对比

| 功能 | 模板一 | 模板二 |
|------|--------|--------|
| 管理员登录（JWT） | ✅ | ✅ |
| Token 自动刷新 | ✅ | ✅ |
| 管理员增删改 | ✅ | ✅ |
| 角色权限控制 | ✅ | ✅ |
| 用户模型 | ❌ | ✅ |
| 用户增删改查 | ❌ | ✅ |
| 用户分页搜索 | ❌ | ✅ |
| 前端用户管理页 | ❌ | ✅ |
| 测试数据脚本 | ❌ | ✅ |

## 默认账号

初始化后的超级管理员：
- 用户名：`admin`
- 密码：`Admin@123456`

## 注意事项

- 如果使用 Azure Cosmos DB，排序字段需要有索引（模板二已处理）
- `.env` 文件包含数据库连接信息，生产环境请更换密钥
- 前端开发时通过 Vite proxy 代理到后端，生产环境由 Express 静态托管
