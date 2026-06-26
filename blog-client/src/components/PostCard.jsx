import { Link } from 'react-router-dom'

function formatDate(dateStr) {
  const d = new Date(dateStr)
  const now = new Date()
  const diff = now - d
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) return '今天'
  if (days === 1) return '昨天'
  if (days < 7) return `${days} 天前`

  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function PostCard({ post }) {
  return (
    <Link
      to={`/post/${post.id}`}
      className="block group"
    >
      <article className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-100 transition-all duration-300 hover:-translate-y-0.5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Title */}
            <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2 line-clamp-2">
              {post.title}
            </h2>

            {/* Summary */}
            {post.summary && (
              <p className="text-sm text-gray-500 line-clamp-2 mb-3 leading-relaxed">
                {post.summary}
              </p>
            )}

            {/* Meta */}
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <time dateTime={post.created_at}>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {formatDate(post.created_at)}
                </span>
              </time>
              {post.updated_at !== post.created_at && (
                <span className="text-gray-300">· 已编辑</span>
              )}
            </div>
          </div>

          {/* Arrow */}
          <div className="flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </article>
    </Link>
  )
}
