"use client"

import { CameraIcon, BarChart3Icon, SmileIcon } from "./Icons"

const PostComposer = ({ postText, onPostTextChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
      <div className="flex items-start space-x-3">
        <img src="/placeholder.svg?height=40&width=40" alt="You" className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <textarea
            placeholder="What's on your mind?"
            value={postText}
            onChange={(e) => onPostTextChange(e.target.value)}
            className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows="3"
          />
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg">
                <CameraIcon className="w-5 h-5" />
                <span className="text-sm font-medium">Photo</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg">
                <BarChart3Icon className="w-5 h-5" />
                <span className="text-sm font-medium">Poll</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg">
                <SmileIcon className="w-5 h-5" />
                <span className="text-sm font-medium">Feeling</span>
              </button>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed">
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostComposer
