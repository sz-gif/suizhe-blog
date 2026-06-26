const express = require('express');
const cors = require('cors');
const postsRouter = require('./routes/posts');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/posts', postsRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '隋喆的博客 API 运行中' });
});

app.listen(PORT, () => {
  console.log(`🚀 博客服务已启动: http://localhost:${PORT}`);
  console.log(`📖 API 地址: http://localhost:${PORT}/api`);
});
