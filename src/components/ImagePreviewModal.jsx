"use client"

import { XIcon, ChevronLeftIcon, ChevronRightIcon } from "./Icons"

const ImagePreviewModal = ({ imagePreview, currentImageIndex, onClose, onNext, onPrev }) => {
  if (!imagePreview) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
      <div className="relative max-w-4xl max-h-full w-full h-full flex items-center justify-center p-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition-colors"
        >
          <XIcon className="w-6 h-6" />
        </button>

        {/* Previous Button */}
        {imagePreview.length > 1 && currentImageIndex > 0 && (
          <button
            onClick={onPrev}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition-colors"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>
        )}

        {/* Next Button */}
        {imagePreview.length > 1 && currentImageIndex < imagePreview.length - 1 && (
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition-colors"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        )}

        {/* Image */}
        <img
          src={imagePreview[currentImageIndex] || "/placeholder.svg"}
          alt={`Preview ${currentImageIndex + 1}`}
          className="max-w-full max-h-full object-contain"
        />

        {/* Image Counter */}
        {imagePreview.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
            {currentImageIndex + 1} / {imagePreview.length}
          </div>
        )}
      </div>
    </div>
  )
}

export default ImagePreviewModal
