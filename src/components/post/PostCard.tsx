import { useState } from 'react'
import { MessageSquare, Share2, Bookmark } from 'lucide-react'

interface Post {
  id: number
  community: string
  communityIcon: string
  author: string
  time: string
  title: string
  body?: string
  upvotes: number
  comments: number
  flair: string
  flairColor: string
}

export default function PostCard({ post }: { post: Post }) {
  const [upvoted, setUpvoted] = useState(false)
  const [votes, setVotes] = useState(post.upvotes)

  const handleUpvote = () => {
    setUpvoted(!upvoted)
    setVotes(v => upvoted ? v - 1 : v + 1)
  }

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 hover:border-red-300 dark:hover:border-red-800 transition-all group shadow-sm hover:shadow-md cursor-pointer">

      {/* Top meta */}
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
        <span className="text-base">{post.communityIcon}</span>
        <span className="font-semibold text-gray-600 dark:text-gray-300 hover:text-red-500 cursor-pointer">
          s/{post.community}
        </span>
        <span>·</span>
        <span>{post.author}</span>
        <span>·</span>
        <span>{post.time}</span>
      </div>

      {/* Title */}
      <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100 group-hover:text-red-500 transition-colors leading-snug mb-2">
        {post.title}
      </h2>

      {/* Body */}
      {post.body && (
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed mb-3">
          {post.body}
        </p>
      )}

      {/* Flair */}
      <span
        className="inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full text-white mb-3"
        style={{ backgroundColor: post.flairColor }}
      >
        {post.flair}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <button
          onClick={handleUpvote}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-colors ${
            upvoted
              ? 'bg-red-50 dark:bg-red-900/20 text-red-500'
              : 'bg-gray-100 dark:bg-gray-800 hover:bg-red-50 hover:text-red-500'
          }`}
        >
          ▲ {votes.toLocaleString()}
        </button>

        <button className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <MessageSquare size={12} /> {post.comments}
        </button>

        <button className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors ml-auto">
          <Share2 size={12} /> Share
        </button>

        <button className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <Bookmark size={12} /> Save
        </button>
      </div>
    </div>
  )
}