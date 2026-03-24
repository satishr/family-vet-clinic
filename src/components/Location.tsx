import React from 'react'
import { FaMapMarkerAlt, FaPhone, FaClock } from 'react-icons/fa'

const Location: React.FC = () => {
  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Visit Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We&apos;re conveniently located in San Jose and ready to serve you
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="rounded-xl overflow-hidden shadow-lg h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3175.7582738596344!2d-121.87707!3d37.2959!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808e3346e27e2c89%3A0x1234567890abcdef!2s2199%20Paseo%20Del%20Oro%2C%20San%20Jose%2C%20CA%2095124!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location Map"
            />
          </div>

          {/* Contact Information */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <FaMapMarkerAlt className="text-primary-600 text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">Address</h3>
                  <p className="text-gray-600">
                    2199 Paseo Del Oro<br />
                    San Jose, CA 95124
                  </p>
                  <a
                    href="https://maps.google.com/?q=2199+Paseo+Del+Oro,+San+Jose,+CA+95124"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-medium mt-2 inline-block"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <FaPhone className="text-primary-600 text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">Phone</h3>
                  <a
                    href="tel:408-123-1234"
                    className="text-gray-600 hover:text-primary-600 text-lg"
                  >
                    408-123-1234
                  </a>
                  <p className="text-sm text-gray-500 mt-1">
                    Call us for appointments or emergencies
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <FaClock className="text-primary-600 text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">Hours</h3>
                  <div className="text-gray-600 space-y-1">
                    <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p>Saturday: 9:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                    <p className="text-primary-600 font-medium mt-2">
                      24/7 Emergency Services Available
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Location

