import React from 'react'
import { FaPhone } from 'react-icons/fa'

const StickyBottomBar: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-primary-600 text-white shadow-lg">
      <div className="container-custom px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-sm sm:text-base font-medium text-center sm:text-left">
            Call to make an appointment
          </span>
          <a
            href="tel:408-123-1234"
            className="flex items-center gap-3 bg-white text-primary-600 px-6 py-3 rounded-full font-bold hover:bg-primary-50 transition-colors shadow-md"
          >
            <FaPhone className="animate-pulse" />
            <span className="text-lg">408-123-1234</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default StickyBottomBar

