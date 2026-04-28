# 图书馆管理系统 - PC端后台管理

## 技术栈

- Vue 3 + Vite
- Element Plus
- Pinia（状态管理）
- Vue Router（路由）
- Axios（HTTP请求）
- ECharts（图表）
- Day.js（日期处理）

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 3. 构建生产版本

```bash
npm run build
```

## 项目结构

```
src/
├── api/              # API接口
│   ├── admin.js      # 管理员接口
│   ├── book.js       # 图书接口
│   └── user.js       # 用户接口
├── store/            # Pinia状态管理
│   └── admin.js      # 管理员状态
├── router/           # 路由配置
│   └── index.js
├── utils/            # 工具函数
│   └── request.js    # Axios封装
├── views/            # 页面组件
│   ├── Login.vue         # 登录页
│   ├── Dashboard.vue     # 主布局
│   ├── BookManage.vue    # 图书管理
│   ├── UserManage.vue    # 用户管理
│   ├── AdminManage.vue   # 管理员管理
│   └── Statistics.vue    # 数据统计
├── App.vue           # 根组件
└── main.js           # 入口文件
```

## 功能模块

### 1. 登录
- 手机号 + 密码登录
- Token自动保存
- 7天有效期

### 2. 图书管理
- 分页查询图书列表
- 显示：书名、作者、创建时间、更新时间、借阅状态
- 支持下拉刷新
- 超级管理员可导出Excel

### 3. 用户管理
- 查询所有用户
- 显示：用户名、手机号、创建时间
- 编辑用户信息
- 删除用户
- 导出Excel

### 4. 管理员管理（仅超级管理员）
- 分页查询管理员
- 新增管理员
- 编辑管理员
- 删除管理员
- 批量删除

### 5. 数据统计
- 借阅趋势图（折线图）
- 热门图书统计（柱状图）
- 用户增长曲线（折线图）

## 权限控制

- **超级管理员** (user_role = 1)：全部权限
- **普通管理员** (user_role = 2)：只读权限

前端通过 `adminStore.isSuperAdmin` 控制菜单和按钮显示。

## 默认账号

- 手机号：18392462574
- 密码：admin123
- 角色：超级管理员

## API代理配置

开发环境下，Vite已配置代理：
- 前端：http://localhost:3000
- 后端：http://localhost:8080

所有 `/api` 请求会自动转发到后端。

## 注意事项

1. 确保后端服务已启动
2. 首次使用需要执行 `init_admin.sql` 创建管理员表
3. Excel导出功能需要后端实现相应接口
4. 统计数据目前使用模拟数据，需要对接后端API

## 待优化

- [ ] 添加加载状态
- [ ] 完善错误处理
- [ ] 添加搜索功能
- [ ] 优化图表数据展示
- [ ] 添加更多统计维度
