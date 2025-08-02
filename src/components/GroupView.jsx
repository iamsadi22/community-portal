"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"

// Components
import TopNavigation from "./TopNavigation"
import GroupLeftSidebar from "./GroupLeftSidebar"
import RightSidebar from "./RightSidebar"
import PostCard from "./PostCard"
import PostComposer from "./PostComposer"
import ReactionsModal from "./ReactionsModal"
import ImagePreviewModal from "./ImagePreviewModal"
import InviteModal from "./InviteModal"
import GroupHeader from "./GroupHeader"
import TabNavigation from "./TabNavigation"

// Data
import { reactionTypes, userGroups, postsByGroup, friends, groupData, mockReactions } from "../data/mockData"

const GroupView = () => {
  const { groupSlug } = useParams()
  const navigate = useNavigate()
  const [currentGroup, setCurrentGroup] = useState(null)
  const [activeTab, setActiveTab] = useState("feed")
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [selectedFriends, setSelectedFriends] = useState([])
  const [postText, setPostText] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [postReactions, setPostReactions] = useState({})
  const [showComments, setShowComments] = useState({})
  const [showReplies, setShowReplies] = useState({})
  const [commentTexts, setCommentTexts] = useState({})
  const [imagePreview, setImagePreview] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showReactionPicker, setShowReactionPicker] = useState(null)
  const [showReactionsModal, setShowReactionsModal] = useState(null)
  const [reactionsModalTab, setReactionsModalTab] = useState("all")

  // Get group-specific posts
  const groupPosts = postsByGroup[groupSlug] || []

  // Find the current group based on the slug
  useEffect(() => {
    const group = userGroups.find(g => g.slug === groupSlug)
    if (group) {
      setCurrentGroup(group)
    } else {
      // Redirect to community if group not found
      navigate("/community")
    }
  }, [groupSlug, navigate])

  // Event handlers
  const handleGroupClick = (group) => {
    navigate(`/space/${group.slug}`)
    setSidebarOpen(false)
  }

  const handleInviteFriend = (friendId) => {
    setSelectedFriends((prev) => (prev.includes(friendId) ? prev.filter((id) => id !== friendId) : [...prev, friendId]))
  }

  const toggleComments = (postId) => {
    setShowComments((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }))
  }

  const toggleReplies = (commentId) => {
    setShowReplies((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }))
  }

  const handleReaction = (postId, reactionType) => {
    setPostReactions((prev) => ({
      ...prev,
      [postId]: reactionType,
    }))
    setShowReactionPicker(null)
  }

  const openImagePreview = (images, index = 0) => {
    setImagePreview(images)
    setCurrentImageIndex(index)
  }

  const closeImagePreview = () => {
    setImagePreview(null)
    setCurrentImageIndex(0)
  }

  const nextImage = () => {
    if (imagePreview && currentImageIndex < imagePreview.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1)
    }
  }

  const prevImage = () => {
    if (imagePreview && currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1)
    }
  }

  const handleCommentTextChange = (postId, value) => {
    setCommentTexts((prev) => ({ ...prev, [postId]: value }))
  }

  const handleSendInvitations = () => {
    setShowInviteModal(false)
    setSelectedFriends([])
  }

  // Show loading if group is not loaded yet
  if (!currentGroup) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading group...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavigation onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Left Sidebar */}
        <div
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out`}
        >
          <GroupLeftSidebar userGroups={userGroups} currentGroup={currentGroup} />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-screen">
          <div className="flex">
            <div className="flex-1">
              <GroupHeader
                currentGroup={currentGroup}
                groupData={groupData}
                onShowInviteModal={() => setShowInviteModal(true)}
              />

              <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

              {/* Group Content */}
              <div className="max-w-2xl mx-auto p-4">
                {activeTab === "feed" && (
                  <>
                    <PostComposer postText={postText} onPostTextChange={setPostText} />
                    {groupPosts.map((post) => (
                      <PostCard
                        key={post.id}
                        post={post}
                        currentView="group"
                        postReactions={postReactions}
                        showComments={showComments}
                        showReactionPicker={showReactionPicker}
                        commentTexts={commentTexts}
                        reactionTypes={reactionTypes}
                        mockReactions={mockReactions}
                        onReaction={handleReaction}
                        onToggleComments={toggleComments}
                        onToggleReplies={toggleReplies}
                        onImagePreview={openImagePreview}
                        onShowReactionsModal={setShowReactionsModal}
                        onSetReactionPicker={setShowReactionPicker}
                        onCommentTextChange={handleCommentTextChange}
                        showReplies={showReplies}
                      />
                    ))}
                  </>
                )}
                {activeTab === "featured" && (
                  <div className="text-center py-12">
                    <div className="w-12 h-12 text-gray-400 mx-auto mb-4">⭐</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No featured posts yet</h3>
                    <p className="text-gray-600">Featured posts will appear here when admins pin them.</p>
                  </div>
                )}
                {activeTab === "members" && (
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Members</h3>
                    <div className="space-y-4">
                      {groupData[currentGroup?.slug]?.membersList.map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <img
                              src={member.avatar || "/placeholder.svg"}
                              alt={member.name}
                              className="w-12 h-12 rounded-full"
                            />
                            <div>
                              <h4 className="font-medium text-gray-900">{member.name}</h4>
                              {member.mutualFriends > 0 && (
                                <p className="text-sm text-gray-500">{member.mutualFriends} mutual friends</p>
                              )}
                            </div>
                          </div>
                          <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
                            Add friend
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {activeTab === "overview" && (
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Group Overview</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                        <p className="text-gray-700">{groupData[currentGroup?.slug]?.description}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar - Hidden on mobile */}
            <div className="hidden xl:block">
              <RightSidebar groupData={groupData} currentGroup={currentGroup} />
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <InviteModal
        showInviteModal={showInviteModal}
        friends={friends}
        selectedFriends={selectedFriends}
        onClose={() => setShowInviteModal(false)}
        onInviteFriend={handleInviteFriend}
        onSendInvitations={handleSendInvitations}
      />

      <ReactionsModal
        showReactionsModal={showReactionsModal}
        reactionsModalTab={reactionsModalTab}
        mockReactions={mockReactions}
        reactionTypes={reactionTypes}
        onClose={() => setShowReactionsModal(null)}
        onTabChange={setReactionsModalTab}
      />

      <ImagePreviewModal
        imagePreview={imagePreview}
        currentImageIndex={currentImageIndex}
        onClose={closeImagePreview}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </div>
  )
}

export default GroupView 