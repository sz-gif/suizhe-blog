import { createPost } from '../api/posts'
import PostForm from '../components/PostForm'

export default function CreatePost() {
  async function handleCreate(data) {
    await createPost(data)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">
          写新文章
        </h1>
        <p className="text-gray-500">分享赵昌昊的想法、技术和故事 ✨</p>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
        <PostForm onSubmit={handleCreate} />
      </div>
    </div>
  )
}
