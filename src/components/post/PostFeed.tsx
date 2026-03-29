import { useState } from 'react'
import { Flame, Clock, TrendingUp, Star } from 'lucide-react'
import PostCard from './PostCard'

const POSTS = [
  {
    id: 1,
    community: 'Nepal',
    communityIcon: '🏔️',
    author: 'u/RamBahadur',
    time: '2h ago',
    title: 'नेपालमा नयाँ प्रविधि — New Nepali tech startups booming in 2081',
    body: 'Several startups from Kathmandu and Pokhara are gaining international traction...',
    upvotes: 4200,
    comments: 312,
    flair: 'Technology',
    flairColor: '#0D6E6E',
  },
  {
    id: 2,
    community: 'Kathmandu',
    communityIcon: '🏙️',
    author: 'u/SitaDevi',
    time: '5h ago',
    title: 'Air quality in Kathmandu hits dangerous levels this monsoon season',
    body: '',
    upvotes: 2800,
    comments: 187,
    flair: 'Environment',
    flairColor: '#2DC653',
  },
  {
    id: 3,
    community: 'NepaliFood',
    communityIcon: '🍜',
    author: 'u/KhanaKhazana',
    time: '9h ago',
    title: 'Best momo spots in Thamel — definitive 2081 guide with prices',
    body: 'After visiting 20+ momo shops across Thamel, here is the final ranking...',
    upvotes: 6100,
    comments: 521,
    flair: 'Food Guide',
    flairColor: '#C0392B',
  },
  {
    id: 4,
    community: 'NepaliTech',
    communityIcon: '💻',
    author: 'u/DevSushant',
    time: '1d ago',
    title: 'NepSamaaj is open source — contributors wanted for this platform',
    body: 'We are looking for React, Node.js, and DevOps engineers...',
    upvotes: 1900,
    comments: 94,
    flair: 'Open Source',
    flairColor: '#E65100',
  },
]

const FILTERS = [
  { label: 'Hot',    icon: Flame      },
  { label: 'New',    icon: Clock      },
  { label: 'Top',    icon: TrendingUp },
  { label: 'Rising', icon: Star       },
]

export default function PostFeed() {
  const [activeFilter, setActiveFilter] = useState('Hot')

  return (
    <div className="flex flex-col gap-4">

      {/* Filter bar */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-3 py-2 flex items-center gap-1">
        {FILTERS.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => setActiveFilter(label)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              activeFilter === label
                ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {/* Posts */}
      {POSTS.map(post => (
        <PostCard key={post.id} post={post} />
      ))}

    </div>
  )
}