import React from 'react';
import { FaEye, FaBullseye, FaAward, FaUsers } from 'react-icons/fa';

const AboutUs = () => {
  const team = [
    {
      name: 'Dr. Priya Sharma',
      role: 'Founder & Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      bio: 'Leading disability rights advocate with 20+ years of experience',
    },
    {
      name: 'Raj Kumar',
      role: 'Program Manager',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      bio: 'Expert in developing inclusive education programs',
    },
    {
      name: 'Anita Desai',
      role: 'Outreach Coordinator',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
      bio: 'Passionate about community engagement and advocacy',
    },
    {
      name: 'Vikram Singh',
      role: 'Training Specialist',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      bio: 'Specializes in vocational training and skill development',
    },
  ];

  const milestones = [
    { year: '1999', event: 'Founded Helen Keller Society with a vision of inclusive communities' },
    { year: '2005', event: 'Launched first vocational training center serving 100+ students' },
    { year: '2012', event: 'Expanded services to 5 states across India' },
    { year: '2018', event: 'Recognized as Best NGO for Disability Services' },
    { year: '2024', event: 'Serving 5000+ beneficiaries with 50+ programs' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-accent to-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="about-hero-title">
              About Helen Keller Society
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95">
              Transforming lives through compassion, education, and empowerment since 1999
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6" data-testid="our-story-title">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Helen Keller Society for the Disabled was founded in 1999 with a simple yet powerful vision: 
                  to create a world where individuals with disabilities can live with dignity, independence, and joy.
                </p>
                <p>
                  Named after the legendary Helen Keller, whose life exemplified the triumph of the human spirit 
                  over adversity, our organization has been at the forefront of disability rights and inclusive 
                  development for over 25 years.
                </p>
                <p>
                  What started as a small community initiative has grown into a comprehensive support system 
                  serving thousands of individuals and families. We provide education, vocational training, 
                  healthcare support, and advocacy services to empower people with disabilities to achieve 
                  their dreams.
                </p>
                <p>
                  Today, we are proud to be one of India's leading organizations working for disability inclusion, 
                  recognized for our innovative programs and compassionate approach.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1723433892471-62f113c8c9a0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxkaXNhYmlsaXR5JTIwc3VwcG9ydHxlbnwwfHx8fDE3NjQ1NjIzNzN8MA&ixlib=rb-4.1.0&q=85"
                alt="Support services"
                className="rounded-lg shadow-xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-secondary text-white p-6 rounded-lg shadow-xl">
                <p className="text-4xl font-bold">25+</p>
                <p className="text-sm">Years of Service</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg" data-testid="vision-card">
              <div className="flex items-center mb-4">
                <div className="bg-primary p-3 rounded-full mr-4">
                  <FaEye className="text-white text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Our Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                A world where every individual with a disability is valued, included, and empowered to reach 
                their full potential. We envision inclusive communities where barriers are removed, opportunities 
                are accessible, and diversity is celebrated.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg" data-testid="mission-card">
              <div className="flex items-center mb-4">
                <div className="bg-secondary p-3 rounded-full mr-4">
                  <FaBullseye className="text-white text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To empower individuals with disabilities through comprehensive education, vocational training, 
                healthcare support, and advocacy. We strive to promote inclusive practices, raise awareness, 
                and create sustainable opportunities for independence and dignity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center" data-testid="milestones-title">
            Our Journey
          </h2>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                data-testid={`milestone-${index}`}
                className="flex items-start space-x-6 group"
              >
                <div className="flex-shrink-0">
                  <div className="bg-gradient-to-r from-primary to-secondary text-white w-20 h-20 rounded-full flex items-center justify-center font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                    {milestone.year}
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="bg-warm p-6 rounded-lg shadow-md group-hover:shadow-xl transition-all">
                    <p className="text-gray-800 text-lg">{milestone.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 bg-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4" data-testid="team-title">
              Meet Our Team
            </h2>
            <p className="text-gray-600 text-lg">
              Dedicated professionals committed to making a difference
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                data-testid={`team-member-${index}`}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <FaAward className="text-6xl text-secondary mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Awards & Recognition</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-warm p-6 rounded-lg text-center">
              <h4 className="font-bold text-gray-800 mb-2">Best NGO Award 2018</h4>
              <p className="text-gray-600 text-sm">Ministry of Social Justice</p>
            </div>
            <div className="bg-warm p-6 rounded-lg text-center">
              <h4 className="font-bold text-gray-800 mb-2">Excellence in Disability Services 2020</h4>
              <p className="text-gray-600 text-sm">National Disability Council</p>
            </div>
            <div className="bg-warm p-6 rounded-lg text-center">
              <h4 className="font-bold text-gray-800 mb-2">Community Impact Award 2023</h4>
              <p className="text-gray-600 text-sm">UN Sustainable Development Goals</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
