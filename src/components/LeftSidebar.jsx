"use client"

import { Link, useLocation } from "react-router-dom"

const LeftSidebar = ({ userGroups }) => {
  const location = useLocation()
  
  // Get the community URL from WordPress data attribute for reliable basename detection
  const communityApp = document.getElementById('creatorlms-community-app')
  const communityUrl = communityApp?.getAttribute('data-community-url') || ''
  const basename = communityUrl ? new URL(communityUrl).pathname.replace(/\/$/, '') : '/community'
  
  // Check if we're on a group page and get the current group slug
  // Handle both /space/group-slug and /community/space/group-slug patterns
  const isGroupPage = location.pathname.includes('/space/')
  const currentGroupSlug = isGroupPage ? location.pathname.split('/').pop() : null

  return (
    <div className="w-80 bg-white h-screen overflow-y-auto border-r border-gray-200">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Groups</h2>
        <div className="space-y-2">
          {userGroups.map((group) => {
            const isActive = currentGroupSlug === group.slug
            return (
              <Link
                key={group.id}
                to={`/space/${group.slug}`}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors ${
                  isActive 
                    ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-900' 
                    : 'hover:bg-gray-100'
                }`}
              >
                <img src={group.thumbnail || "/placeholder.svg"} alt={group.name} className="w-10 h-10 rounded-lg" />
                <div className="flex-1">
                  <h3 className={`font-medium ${isActive ? 'text-blue-900' : 'text-gray-900'}`}>
                    {group.name}
                  </h3>
                  <p className={`text-sm ${isActive ? 'text-blue-700' : 'text-gray-500'}`}>
                    {group.members.toLocaleString()} members
                  </p>
                </div>
                {isActive && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                )}
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default LeftSidebar
