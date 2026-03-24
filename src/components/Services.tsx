import React from 'react'
import { 
  FaStethoscope, 
  FaSyringe, 
  FaHospital, 
  FaTooth, 
  FaAmbulance, 
  FaCut,
  FaMicrochip,
  FaFlask
} from 'react-icons/fa'

interface Service {
  icon: React.ReactNode
  name: string
  description: string
  price: string
}

const services: Service[] = [
  {
    icon: <FaStethoscope className="text-4xl text-primary-600" />,
    name: 'Wellness Exams',
    description: 'Comprehensive health checkups to keep your pet in optimal condition',
    price: 'From $65',
  },
  {
    icon: <FaSyringe className="text-4xl text-primary-600" />,
    name: 'Vaccinations',
    description: 'Essential immunizations to protect your pet from preventable diseases',
    price: 'From $45',
  },
  {
    icon: <FaHospital className="text-4xl text-primary-600" />,
    name: 'Surgery',
    description: 'Advanced surgical procedures with experienced veterinary surgeons',
    price: 'Consultation Required',
  },
  {
    icon: <FaTooth className="text-4xl text-primary-600" />,
    name: 'Dental Care',
    description: 'Professional teeth cleaning and oral health maintenance',
    price: 'From $275',
  },
  {
    icon: <FaAmbulance className="text-4xl text-primary-600" />,
    name: 'Emergency Care',
    description: '24/7 emergency services for urgent pet health situations',
    price: 'From $150',
  },
  {
    icon: <FaCut className="text-4xl text-primary-600" />,
    name: 'Grooming',
    description: 'Complete grooming services to keep your pet looking and feeling great',
    price: 'From $55',
  },
  {
    icon: <FaMicrochip className="text-4xl text-primary-600" />,
    name: 'Microchipping',
    description: 'Permanent identification for the safety and security of your pet',
    price: '$45',
  },
  {
    icon: <FaFlask className="text-4xl text-primary-600" />,
    name: 'Lab Services',
    description: 'On-site diagnostic testing for quick and accurate results',
    price: 'Varies',
  },
]

const Services: React.FC = () => {
  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive veterinary care tailored to meet all your pet&apos;s health needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
              <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
              <p className="text-primary-600 font-semibold text-lg">{service.price}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Have questions about our services? We&apos;re here to help!
          </p>
          <a
            href="tel:408-123-1234"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-700 transition-colors"
          >
            Contact Us Today
          </a>
        </div>
      </div>
    </section>
  )
}

export default Services

