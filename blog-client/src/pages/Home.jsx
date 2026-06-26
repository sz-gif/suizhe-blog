import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getPosts } from '../api/posts'
import PostCard from '../components/PostCard'

export default function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await getPosts()
        if (res.success) {
          setPosts(res.data)
        }
      } catch (err) {
        setError('加载文章失败，请确保后端服务已启动')
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [])

  // Loading skeleton
  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        {/* Hero skeleton */}
        <div className="text-center mb-12">
          <div className="h-10 w-64 bg-gray-200 rounded-xl mx-auto mb-3" />
          <div className="h-5 w-96 bg-gray-100 rounded-xl mx-auto" />
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="h-6 w-3/4 bg-gray-200 rounded-lg mb-3" />
            <div className="h-4 w-full bg-gray-100 rounded-lg mb-2" />
            <div className="h-3 w-24 bg-gray-100 rounded-lg" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-2xl shadow-lg shadow-blue-500/25 mb-5">
          喆
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
          隋喆和赵昌昊的博客
        </h1>
        <p className="text-gray-500 text-lg max-w-md mx-auto leading-relaxed">
          记录技术探索 · 分享生活感悟 · 留下思考足迹
        </p>

        {/* Quick action */}
        <Link
          to="/create"
          className="inline-flex items-center gap-2 mt-6 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-full hover:from-blue-600 hover:to-indigo-700 transition-all shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          开始写作
        </Link>
      </div>

      {/* Error state */}
      {error && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 px-5 py-4 rounded-2xl text-sm flex items-start gap-3 mb-8">
          <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="font-medium mb-1">{error}</p>
            <p className="text-amber-600">请在 blog-server 目录运行 <code className="bg-amber-100 px-1.5 py-0.5 rounded text-amber-800">npm start</code></p>
          </div>
        </div>
      )}

      {/* Posts list */}
      {posts.length === 0 && !error ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-gray-400 text-lg mb-4">还没有文章</p>
          <Link
            to="/create"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            去写第一篇文章 →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
