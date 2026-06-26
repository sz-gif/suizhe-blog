# 隋喆的博客

一个前后端分离的个人博客系统，界面精美，功能完整。

![技术栈](https://img.shields.io/badge/前端-React_18-61DAFB?logo=react) ![技术栈](https://img.shields.io/badge/构建-Vite-646CFF?logo=vite) ![技术栈](https://img.shields.io/badge/样式-Tailwind_CSS-06B6D4?logo=tailwindcss) ![技术栈](https://img.shields.io/badge/后端-Express-000000?logo=express) ![技术栈](https://img.shields.io/badge/数据库-SQLite-003B57?logo=sqlite)

## ✨ 特性

- 🎨 **精美 UI** — 渐变背景、圆角卡片、流畅动效，支持响应式布局
- 📝 **Markdown 编辑** — 支持 Markdown 格式撰写文章
- 📱 **响应式设计** — 完美适配桌面端和移动端
- 🗄️ **前后端分离** — React 前端 + Express 后端，通过 API 交互
- 🚀 **快速开发** — Vite 热更新，开发体验极佳

## 📁 项目结构

```
demo/
├── blog-server/                # 后端服务
│   ├── package.json
│   ├── server.js               # Express 入口（端口 3001）
│   └── routes/
│       └── posts.js            # 文章 CRUD API + SQLite 初始化
│
├── blog-client/                # 前端应用
│   ├── package.json
│   ├── vite.config.js          # Vite + Tailwind + API 代理
│   ├── index.html
│   └── src/
│       ├── main.jsx            # React 入口
│       ├── App.jsx             # 路由配置
│       ├── index.css           # Tailwind + 全局样式
│       ├── api/
│       │   └── posts.js        # API 请求封装
│       ├── components/
│       │   ├── Header.jsx      # 顶部导航栏
│       │   ├── Footer.jsx      # 底部栏
│       │   ├── PostCard.jsx    # 文章卡片
│       │   └── PostForm.jsx    # 文章表单（新建/编辑复用）
│       └── pages/
│           ├── Home.jsx        # 首页 - 文章列表
│           ├── PostDetail.jsx  # 文章详情
│           ├── CreatePost.jsx  # 写文章
│           └── EditPost.jsx    # 编辑文章
│
└── README.md
```

## 🔧 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 18 |
| 构建工具 | Vite |
| 样式方案 | Tailwind CSS |
| 路由 | React Router v6 |
| HTTP 客户端 | Axios |
| 后端框架 | Express |
| 数据库 | SQLite (better-sqlite3) |

## 🚀 快速开始

### 环境要求

- Node.js >= 18

### 1. 启动后端

```bash
cd blog-server
npm install
npm start
```

后端运行在 `http://localhost:3001`，首次启动会自动创建数据库并插入 3 篇示例文章。

### 2. 启动前端

```bash
cd blog-client
npm install
npm run dev
```

前端运行在 `http://localhost:5173`，Vite 会自动代理 `/api` 请求到后端。

### 3. 访问博客

浏览器打开 **http://localhost:5173**

## 📡 API 文档

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/posts` | 获取文章列表 |
| GET | `/api/posts/:id` | 获取文章详情 |
| POST | `/api/posts` | 创建文章 |
| PUT | `/api/posts/:id` | 更新文章 |
| DELETE | `/api/posts/:id` | 删除文章 |

### 请求示例

**创建文章**
```bash
curl -X POST http://localhost:3001/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"我的第一篇文章","content":"## Hello\n这是一篇测试文章。","summary":"测试"}'
```

**获取文章列表**
```bash
curl http://localhost:3001/api/posts
```

## 🎨 页面截图

### 首页
- 渐变背景 + Hero 区域
- 文章卡片列表，含标题、摘要、发布日期
- 加载骨架屏（Skeleton）

### 文章详情
- Markdown 内容渲染（标题、代码块、列表、引用等）
- 编辑 / 删除操作按钮
- 删除确认弹窗

### 写文章 / 编辑文章
- 标题、摘要、内容（Markdown）表单
- 表单验证，加载状态
- 统一的 PostForm 组件复用

## 📄 License

MIT
