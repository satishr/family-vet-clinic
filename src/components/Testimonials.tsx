'use client'

import React from 'react'
import Image from 'next/image'
import { FaStar } from 'react-icons/fa'

interface Testimonial {
  name: string
  image: string
  rating: number
  text: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    image: '/reviews/aiony-haust-3TLl_97HNJo-unsplash.jpg',
    rating: 5,
    text: "Dr. Smith and the entire team at Paws & Care are absolutely wonderful! They took such great care of my cat during her surgery and the follow-up visits. I couldn't ask for better care.",
  },
  {
    name: 'Michael Chen',
    image: '/reviews/joseph-gonzalez-iFgRcqHznqg-unsplash.jpg',
    rating: 5,
    text: 'We have been bringing our dogs here for years and have always received exceptional service. The staff is knowledgeable, caring, and genuinely loves animals. Highly recommended!',
  },
  {
    name: 'Emily Rodriguez',
    image: '/reviews/michael-dam-mEZ3PoFGs_k-unsplash.jpg',
    rating: 5,
    text: 'The emergency care team saved our dog\'s life! They were professional, compassionate, and kept us informed every step of the way. We are forever grateful for their expertise.',
  },
  {
    name: 'David Thompson',
    image: '/reviews/ian-dooley-d1UPkiFd04A-unsplash.jpg',
    rating: 5,
    text: 'From routine checkups to dental cleanings, Paws & Care has always provided top-notch service. The facility is clean, modern, and the staff makes both pets and owners feel comfortable.',
  },
  {
    name: 'Jennifer Martinez',
    image: '/reviews/vince-fleming-j3lf-Jn6deo-unsplash.jpg',
    rating: 5,
    text: 'I appreciate how the veterinarians take the time to explain everything and answer all my questions. They treat my pets like family and I trust them completely with their care.',
  },
]

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don&apos;t just take our word for it - hear from the families we&apos;ve served
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                  <div className="flex gap-1 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400" size={16} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-primary-50 p-8 rounded-xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Join Our Happy Pet Family
          </h3>
          <p className="text-gray-600 mb-6">
            Experience the difference compassionate, professional care can make
          </p>
          <button
            onClick={() => {
              const form = document.getElementById('appointment-form')
              if (form) {
                form.scrollIntoView({ behavior: 'smooth', block: 'center' })
              }
            }}
            className="bg-primary-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-700 transition-colors"
          >
            Book Your Appointment
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

