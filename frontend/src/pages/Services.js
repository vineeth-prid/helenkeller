import React from 'react';
import { FaGraduationCap, FaBriefcase, FaHeartbeat, FaHome, FaChalkboardTeacher, FaHandsHelping, FaMicrophone, FaWheelchair } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaGraduationCap className="text-5xl text-primary" />,
      title: 'Special Education',
      description: 'Customized learning programs designed for children with various learning abilities, ensuring every child gets quality education tailored to their needs.',
      features: ['Individualized Education Plans', 'Trained Special Educators', 'Small Class Sizes', 'Parent Support Programs'],
      image: 'https://images.unsplash.com/photo-1758691736722-cda1858056e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHx0cmFpbmluZyUyMGxlYXJuaW5nfGVufDB8fHx8MTc2NDU2MjM3N3ww&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: <FaBriefcase className="text-5xl text-secondary" />,
      title: 'Vocational Training',
      description: 'Comprehensive skill development programs to prepare individuals for meaningful employment and financial independence.',
      features: ['Computer Training', 'Handicraft Skills', 'Job Placement Assistance', 'Entrepreneurship Support'],
      image: 'https://images.unsplash.com/photo-1570793005299-c091be91bbad',
    },
    {
      icon: <FaHeartbeat className="text-5xl text-success" />,
      title: 'Healthcare Support',
      description: 'Regular health check-ups, therapy sessions, and medical assistance to ensure holistic well-being of our beneficiaries.',
      features: ['Physiotherapy', 'Occupational Therapy', 'Speech Therapy', 'Medical Camps'],
      image: 'https://images.unsplash.com/photo-1723433892471-62f113c8c9a0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxkaXNhYmlsaXR5JTIwc3VwcG9ydHxlbnwwfHx8fDE3NjQ1NjIzNzN8MA&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: <FaHome className="text-5xl text-accent" />,
      title: 'Residential Care',
      description: 'Safe and nurturing residential facilities for individuals who need round-the-clock care and support.',
      features: ['24/7 Care', 'Comfortable Living Spaces', 'Nutritious Meals', 'Recreation Activities'],
      image: 'https://images.unsplash.com/photo-1713362758789-2530a5fa724a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxkaXNhYmlsaXR5JTIwc3VwcG9ydHxlbnwwfHx8fDE3NjQ1NjIzNzN8MA&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: <FaChalkboardTeacher className="text-5xl text-primary" />,
      title: 'Parent Training',
      description: 'Empowering parents and caregivers with knowledge and skills to better support their children with disabilities.',
      features: ['Counseling Sessions', 'Skill Workshops', 'Support Groups', 'Resource Library'],
      image: 'https://images.unsplash.com/photo-1567057419865-38d8cff1c2b9',
    },
    {
      icon: <FaHandsHelping className="text-5xl text-secondary" />,
      title: 'Community Inclusion',
      description: 'Programs designed to integrate individuals with disabilities into mainstream community activities and events.',
      features: ['Sports Programs', 'Cultural Activities', 'Social Events', 'Peer Support'],
      image: 'https://images.pexels.com/photos/2026764/pexels-photo-2026764.jpeg',
    },
    {
      icon: <FaMicrophone className="text-5xl text-success" />,
      title: 'Advocacy & Awareness',
      description: 'Working towards policy changes and raising awareness about disability rights and inclusive practices.',
      features: ['Awareness Campaigns', 'Policy Advocacy', 'Rights Education', 'Media Outreach'],
      image: 'https://images.unsplash.com/photo-1570793005299-c091be91bbad',
    },
    {
      icon: <FaWheelchair className="text-5xl text-accent" />,
      title: 'Assistive Devices',
      description: 'Providing essential mobility aids and assistive technology to enhance independence and quality of life.',
      features: ['Wheelchairs', 'Hearing Aids', 'Prosthetics', 'Learning Aids'],
      image: 'https://images.unsplash.com/photo-1723433892471-62f113c8c9a0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxkaXNhYmlsaXR5JTIwc3VwcG9ydHxlbnwwfHx8fDE3NjQ1NjIzNzN8MA&ixlib=rb-4.1.0&q=85',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-secondary to-success text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="services-hero-title">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95">
              Comprehensive programs designed to empower, support, and transform lives
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We offer a wide range of services tailored to meet the diverse needs of individuals with disabilities 
              and their families. Each program is designed with care, compassion, and a commitment to excellence.
            </p>
          </div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                data-testid={`service-${index}`}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-xl shadow-xl w-full h-80 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center mb-4">
                    {service.icon}
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-800 ml-4">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center text-gray-700">
                        <svg
                          className="w-5 h-5 text-success mr-3 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Grid Section */}
      <section className="py-16 bg-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4" data-testid="gallery-title">
              Our Programs in Action
            </h2>
            <p className="text-gray-600 text-lg">
              Glimpses of our vibrant community and the positive impact we create every day
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1567057419865-38d8cff1c2b9',
              'https://images.unsplash.com/photo-1570793005299-c091be91bbad',
              'https://images.unsplash.com/photo-1723433892471-62f113c8c9a0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxkaXNhYmlsaXR5JTIwc3VwcG9ydHxlbnwwfHx8fDE3NjQ1NjIzNzN8MA&ixlib=rb-4.1.0&q=85',
              'https://images.unsplash.com/photo-1758691736722-cda1858056e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHx0cmFpbmluZyUyMGxlYXJuaW5nfGVufDB8fHx8MTc2NDU2MjM3N3ww&ixlib=rb-4.1.0&q=85',
              'https://images.unsplash.com/photo-1713362758789-2530a5fa724a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxkaXNhYmlsaXR5JTIwc3VwcG9ydHxlbnwwfHx8fDE3NjQ1NjIzNzN8MA&ixlib=rb-4.1.0&q=85',
              'https://images.pexels.com/photos/2026764/pexels-photo-2026764.jpeg',
              'https://images.unsplash.com/photo-1567057419865-38d8cff1c2b9',
              'https://images.unsplash.com/photo-1570793005299-c091be91bbad',
            ].map((img, index) => (
              <div
                key={index}
                data-testid={`gallery-image-${index}`}
                className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 group aspect-square"
              >
                <img
                  src={img}
                  alt={`Program ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Want to Learn More About Our Services?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Get in touch with us to discuss how we can support you or your loved ones
          </p>
          <a
            href="mailto:info@helenkellersociety.org"
            data-testid="contact-email-btn"
            className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-10 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
