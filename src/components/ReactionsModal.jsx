"use client"

import { XIcon } from "./Icons"

const ReactionsModal = ({
  showReactionsModal,
  reactionsModalTab,
  mockReactions,
  reactionTypes,
  onClose,
  onTabChange,
}) => {
  if (!showReactionsModal) return null

  const reactions = mockReactions[showReactionsModal] || []

  const getReactionCounts = () => {
    const counts = {}
    reactions.forEach((reaction) => {
      counts[reaction.type] = (counts[reaction.type] || 0) + 1
    })
    return counts
  }

  const getReactionEmoji = (type) => {
    return reactionTypes.find((r) => r.type === type)?.emoji || "👍"
  }

  const reactionCounts = getReactionCounts()
  const filteredReactions =
    reactionsModalTab === "all" ? reactions : reactions.filter((r) => r.type === reactionsModalTab)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md mx-4 max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex space-x-4">
            <button
              onClick={() => onTabChange("all")}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                reactionsModalTab === "all"
                  ? "bg-blue-100 text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              All
            </button>
            {Object.entries(reactionCounts).map(([type, count]) => (
              <button
                key={type}
                onClick={() => onTabChange(type)}
                className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${
                  reactionsModalTab === type
                    ? "bg-blue-100 text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <span>{getReactionEmoji(type)}</span>
                <span>{count}</span>
              </button>
            ))}
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
            <XIcon className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-3">
            {filteredReactions.map((reaction) => (
              <div key={reaction.userId} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src={reaction.avatar || "/placeholder.svg"}
                      alt={reaction.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center border border-gray-200">
                      <span className="text-xs">{getReactionEmoji(reaction.type)}</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{reaction.name}</h4>
                    {reaction.mutualFriends > 0 && (
                      <p className="text-sm text-gray-500">{reaction.mutualFriends} mutual friends</p>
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
      </div>
    </div>
  )
}

export default ReactionsModal
