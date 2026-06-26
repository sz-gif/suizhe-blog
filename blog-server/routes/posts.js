const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');

const router = express.Router();

// Initialize database
const dbPath = path.join(__dirname, '..', 'blog.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

// Create table
db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    summary TEXT DEFAULT '',
    cover TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Insert seed data if empty
const count = db.prepare('SELECT COUNT(*) AS cnt FROM posts').get();
if (count.cnt === 0) {
  const insert = db.prepare(
    'INSERT INTO posts (title, content, summary) VALUES (?, ?, ?)'
  );

  const seed1 = [
    '欢迎来到隋喆的博客',
    '## 你好，世界！👋\n\n欢迎来到**隋喆的博客**。这是一个记录技术、生活和思考的地方。\n\n### 关于我\n\n我是一名热爱技术的开发者，喜欢探索前沿技术，也享受写代码的乐趣。\n\n### 博客内容\n\n这里会分享：\n\n- 🚀 **技术文章**：前端、后端、DevOps 等\n- 📝 **学习笔记**：读书心得、学习总结\n- 💡 **生活随笔**：日常思考和感悟\n\n### 联系我\n\n期待与你的交流！',
    '隋喆的博客正式上线了！欢迎光临～',
  ];
  insert.run(seed1[0], seed1[1], seed1[2]);

  const seed2 = [
    '如何用 React + Vite 快速搭建前端项目',
    '## 前言\n\nReact 是目前最流行的前端框架之一，而 Vite 则是新一代的前端构建工具，它利用浏览器原生 ES 模块支持，实现了极快的冷启动和热更新。\n\n## 创建项目\n\n```bash\nnpm create vite@latest my-app -- --template react\ncd my-app\nnpm install\nnpm run dev\n```\n\n## 项目结构\n\n创建完成后，你会看到这样的目录结构：\n\n- `src/` - 源代码目录\n- `public/` - 静态资源\n- `index.html` - 入口 HTML\n- `vite.config.js` - Vite 配置\n\n## 配置 Tailwind CSS\n\nTailwind CSS 是一个实用优先的 CSS 框架，可以极大提高样式编写效率。\n\n```bash\nnpm install -D tailwindcss @tailwindcss/vite\n```\n\n然后在 `vite.config.js` 中配置插件即可。\n\n## 总结\n\nReact + Vite + Tailwind CSS 是当前非常流行的技术栈组合，开发体验极佳，推荐给每一个前端开发者。',
    '前端开发入门必读，带你快速上手 React + Vite 开发环境搭建。',
  ];
  insert.run(seed2[0], seed2[1], seed2[2]);

  const seed3 = [
    'JavaScript 异步编程完全指南',
    '## 为什么需要异步编程？\n\nJavaScript 是单线程语言，但很多操作（如网络请求、文件读写）需要等待。异步编程让我们在等待时不阻塞主线程。\n\n## 回调函数 (Callbacks)\n\n最早的异步解决方案：\n\n```javascript\nfetchData(\'/api/data\', (error, data) => {\n  if (error) {\n    console.error(error);\n    return;\n  }\n  console.log(data);\n});\n```\n\n## Promise\n\nPromise 提供了更优雅的异步处理方式：\n\n```javascript\nfetch(\'/api/data\')\n  .then(response => response.json())\n  .then(data => console.log(data))\n  .catch(error => console.error(error));\n```\n\n## Async/Await\n\n现代 JavaScript 中最推荐的异步写法：\n\n```javascript\nasync function getData() {\n  try {\n    const response = await fetch(\'/api/data\');\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.error(error);\n  }\n}\n```\n\n## 总结\n\n从回调到 Promise 再到 async/await，JavaScript 异步编程越来越接近同步代码的写法，可读性和维护性都大幅提升。',
    '从回调到 Promise 再到 async/await，全面掌握 JavaScript 异步编程。',
  ];
  insert.run(seed3[0], seed3[1], seed3[2]);

  console.log('✅ 已插入示例数据');
}

// GET /api/posts - 获取文章列表
router.get('/', (req, res) => {
  try {
    const posts = db
      .prepare(
        'SELECT id, title, summary, cover, created_at, updated_at FROM posts ORDER BY created_at DESC'
      )
      .all();
    res.json({ success: true, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/posts/:id - 获取单篇文章
router.get('/:id', (req, res) => {
  try {
    const post = db
      .prepare('SELECT * FROM posts WHERE id = ?')
      .get(req.params.id);
    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: '文章不存在' });
    }
    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/posts - 创建文章
router.post('/', (req, res) => {
  try {
    const { title, content, summary, cover } = req.body;
    if (!title || !content) {
      return res
        .status(400)
        .json({ success: false, message: '标题和内容不能为空' });
    }
    const result = db
      .prepare(
        'INSERT INTO posts (title, content, summary, cover) VALUES (?, ?, ?, ?)'
      )
      .run(title, content, summary || '', cover || '');
    const post = db
      .prepare('SELECT * FROM posts WHERE id = ?')
      .get(result.lastInsertRowid);
    res.status(201).json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/posts/:id - 更新文章
router.put('/:id', (req, res) => {
  try {
    const { title, content, summary, cover } = req.body;
    const existing = db
      .prepare('SELECT * FROM posts WHERE id = ?')
      .get(req.params.id);
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: '文章不存在' });
    }
    db.prepare(
      'UPDATE posts SET title = ?, content = ?, summary = ?, cover = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    ).run(
      title || existing.title,
      content || existing.content,
      summary !== undefined ? summary : existing.summary,
      cover !== undefined ? cover : existing.cover,
      req.params.id
    );
    const post = db
      .prepare('SELECT * FROM posts WHERE id = ?')
      .get(req.params.id);
    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/posts/:id - 删除文章
router.delete('/:id', (req, res) => {
  try {
    const existing = db
      .prepare('SELECT * FROM posts WHERE id = ?')
      .get(req.params.id);
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: '文章不存在' });
    }
    db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id);
    res.json({ success: true, message: '文章已删除' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
