import React from 'react';
import { Link } from 'react-router-dom';
import { FaHandsHelping, FaGraduationCap, FaUsers, FaHeart, FaArrowRight } from 'react-icons/fa';

const Home = () => {
  const services = [
    {
      icon: <FaGraduationCap className="text-4xl text-secondary" />,
      title: 'Education & Training',
      description: 'Comprehensive learning programs designed to empower individuals with skills for independence and success.',
    },
    {
      icon: <FaHandsHelping className="text-4xl text-primary" />,
      title: 'Support Services',
      description: 'Personalized assistance and resources to help individuals thrive in their daily lives.',
    },
    {
      icon: <FaUsers className="text-4xl text-accent" />,
      title: 'Community Engagement',
      description: 'Building inclusive communities where everyone can participate, contribute, and belong.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary via-secondary to-accent text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1567057419865-38d8cff1c2b9)',
            opacity: 0.3
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center">
            <h1 
              className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in"
              data-testid="hero-title"
            >
              Empowering Lives, Building Futures
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-95">
              Join us in creating an inclusive world where every individual has the opportunity to shine and thrive
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/services"
                data-testid="explore-services-btn"
                className="bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-warm transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Explore Our Services</span>
                <FaArrowRight />
              </Link>
              <Link
                to="/donate"
                data-testid="donate-now-btn"
                className="relative bg-gradient-to-r from-red-500 via-pink-500 to-red-600 text-white px-12 py-5 rounded-full font-bold text-lg hover:from-red-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-110 shadow-2xl flex items-center justify-center space-x-3 animate-pulse"
              >
                <FaHeart className="text-2xl animate-bounce" />
                <span>Donate Now</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6" data-testid="mission-title">
              Our Mission
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              At Helen Keller Society, we are dedicated to empowering individuals with disabilities through 
              comprehensive support, education, and advocacy. We believe in creating a world where everyone 
              can achieve their full potential, regardless of physical or developmental challenges. Through 
              innovative programs and unwavering community support, we transform lives every day.
            </p>
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4" data-testid="services-highlight-title">
              How We Make a Difference
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our comprehensive programs are designed to support, educate, and empower
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                data-testid={`service-card-${index}`}
                className="bg-white border-2 border-gray-100 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex justify-center mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div data-testid="stat-beneficiaries">
              <h3 className="text-4xl md:text-5xl font-bold mb-2">5000+</h3>
              <p className="text-lg opacity-90">Beneficiaries</p>
            </div>
            <div data-testid="stat-programs">
              <h3 className="text-4xl md:text-5xl font-bold mb-2">50+</h3>
              <p className="text-lg opacity-90">Programs</p>
            </div>
            <div data-testid="stat-volunteers">
              <h3 className="text-4xl md:text-5xl font-bold mb-2">200+</h3>
              <p className="text-lg opacity-90">Volunteers</p>
            </div>
            <div data-testid="stat-years">
              <h3 className="text-4xl md:text-5xl font-bold mb-2">25+</h3>
              <p className="text-lg opacity-90">Years</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-warm via-white to-warm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Be Part of Our Journey
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Every contribution helps us create more opportunities for individuals with disabilities. 
            Join us in making a lasting impact on lives.
          </p>
          <Link
            to="/donate"
            data-testid="cta-donate-btn"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-red-500 via-pink-500 to-red-600 text-white px-12 py-5 rounded-full font-bold text-lg hover:from-red-600 hover:to-pink-600 shadow-2xl transition-all duration-300 transform hover:scale-110 border-4 border-white"
          >
            <FaHeart className="text-2xl" />
            <span>Support Our Cause - Donate Today</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
