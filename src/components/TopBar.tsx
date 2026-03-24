import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

const TopBar: React.FC = () => {
  return (
    <div className="bg-primary-700 text-white py-2 text-sm">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Social Media Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-200 transition-colors"
              aria-label="Facebook"
            >
              <FaFacebook size={16} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-200 transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram size={16} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-200 transition-colors"
              aria-label="Twitter"
            >
              <FaTwitter size={16} />
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs sm:text-sm">
            <a
              href="tel:408-123-1234"
              className="flex items-center gap-2 hover:text-primary-200 transition-colors"
            >
              <FaPhone size={14} />
              <span>408-123-1234</span>
            </a>
            <a
              href="https://maps.google.com/?q=2199+Paseo+Del+Oro,+San+Jose,+CA+95124"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary-200 transition-colors"
            >
              <FaMapMarkerAlt size={14} />
              <span className="hidden md:inline">2199 Paseo Del Oro, San Jose, CA 95124</span>
              <span className="md:hidden">San Jose, CA</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar

