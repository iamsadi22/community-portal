"use client"

import { useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { GlobeIcon, LockIcon, UsersIcon, UserPlusIcon, MoreVerticalIcon, SettingsIcon, LogOutIcon, TrashIcon } from "./Icons"

const GroupHeader = ({ currentGroup, groupData, onShowInviteModal }) => {
  const [showSettingsMenu, setShowSettingsMenu] = useState(false)
  const settingsRef = useRef(null)
  const group = groupData[currentGroup?.slug]
  if (!group) return null

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target)) {
        setShowSettingsMenu(false)
      }
    }

    if (showSettingsMenu) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showSettingsMenu])

  const handleSettingsClick = () => {
    setShowSettingsMenu(!showSettingsMenu)
  }

  const handleSpaceSettings = () => {
    setShowSettingsMenu(false)
    // TODO: Implement space settings functionality
    console.log("Space settings clicked")
  }

  const handleLeaveSpace = () => {
    setShowSettingsMenu(false)
    // TODO: Implement leave space functionality
    console.log("Leave space clicked")
  }

  const handleDeleteSpace = () => {
    setShowSettingsMenu(false)
    // TODO: Implement delete space functionality
    console.log("Delete space clicked")
  }

  return (
    <div>
      {/* Cover Photo */}
      <img src={group.coverPhoto || "/placeholder.svg"} alt="Group cover" className="w-full h-64 object-cover" />

      {/* Breadcrumb Navigation */}
      <div className="bg-white px-6 py-2 border-b border-gray-100">
        <nav className="flex items-center space-x-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-blue-600 transition-colors">
            Community
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{currentGroup?.name}</span>
        </nav>
      </div>

      {/* Group Info Below Cover */}
      <div className="bg-white px-6 py-4 border-b border-gray-200">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{currentGroup?.name}</h1>
            <div className="flex items-center space-x-4 text-gray-600">
              <div className="flex items-center space-x-1">
                {group.privacy === "Public" ? <GlobeIcon className="w-4 h-4" /> : <LockIcon className="w-4 h-4" />}
                <span className="text-sm">{group.privacy} group</span>
              </div>
              <div className="flex items-center space-x-1">
                <UsersIcon className="w-4 h-4" />
                <span className="text-sm">{currentGroup?.members.toLocaleString()} members</span>
              </div>
            </div>

            {/* Member Avatars Row */}
            <div className="flex -space-x-2 mt-3">
              {group.membersList.slice(0, 10).map((member, index) => (
                <img
                  key={member.id}
                  src={member.avatar || "/placeholder.svg"}
                  alt={member.name}
                  className="w-8 h-8 rounded-full border-2 border-white"
                />
              ))}
              {group.membersList.length > 10 && (
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
                  +{group.membersList.length - 10}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onShowInviteModal}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <UserPlusIcon className="w-4 h-4" />
              <span>Invite</span>
            </button>
            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 flex items-center space-x-2">
              <span>Share</span>
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2">
              <span>Joined</span>
            </button>
            
            {/* Settings Dropdown */}
            <div className="relative" ref={settingsRef}>
              <button
                onClick={handleSettingsClick}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors border border-gray-300"
              >
                <MoreVerticalIcon className="w-5 h-5" />
              </button>
              
              {showSettingsMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  <button
                    onClick={handleSpaceSettings}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                  >
                    <SettingsIcon className="w-4 h-4" />
                    <span>Space Settings</span>
                  </button>
                  <button
                    onClick={handleLeaveSpace}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                  >
                    <LogOutIcon className="w-4 h-4" />
                    <span>Leave Space</span>
                  </button>
                  <div className="border-t border-gray-200 my-1"></div>
                  <button
                    onClick={handleDeleteSpace}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left"
                  >
                    <TrashIcon className="w-4 h-4" />
                    <span>Delete Space</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GroupHeader
