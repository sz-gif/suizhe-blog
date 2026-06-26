export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-100 bg-white/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex flex-col sm:flex-row items-center justify-between py-6 gap-2">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} 隋喆的博客 — 用 ❤️ 和 React 构建
          </p>
          <p className="text-sm text-gray-400">
            记录技术 · 分享生活 · 保持思考
          </p>
        </div>
      </div>
    </footer>
  )
}
