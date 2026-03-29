import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Calendar, MessageSquare, TrendingUp, Bookmark, Settings } from 'lucide-react'
import PostCard from '../components/post/PostCard'

const USER = {
  username:   'sushantk',
  displayName:'Sushant Kafle',
  nepaliName: 'सुशान्त काफ्ले',
  bio:        'Full stack developer from Kathmandu 🇳🇵 | Building NepSamaaj | React + Node.js',
  karma:      4821,
  joined:     'Baisakh 2078',
  avatar:     'SK',
  communities:['r/Nepal', 'r/NepaliTech', 'r/Kathmandu'],
}

const USER_POSTS = [
  {
    id: 1,
    community: 'NepaliTech', communityIcon: '💻',
    author: 'u/sushantk', time: '2d ago',
    title: 'NepSamaaj open source — contributors wanted!',
    body: 'Looking for React and Node.js developers...',
    upvotes: 1900, comments: 94,
    flair: 'Open Source', flairColor: '#E65100',
  },
  {
    id: 2,
    community: 'Nepal', communityIcon: '🏔️',
    author: 'u/sushantk', time: '5d ago',
    title: 'नेपालमा प्रविधि उद्यमको भविष्य — Future of tech startups in Nepal',
    body: 'With increasing internet penetration across Nepal...',
    upvotes: 3200, comments: 245,
    flair: 'Technology', flairColor: '#0D6E6E',
  },
]

const TABS = ['Posts', 'Comments', 'Saved']

export default function Profile() {
  const { username } = useParams()
  const [activeTab, setActiveTab] = useState('Posts')
  const isOwner = username === USER.username || !username

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

      {/* Banner */}
      <div className="h-28 bg-gradient-to-r from-red-600 via-red-500 to-orange-500" />

      {/* Profile header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 pb-4">
          <div className="flex items-end gap-4 -mt-8">

            {/* Avatar */}
            <div className="w-20 h-20 rounded-2xl border-4 border-white dark:border-gray-900 bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg shrink-0">
              {USER.avatar}
            </div>

            <div className="flex-1 pb-1">
              <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                {USER.displayName}
              </h1>
              <p className="text-sm text-gray-400">
                u/{USER.username} · {USER.nepaliName}
              </p>
            </div>

            {isOwner && (
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:border-red-400 hover:text-red-500 transition-colors mb-1">
                <Settings size={14} /> Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-4 py-6 flex gap-6">

        {/* Left */}
        <section className="flex-1 min-w-0">

          {/* Tabs */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-3 py-2 flex gap-1 mb-4">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  activeTab === tab
                    ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                    : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {tab === 'Posts'    && <TrendingUp size={13} />}
                {tab === 'Comments' && <MessageSquare size={13} />}
                {tab === 'Saved'    && <Bookmark size={13} />}
                {tab}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {activeTab === 'Posts' && (
            <div className="flex flex-col gap-4">
              {USER_POSTS.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}

          {activeTab === 'Comments' && (
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 text-center text-gray-400 text-sm">
              No comments yet
            </div>
          )}

          {activeTab === 'Saved' && (
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 text-center text-gray-400 text-sm">
              No saved posts
            </div>
          )}
        </section>

        {/* Right sidebar */}
        <aside className="hidden lg:flex flex-col gap-4 w-64 shrink-0">

          {/* Stats */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4">
            <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">
              Profile Stats
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 flex items-center gap-1.5">
                  <TrendingUp size={12} /> Karma
                </span>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-200">
                  {USER.karma.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 flex items-center gap-1.5">
                  <Calendar size={12} /> Joined
                </span>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-200">
                  {USER.joined}
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4">
            <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-2">
              About
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              {USER.bio}
            </p>
          </div>

          {/* Communities */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4">
            <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">
              Communities
            </h3>
            <div className="flex flex-col gap-2">
              {USER.communities.map(c => (
                <a
                  key={c}
                  href="#"
                  className="text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors"
                >
                  {c}
                </a>
              ))}
            </div>
          </div>

        </aside>
      </div>
    </div>
  )
}