import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Flame, Clock, TrendingUp, Star, Image, Link as LinkIcon, X } from 'lucide-react'

// ── Types ─────────────────────────────────────────────────────────────────────
interface Post {
  id: number
  community: string
  community_icon: string
  author: string
  time: string
  title: string
  body: string
  upvotes: number
  comments: number
  flair: string
  flair_color: string
  image_url?: string
}

interface CreatePostForm {
  title: string
  body: string
  community: string
  flair: string
}

// ── Filters ───────────────────────────────────────────────────────────────────
const FILTERS = [
  { label: 'Hot',     icon: Flame      },
  { label: 'New',     icon: Clock      },
  { label: 'Top',     icon: TrendingUp },
  { label: 'Rising',  icon: Star       },
]

// ── Create Post Modal ─────────────────────────────────────────────────────────
function CreatePostModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void
  onSubmit: (form: CreatePostForm) => void
}) {
  const [form, setForm] = useState<CreatePostForm>({
    title: '', body: '', community: '', flair: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const update = (field: keyof CreatePostForm, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.community) return setError('Title and community are required')
    try {
      setLoading(true)
      onSubmit(form)
      onClose()
    } catch {
      setError('Failed to create post. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-xl px-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
            <h2 className="font-bold text-gray-800 dark:text-gray-100 text-lg">
              Create Post
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">

            {error && (
              <p className="text-xs text-red-500 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-xl">
                {error}
              </p>
            )}

            {/* Community */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Community
              </label>
              <input
                type="text"
                value={form.community}
                onChange={e => update('community', e.target.value)}
                placeholder="e.g. Nepal, NepaliTech, Kathmandu"
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
              />
            </div>

            {/* Title */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Title
              </label>
              <input
                type="text"
                value={form.title}
                onChange={e => update('title', e.target.value)}
                placeholder="What's on your mind?"
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
              />
            </div>

            {/* Body */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Body <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <textarea
                value={form.body}
                onChange={e => update('body', e.target.value)}
                placeholder="Share your thoughts... के सोच्नुहुन्छ?"
                rows={4}
                className="px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none placeholder-gray-400"
              />
            </div>

            {/* Flair */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Flair <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <input
                type="text"
                value={form.flair}
                onChange={e => update('flair', e.target.value)}
                placeholder="e.g. Technology, Sports, News"
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
              />
            </div>

            {/* Media buttons */}
            <div className="flex gap-2">
              <button
                type="button"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors"
              >
                <Image size={13} /> Add Image
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors"
              >
                <LinkIcon size={13} /> Add Link
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !form.title || !form.community}
              className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm rounded-xl transition-colors"
            >
              {loading
                ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <Plus size={15} />}
              {loading ? 'Posting...' : 'Post'}
            </button>

          </form>
        </div>
      </div>
    </>
  )
}

// ── PostCard ──────────────────────────────────────────────────────────────────
function PostCard({ post }: { post: Post }) {
  const navigate              = useNavigate()
  const [upvoted, setUpvoted] = useState(false)
  const [votes, setVotes]     = useState(post.upvotes)

  const handleUpvote = (e: React.MouseEvent) => {
    e.stopPropagation()
    setUpvoted(!upvoted)
    setVotes(v => upvoted ? v - 1 : v + 1)
    // TODO: call API to save upvote
    // await fetch(`/api/posts/${post.id}/upvote`, { method: 'POST' })
  }

  return (
    <div
      onClick={() => navigate(`/post/${post.id}`)}
      className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 hover:border-blue-300 dark:hover:border-blue-800 transition-all group shadow-sm hover:shadow-md cursor-pointer"
    >

      {/* Meta */}
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
        <span>{post.community_icon}</span>
        <span
          onClick={e => { e.stopPropagation(); navigate(`/s/${post.community}`) }}
          className="font-semibold text-gray-600 dark:text-gray-300 hover:text-blue-500 cursor-pointer"
        >
          s/{post.community}
        </span>
        <span>·</span>
        <span>{post.author}</span>
        <span>·</span>
        <span>{post.time}</span>
      </div>

      {/* Title */}
      <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100 group-hover:text-blue-500 transition-colors leading-snug mb-2">
        {post.title}
      </h2>

      {/* Body */}
      {post.body && (
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed mb-3">
          {post.body}
        </p>
      )}

      {/* Image */}
      {post.image_url && (
        <img
          src={post.image_url}
          alt={post.title}
          className="w-full rounded-xl mb-3 object-cover max-h-64"
        />
      )}

      {/* Flair */}
      {post.flair && (
        <span
          className="inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full text-white mb-3"
          style={{ backgroundColor: post.flair_color }}
        >
          {post.flair}
        </span>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 text-xs text-gray-500 border-t border-gray-100 dark:border-gray-800 pt-3">
        <button
          onClick={handleUpvote}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-colors ${
            upvoted
              ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-500'
              : 'bg-gray-100 dark:bg-gray-800 hover:bg-blue-50 hover:text-blue-500'
          }`}
        >
          ▲ {votes.toLocaleString()}
        </button>
        <button
          onClick={e => { e.stopPropagation(); navigate(`/post/${post.id}`) }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 transition-colors"
        >
          💬 {post.comments} comments
        </button>
        <button
          onClick={e => e.stopPropagation()}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 transition-colors ml-auto"
        >
          🔗 Share
        </button>
      </div>
    </div>
  )
}

// ── Home Page ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [posts, setPosts]               = useState<Post[]>([])
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState('')
  const [activeFilter, setActiveFilter] = useState('Hot')
  const [showCreatePost, setShowCreatePost] = useState(false)

  // ── Fetch posts from your PostgreSQL API ────────────────────────────────────
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const res = await fetch(`/api/posts?filter=${activeFilter.toLowerCase()}`)
        if (!res.ok) throw new Error('Failed to fetch posts')
        const data = await res.json()
        setPosts(data)
      } catch (err) {
        setError('Failed to load posts. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [activeFilter]) // refetch when filter changes

  // ── Submit new post to your API ─────────────────────────────────────────────
  const handleCreatePost = async (form: CreatePostForm) => {
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed to create post')
      const newPost = await res.json()
      setPosts(prev => [newPost, ...prev]) // add new post at top
    } catch {
      setError('Failed to create post.')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 py-6 flex gap-6">

        {/* ── Left — Main Feed ── */}
        <section className="flex-1 min-w-0 flex flex-col gap-4">

          {/* Create post bar */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-sm font-bold shrink-0">
              U
              {/* TODO: replace U with first letter of logged in user */}
            </div>
            <button
              onClick={() => setShowCreatePost(true)}
              className="flex-1 text-left bg-gray-100 dark:bg-gray-800 text-sm text-gray-400 rounded-xl px-4 py-2.5 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Create a post... के पोस्ट गर्ने?
            </button>
            <button
              onClick={() => setShowCreatePost(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-colors shrink-0"
            >
              <Plus size={15} /> Post
            </button>
          </div>

          {/* Filter bar */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-3 py-2 flex items-center gap-1 shadow-sm">
            {FILTERS.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setActiveFilter(label)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  activeFilter === label
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon size={14} /> {label}
              </button>
            ))}
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map(i => (
                <div
                  key={i}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 animate-pulse"
                >
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-3" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                </div>
              ))}
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 text-sm text-red-500 text-center">
              {error}
              <button
                onClick={() => setError('')}
                className="ml-2 underline hover:no-underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && posts.length === 0 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-10 text-center">
              <div className="text-4xl mb-3">🏔️</div>
              <p className="font-bold text-gray-700 dark:text-gray-200 mb-1">No posts yet</p>
              <p className="text-sm text-gray-400 mb-4">Be the first to post something!</p>
              <button
                onClick={() => setShowCreatePost(true)}
                className="px-5 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors"
              >
                Create First Post
              </button>
            </div>
          )}

          {/* Posts list */}
          {!loading && posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}

        </section>

        {/* ── Right Sidebar ── */}
        <aside className="hidden lg:flex flex-col gap-4 w-72 shrink-0">

          {/* Welcome card */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-4 py-6">
              <div className="text-3xl mb-1">🏔️</div>
              <p className="text-white font-bold">Home Feed</p>
              <p className="text-blue-200 text-xs mt-0.5">नेपाल समाजमा स्वागत छ</p>
            </div>
            <div className="p-4">
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
                Your personal NepSamaaj feed. Posts from communities you follow will appear here.
              </p>
              <button
                onClick={() => setShowCreatePost(true)}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-colors"
              >
                + Create Post
              </button>
            </div>
          </div>

          {/* Community rules */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm">
            <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">
              📋 Posting Rules
            </h3>
            {[
              'Be respectful to everyone',
              'No spam or self promotion',
              'Post in Nepali or English',
              'Verify before you share',
              'No hate speech',
            ].map((rule, i) => (
              <div key={i} className="flex items-start gap-2 py-1.5 text-xs text-gray-500 dark:text-gray-400">
                <span className="w-4 h-4 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold shrink-0 text-[10px]">
                  {i + 1}
                </span>
                {rule}
              </div>
            ))}
          </div>

        </aside>
      </div>

      {/* Create post modal */}
      {showCreatePost && (
        <CreatePostModal
          onClose={() => setShowCreatePost(false)}
          onSubmit={handleCreatePost}
        />
      )}
    </div>
  )
}