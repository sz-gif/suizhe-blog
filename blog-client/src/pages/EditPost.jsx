import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPost, updatePost } from '../api/posts'
import PostForm from '../components/PostForm'

export default function EditPost() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    async function fetch() {
      try {
        const res = await getPost(id)
        if (res.success) {
          setPost(res.data)
        } else {
          setNotFound(true)
        }
      } catch (err) {
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  async function handleUpdate(data) {
    await updatePost(id, data)
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded-xl mb-6" />
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="space-y-5">
            <div className="h-12 bg-gray-100 rounded-xl" />
            <div className="h-12 bg-gray-100 rounded-xl" />
            <div className="h-64 bg-gray-100 rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  if (notFound || !post) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-gray-500 text-lg mb-4">文章不存在</p>
        <Link to="/" className="text-blue-600 hover:text-blue-700 font-medium">
          ← 返回首页
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">
          编辑文章
        </h1>
        <p className="text-gray-500">
          正在编辑「{post.title}」
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
        <PostForm initialData={post} onSubmit={handleUpdate} />
      </div>
    </div>
  )
}
