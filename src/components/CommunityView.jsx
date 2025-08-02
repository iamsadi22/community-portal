"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

// Components
import TopNavigation from "./TopNavigation"
import LeftSidebar from "./LeftSidebar"
import PostCard from "./PostCard"
import ReactionsModal from "./ReactionsModal"
import ImagePreviewModal from "./ImagePreviewModal"

// Data
import { reactionTypes, userGroups, posts, mockReactions } from "../data/mockData"

const CommunityView = () => {
  const navigate = useNavigate()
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

  // Event handlers
  const handleGroupClick = (group) => {
    navigate(`/space/${group.slug}`)
    setSidebarOpen(false)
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
          <LeftSidebar userGroups={userGroups} />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-screen">
          <div className="max-w-2xl mx-auto p-4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Recent Posts</h2>
              <p className="text-gray-600">Stay up to date with your groups</p>
            </div>
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                currentView="community"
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
          </div>
        </div>
      </div>

      {/* Modals */}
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

export default CommunityView 