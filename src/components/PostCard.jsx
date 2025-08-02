"use client"

import { HeartIcon, MessageCircleIcon, MoreHorizontalIcon } from "./Icons"

const PostCard = ({
  post,
  currentView,
  postReactions,
  showComments,
  showReactionPicker,
  commentTexts,
  reactionTypes,
  mockReactions,
  onReaction,
  onToggleComments,
  onToggleReplies,
  onImagePreview,
  onShowReactionsModal,
  onSetReactionPicker,
  onCommentTextChange,
  showReplies,
}) => {
  const getReactionCounts = (post) => {
    const reactions = mockReactions[post.id] || []
    const counts = {}
    reactions.forEach((reaction) => {
      counts[reaction.type] = (counts[reaction.type] || 0) + 1
    })
    return counts
  }

  const getTopReactions = (post) => {
    const counts = getReactionCounts(post)
    return Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([type]) => type)
  }

  const getReactionEmoji = (type) => {
    return reactionTypes.find((r) => r.type === type)?.emoji || "👍"
  }

  const getReactorsText = (post) => {
    const reactions = mockReactions[post.id] || []
    if (reactions.length === 0) return ""

    const names = reactions.slice(0, 2).map((r) => r.name)
    const remaining = reactions.length - 2

    if (remaining > 0) {
      return `${names.join(", ")} and ${remaining} others`
    }
    return names.join(", ")
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4">
      {/* Post Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img src={post.authorAvatar || "/placeholder.svg"} alt={post.author} className="w-10 h-10 rounded-full" />
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-gray-900">{post.author}</h3>
              {currentView === "community" && (
                <>
                  <span className="text-gray-500">→</span>
                  <span className="text-blue-600 font-medium">{post.group}</span>
                </>
              )}
            </div>
            <p className="text-sm text-gray-500">{post.time}</p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full">
          <MoreHorizontalIcon className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="text-gray-900">{post.content}</p>
      </div>

      {/* Post Images */}
      {post.images && post.images.length > 0 && (
        <div className="px-4 pb-3">
          {post.images.length === 1 ? (
            <img
              src={post.images[0] || "/placeholder.svg"}
              alt="Post content"
              className="w-full rounded-lg cursor-pointer hover:opacity-95 transition-opacity"
              onClick={() => onImagePreview(post.images, 0)}
            />
          ) : (
            <div
              className={`grid gap-1 rounded-lg overflow-hidden ${
                post.images.length === 2 ? "grid-cols-2" : post.images.length === 3 ? "grid-cols-2" : "grid-cols-2"
              }`}
            >
              {post.images.map((image, index) => (
                <div key={index} className={`${post.images.length === 3 && index === 0 ? "row-span-2" : ""}`}>
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Post content ${index + 1}`}
                    className="w-full h-full object-cover cursor-pointer hover:opacity-95 transition-opacity"
                    onClick={() => onImagePreview(post.images, index)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Reactions Summary */}
      <div className="px-4 py-2 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <button onClick={() => onShowReactionsModal(post.id)} className="flex items-center space-x-1 hover:underline">
            <div className="flex -space-x-1">
              {getTopReactions(post).map((type, index) => (
                <div
                  key={type}
                  className="w-5 h-5 bg-white rounded-full border border-white flex items-center justify-center text-xs"
                >
                  {getReactionEmoji(type)}
                </div>
              ))}
            </div>
            <span>{getReactorsText(post)}</span>
          </button>
          <div className="flex items-center space-x-4">
            <button onClick={() => onToggleComments(post.id)} className="hover:underline">
              {post.comments.length} comment{post.comments.length !== 1 ? "s" : ""}
            </button>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 py-2 border-t border-gray-100">
        <div className="flex items-center justify-around">
          <div className="relative">
            <button
              onMouseEnter={() => onSetReactionPicker(post.id)}
              onMouseLeave={() => onSetReactionPicker(null)}
              onClick={() => onReaction(post.id, postReactions[post.id] ? null : "like")}
              className={`flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 rounded-lg flex-1 justify-center transition-colors ${
                postReactions[post.id] ? "text-blue-600" : "text-gray-600"
              }`}
            >
              {postReactions[post.id] ? (
                <span className="text-lg">{getReactionEmoji(postReactions[post.id])}</span>
              ) : (
                <HeartIcon className="w-5 h-5" />
              )}
              <span className="font-medium">
                {postReactions[post.id]
                  ? postReactions[post.id].charAt(0).toUpperCase() + postReactions[post.id].slice(1)
                  : "Like"}
              </span>
            </button>

            {/* Reaction Picker */}
            {showReactionPicker === post.id && (
              <div
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-white rounded-full shadow-lg border border-gray-200 px-2 py-1 flex space-x-1 z-10"
                onMouseEnter={() => onSetReactionPicker(post.id)}
                onMouseLeave={() => onSetReactionPicker(null)}
              >
                {reactionTypes.map((reaction) => (
                  <button
                    key={reaction.type}
                    onClick={() => onReaction(post.id, reaction.type)}
                    className="text-2xl hover:scale-125 transition-transform p-1"
                  >
                    {reaction.emoji}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => onToggleComments(post.id)}
            className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 rounded-lg flex-1 justify-center"
          >
            <MessageCircleIcon className="w-5 h-5 text-gray-600" />
            <span className="text-gray-600 font-medium">Comment</span>
          </button>
        </div>
      </div>

      {/* Comments Section */}
      {showComments[post.id] && (
        <div className="border-t border-gray-100">
          {/* Comment Input */}
          <div className="p-4 flex items-start space-x-3">
            <img src="/placeholder.svg?height=32&width=32" alt="You" className="w-8 h-8 rounded-full" />
            <div className="flex-1">
              <div className="bg-gray-100 rounded-full px-4 py-2">
                <input
                  type="text"
                  placeholder="Write a comment..."
                  value={commentTexts[post.id] || ""}
                  onChange={(e) => onCommentTextChange(post.id, e.target.value)}
                  className="w-full bg-transparent outline-none text-sm"
                />
              </div>
              <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                <button className="hover:underline">📷 Photo</button>
                <button className="hover:underline">😊 Emoji</button>
              </div>
            </div>
          </div>

          {/* Comments List */}
          {post.comments.map((comment) => (
            <div key={comment.id} className="px-4 pb-3">
              <div className="flex items-start space-x-3">
                <img src={comment.avatar || "/placeholder.svg"} alt={comment.author} className="w-8 h-8 rounded-full" />
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-2xl px-3 py-2">
                    <h4 className="font-semibold text-sm text-gray-900">{comment.author}</h4>
                    <p className="text-sm text-gray-900">{comment.content}</p>
                  </div>
                  <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                    <span>{comment.time}</span>
                    <button className="hover:underline font-medium">Like</button>
                    <button onClick={() => onToggleReplies(comment.id)} className="hover:underline font-medium">
                      Reply
                    </button>
                  </div>

                  {/* Replies */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="mt-3">
                      {!showReplies[comment.id] ? (
                        <button
                          onClick={() => onToggleReplies(comment.id)}
                          className="text-sm text-gray-600 hover:underline"
                        >
                          View {comment.replies.length} reply
                        </button>
                      ) : (
                        <div className="space-y-3">
                          {comment.replies.map((reply) => (
                            <div key={reply.id} className="flex items-start space-x-3">
                              <img
                                src={reply.avatar || "/placeholder.svg"}
                                alt={reply.author}
                                className="w-7 h-7 rounded-full"
                              />
                              <div className="flex-1">
                                <div className="bg-gray-100 rounded-2xl px-3 py-2">
                                  <h4 className="font-semibold text-sm text-gray-900">{reply.author}</h4>
                                  <p className="text-sm text-gray-900">{reply.content}</p>
                                </div>
                                <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                                  <span>{reply.time}</span>
                                  <button className="hover:underline font-medium">Like</button>
                                  <button className="hover:underline font-medium">Reply</button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PostCard
