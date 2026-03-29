import { Users } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface Community {
  name: string
  nepali: string
  icon: string
  members: string
  description: string
  color: string
}

export default function CommunityCard({ community }: { community: Community }) {
  const [joined, setJoined] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-md hover:border-red-300 dark:hover:border-red-800 transition-all group">

      {/* Color banner */}
      <div className="h-10 w-full" style={{ backgroundColor: community.color + '33' }} />

      <div className="px-4 pb-4 -mt-4">

        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl border-4 border-white dark:border-gray-900 flex items-center justify-center text-2xl mb-2 shadow-sm"
          style={{ backgroundColor: community.color + '22' }}
        >
          {community.icon}
        </div>

        {/* Name */}
        <h3
          onClick={() => navigate(`/s/${community.name}`)}
          className="font-bold text-gray-800 dark:text-gray-100 group-hover:text-red-500 transition-colors cursor-pointer"
        >
          s/{community.name}
        </h3>
        <p className="text-xs text-gray-400 mb-2">{community.nepali}</p>

        {/* Description */}
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed mb-3">
          {community.description}
        </p>

        {/* Members + Join */}
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Users size={11} /> {community.members}
          </span>
          <button
            onClick={() => setJoined(!joined)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              joined
                ? 'border border-gray-300 dark:border-gray-700 text-gray-500'
                : 'text-white'
            }`}
            style={!joined ? { backgroundColor: community.color } : {}}
          >
            {joined ? 'Joined ✓' : '+ Join'}
          </button>
        </div>
      </div>
    </div>
  )
}