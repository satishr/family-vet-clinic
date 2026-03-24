'use client'

import React from 'react'
import Image from 'next/image'
import AppointmentForm from './AppointmentForm'

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/vet-images/yerlin-matu-GtwiBmtJvaU-unsplash.jpg"
          alt="Veterinarian caring for pet"
          fill
          className="object-cover brightness-50"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Compassionate Care for Your Beloved Pets
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              Professional veterinary services dedicated to keeping your furry family members healthy and happy
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:408-123-1234"
                className="bg-primary-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-700 transition-colors text-center"
              >
                Call Now: 408-123-1234
              </a>
              <button
                onClick={() => {
                  const form = document.getElementById('appointment-form')
                  if (form) {
                    form.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }
                }}
                className="bg-white text-primary-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors text-center"
              >
                Book Appointment
              </button>
            </div>
          </div>

          {/* Right Column - Appointment Form */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Schedule Your Visit
            </h2>
            <AppointmentForm />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

