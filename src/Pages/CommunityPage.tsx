import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Users, Bell, Share2, ChevronDown,
  Shield, Info, Flame, Clock, TrendingUp,
  Star, Plus, X, Image, Link as LinkIcon
} from 'lucide-react'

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

interface Community {
  id: number
  name: string
  nepali_name: string
  description: string
  members: number
  online: number
  created_at: string
  icon: string
  banner_color: string
  rules: string[]
  moderators: string[]
}

interface CreatePostForm {
  title: string
  body: string
  flair: string
}

const FILTERS = [
  { label: 'Hot',    icon: Flame      },
  { label: 'New',    icon: Clock      },
  { label: 'Top',    icon: TrendingUp },
  { label: 'Rising', icon: Star       },
]

// ── Create Post Modal ─────────────────────────────────────────────────────────
function CreatePostModal({
  communityName,
  onClose,
  onSubmit,
}: {
  communityName: string
  onClose: () => void
  onSubmit: (form: CreatePostForm) => void
}) {
  const [form, setForm]       = useState<CreatePostForm>({ title: '', body: '', flair: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const update = (field: keyof CreatePostForm, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title) return setError('Title is required')
    try {
      setLoading(true)
      onSubmit(form)
      onClose()
    } catch {
      setError('Failed to create post.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-xl px-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
            <h2 className="font-bold text-gray-800 dark:text-gray-100">
              Post to s/{communityName}
            </h2>
            <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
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

            {/* Title */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Title
              </label>
              <input
                type="text"
                value={form.title}
                onChange={e => update('title', e.target.value)}
                placeholder="What's your post about?"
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
                placeholder="Add more details..."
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
                placeholder="e.g. News, Discussion, Help"
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
              />
            </div>

            {/* Media */}
            <div className="flex gap-2">
              <button type="button" className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors">
                <Image size={13} /> Add Image
              </button>
              <button type="button" className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors">
                <LinkIcon size={13} /> Add Link
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !form.title}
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

// ── Post Card ─────────────────────────────────────────────────────────────────
function PostCard({ post }: { post: Post }) {
  const navigate              = useNavigate()
  const [upvoted, setUpvoted] = useState(false)
  const [votes, setVotes]     = useState(post.upvotes)

  const handleUpvote = (e: React.MouseEvent) => {
    e.stopPropagation()
    setUpvoted(!upvoted)
    setVotes(v => upvoted ? v - 1 : v + 1)
    // TODO: await fetch(`/api/posts/${post.id}/upvote`, { method: 'POST' })
  }

  return (
    <div
      onClick={() => navigate(`/post/${post.id}`)}
      className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 hover:border-blue-300 dark:hover:border-blue-800 transition-all group shadow-sm hover:shadow-md cursor-pointer"
    >
      {/* Meta */}
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-[10px] font-bold">
          {post.author[2]?.toUpperCase()}
        </div>
        <span className="font-medium text-gray-600 dark:text-gray-300">{post.author}</span>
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

// ── Sidebar ───────────────────────────────────────────────────────────────────
function CommunitySidebar({
  community,
  joined,
  onJoin,
  onCreatePost,
}: {
  community: Community
  joined: boolean
  onJoin: () => void
  onCreatePost: () => void
}) {
  return (
    <aside className="hidden lg:flex flex-col gap-4 w-72 shrink-0">

      {/* About */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
        <div
          className="px-4 py-4"
          style={{ backgroundColor: community.banner_color + '33' }}
        >
          <p className="font-bold text-sm text-gray-700 dark:text-gray-200 flex items-center gap-2">
            <Info size={14} /> About s/{community.name}
          </p>
        </div>
        <div className="p-4 flex flex-col gap-3">
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            {community.description}
          </p>
          <div className="flex justify-between py-2 border-t border-gray-100 dark:border-gray-800 text-center">
            <div>
              <p className="font-bold text-gray-800 dark:text-gray-100">
                {(community.members / 1000).toFixed(0)}K
              </p>
              <p className="text-[10px] text-gray-400">Members</p>
            </div>
            <div>
              <p className="font-bold text-green-500">{community.online}</p>
              <p className="text-[10px] text-gray-400">Online</p>
            </div>
            <div>
              <p className="font-bold text-gray-800 dark:text-gray-100 text-xs">
                {new Date(community.created_at).toLocaleDateString()}
              </p>
              <p className="text-[10px] text-gray-400">Created</p>
            </div>
          </div>
          <button
            onClick={onJoin}
            className={`w-full py-2.5 rounded-xl font-bold text-sm transition-colors ${
              joined
                ? 'border-2 border-gray-300 dark:border-gray-700 text-gray-500 hover:border-red-400 hover:text-red-500'
                : 'text-white bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {joined ? 'Joined ✓' : '+ Join Samaaj'}
          </button>
          <button
            onClick={onCreatePost}
            className="w-full py-2.5 rounded-xl font-bold text-sm border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-blue-400 hover:text-blue-500 transition-colors"
          >
            Create Post
          </button>
        </div>
      </div>

      {/* Rules */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
          <p className="font-bold text-sm text-gray-700 dark:text-gray-200 flex items-center gap-2">
            <Shield size={14} className="text-blue-500" /> Rules
          </p>
        </div>
        <div className="p-3 flex flex-col gap-1">
          {community.rules.map((rule, i) => (
            <div key={i} className="flex items-start gap-2.5 px-2 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <span className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{rule}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Moderators */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
          <p className="font-bold text-sm text-gray-700 dark:text-gray-200 flex items-center gap-2">
            <Shield size={14} className="text-blue-500" /> Moderators
          </p>
        </div>
        <div className="p-3 flex flex-col gap-1">
          {community.moderators.map(mod => (
            <div key={mod} className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                {mod[2]?.toUpperCase()}
              </div>
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                {mod}
              </span>
            </div>
          ))}
        </div>
      </div>

    </aside>
  )
}

// ── Community Page ────────────────────────────────────────────────────────────
export default function CommunityPage() {
  const { communityName }               = useParams<{ communityName: string }>()
  const navigate                        = useNavigate()
  const [community, setCommunity]       = useState<Community | null>(null)
  const [posts, setPosts]               = useState<Post[]>([])
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState('')
  const [joined, setJoined]             = useState(false)
  const [activeFilter, setActiveFilter] = useState('Hot')
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [showAbout, setShowAbout]       = useState(false)

  // ── Fetch community data from PostgreSQL ────────────────────────────────────
  useEffect(() => {
    const fetchCommunity = async () => {
      try {
        setLoading(true)

        // fetch community info
        const communityRes = await fetch(`/api/communities/${communityName}`)
        if (!communityRes.ok) throw new Error('Community not found')
        const communityData = await communityRes.json()
        setCommunity(communityData)

        // fetch community posts
        const postsRes = await fetch(`/api/communities/${communityName}/posts?filter=${activeFilter.toLowerCase()}`)
        if (!postsRes.ok) throw new Error('Failed to fetch posts')
        const postsData = await postsRes.json()
        setPosts(postsData)

      } catch (err) {
        setError('Failed to load community.')
      } finally {
        setLoading(false)
      }
    }
    fetchCommunity()
  }, [communityName, activeFilter])

  // ── Submit post to PostgreSQL ───────────────────────────────────────────────
  const handleCreatePost = async (form: CreatePostForm) => {
    try {
      const res = await fetch(`/api/communities/${communityName}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, community: communityName }),
      })
      if (!res.ok) throw new Error('Failed to create post')
      const newPost = await res.json()
      setPosts(prev => [newPost, ...prev])
    } catch {
      setError('Failed to create post.')
    }
  }

  // ── Join / Leave community ──────────────────────────────────────────────────
  const handleJoin = async () => {
    try {
      await fetch(`/api/communities/${communityName}/join`, {
        method: joined ? 'DELETE' : 'POST',
      })
      setJoined(!joined)
    } catch {
      setError('Failed to update membership.')
    }
  }

  // ── Loading state ───────────────────────────────────────────────────────────
  if (loading) return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">
      <div className="h-32 bg-gray-200 dark:bg-gray-800 animate-pulse" />
      <div className="max-w-5xl mx-auto px-4 py-6 flex gap-6">
        <div className="flex-1 flex flex-col gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl p-4 animate-pulse">
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-3" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // ── Error / not found ───────────────────────────────────────────────────────
  if (error || !community) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <div className="text-5xl mb-4">🏔️</div>
      <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200 mb-2">
        Community not found
      </h2>
      <p className="text-sm text-gray-400 mb-4">
        s/{communityName} does not exist yet
      </p>
      <button
        onClick={() => navigate('/')}
        className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
      >
        ← Back to Home
      </button>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

      {/* Banner */}
      <div
        className="h-24 sm:h-32 w-full"
        style={{ backgroundColor: community.banner_color }}
      />

      {/* Community header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-end gap-4 -mt-6 pb-4">

            {/* Icon */}
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 border-white dark:border-gray-900 flex items-center justify-center text-3xl shadow-lg shrink-0"
              style={{ backgroundColor: community.banner_color + '33' }}
            >
              {community.icon}
            </div>

            <div className="flex-1 min-w-0 pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                  s/{community.name}
                </h1>
                <span className="text-sm text-gray-400">{community.nepali_name}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                <span className="flex items-center gap-1">
                  <Users size={11} />
                  {(community.members / 1000).toFixed(0)}K members
                </span>
                <span className="flex items-center gap-1 text-green-500">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  {community.online} online
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 pb-1 shrink-0">
              <button
                onClick={handleJoin}
                className={`px-4 py-2 rounded-xl font-bold text-sm transition-colors ${
                  joined
                    ? 'border-2 border-gray-300 dark:border-gray-700 text-gray-600 hover:border-red-400 hover:text-red-500'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {joined ? 'Joined ✓' : '+ Join'}
              </button>
              <button className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-blue-500 hover:border-blue-300 transition-colors">
                <Bell size={16} />
              </button>
              <button className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-blue-500 hover:border-blue-300 transition-colors">
                <Share2 size={16} />
              </button>
              <button className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-blue-500 hover:border-blue-300 transition-colors">
                <ChevronDown size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-5xl mx-auto px-4 py-6 flex gap-6">

        {/* Left — posts */}
        <section className="flex-1 min-w-0 flex flex-col gap-4">

          {/* Create post bar */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-sm font-bold shrink-0">
              U
            </div>
            <button
              onClick={() => setShowCreatePost(true)}
              className="flex-1 text-left bg-gray-100 dark:bg-gray-800 text-sm text-gray-400 rounded-xl px-4 py-2.5 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Create a post in s/{community.name}...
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

          {/* Mobile about toggle */}
          <button
            onClick={() => setShowAbout(!showAbout)}
            className="lg:hidden flex items-center justify-between bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 shadow-sm"
          >
            <span className="flex items-center gap-2">
              <Info size={15} className="text-blue-500" />
              About this community
            </span>
            <ChevronDown size={15} className={`transition-transform ${showAbout ? 'rotate-180' : ''}`} />
          </button>

          {/* Mobile about panel */}
          {showAbout && (
            <div className="lg:hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3">
                {community.description}
              </p>
              <div className="flex justify-between text-center">
                <div>
                  <p className="font-bold text-gray-800 dark:text-gray-100">
                    {(community.members / 1000).toFixed(0)}K
                  </p>
                  <p className="text-xs text-gray-400">Members</p>
                </div>
                <div>
                  <p className="font-bold text-green-500">{community.online}</p>
                  <p className="text-xs text-gray-400">Online</p>
                </div>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 text-sm text-red-500 text-center">
              {error}
            </div>
          )}

          {/* Empty */}
          {!loading && posts.length === 0 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-10 text-center">
              <div className="text-4xl mb-3">📭</div>
              <p className="font-bold text-gray-700 dark:text-gray-200 mb-1">No posts yet</p>
              <p className="text-sm text-gray-400 mb-4">Be the first to post in s/{community.name}</p>
              <button
                onClick={() => setShowCreatePost(true)}
                className="px-5 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors"
              >
                Create First Post
              </button>
            </div>
          )}

          {/* Posts */}
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}

        </section>

        {/* Right sidebar */}
        <CommunitySidebar
          community={community}
          joined={joined}
          onJoin={handleJoin}
          onCreatePost={() => setShowCreatePost(true)}
        />

      </div>

      {/* Create post modal */}
      {showCreatePost && (
        <CreatePostModal
          communityName={community.name}
          onClose={() => setShowCreatePost(false)}
          onSubmit={handleCreatePost}
        />
      )}

    </div>
  )
}
