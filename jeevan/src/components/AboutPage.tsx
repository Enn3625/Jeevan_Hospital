import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Award, 
  Users, 
  Heart, 
  Shield, 
  Target, 
  Eye,
  CheckCircle,
  Building
} from 'lucide-react';

export function AboutPage() {
  const achievements = [
    { icon: Building, title: '50-Bed Facility', description: 'Modern patient care infrastructure' },
    { icon: Users, title: '12+ Specialties', description: 'Comprehensive medical services' },
    { icon: Award, title: '10+ Years', description: 'Decade of trusted healthcare' },
    { icon: Shield, title: 'Quality Care', description: 'Accredited medical standards' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'We treat every patient with empathy, respect, and dignity, understanding that healing involves not just the body but also the mind and spirit.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for the highest standards in medical care, continuously improving our services and adopting the latest medical technologies.'
    },
    {
      icon: Users,
      title: 'Patient-Centered',
      description: 'Our patients are at the center of everything we do. We listen, understand, and customize our approach to meet individual needs.'
    },
    {
      icon: Shield,
      title: 'Safety & Trust',
      description: 'We maintain the highest safety standards and build lasting relationships based on trust, transparency, and professional integrity.'
    }
  ];

  const certifications = [
    'Karnataka Medical Council Registration',
    'Biomedical Waste Management Certification',
    'Fire Safety Compliance Certificate',
    'Environmental Clearance',
    'Clinical Establishment License',
    'Pollution Control Board Clearance'
  ];

  return (
    <div className="min-h-screen py-8">
      {/* Hero Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-white/20 text-white mb-4">About Jeevan Hospital</Badge>
            <h1 className="text-4xl font-bold mb-6">A Decade of Dedicated Healthcare</h1>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              Since 2012, Jeevan Hospital has been committed to providing quality healthcare 
              services to the people of Chikballapur and surrounding regions with modern 
              facilities and compassionate care.
            </p>
          </div>
        </div>
      </section>

      {/* Hospital Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Jeevan Hospital was established in 2012 with a vision to bring quality healthcare 
                closer to the people of Chikballapur. What started as a small healthcare facility 
                has grown into a 50-bedded multispecialty hospital serving thousands of patients 
                annually.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Located strategically at Shidlaghatta Circle on BB Road, our hospital has become 
                a trusted name in the region, known for its modern infrastructure, advanced medical 
                equipment, and a team of experienced healthcare professionals.
              </p>
              <p className="text-lg text-gray-600">
                Over the years, we have continuously expanded our services and upgraded our facilities 
                to meet the evolving healthcare needs of our community, always staying true to our 
                commitment of providing compassionate and quality medical care.
              </p>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758691462123-8a17ae95d203?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwY29uc3VsdGF0aW9uJTIwZG9jdG9yJTIwcGF0aWVudHxlbnwxfHx8fDE3NTg4MTcxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Medical Consultation"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-lg text-gray-600">Milestones that reflect our commitment to excellence</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement) => {
              const IconComponent = achievement.icon;
              return (
                <Card key={achievement.title}>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{achievement.title}</h3>
                    <p className="text-gray-600 text-sm">{achievement.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Target className="w-8 h-8 text-primary mr-3" />
                  <h3 className="text-2xl font-bold">Our Mission</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To provide compassionate, quality healthcare services with modern medical 
                  technology and skilled professionals, ensuring the well-being of our 
                  community while maintaining the highest standards of patient care and safety. 
                  We are committed to making healthcare accessible, affordable, and of the 
                  highest quality for all sections of society.
                </p>
              </CardContent>
            </Card>
            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Eye className="w-8 h-8 text-primary mr-3" />
                  <h3 className="text-2xl font-bold">Our Vision</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To be the leading multispecialty hospital in the region, recognized for 
                  excellence in patient care, medical innovation, and community health 
                  improvement. We envision a healthier community where quality healthcare 
                  is accessible to all, and where we continue to set benchmarks in medical 
                  excellence and patient satisfaction.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600">The principles that guide our every action</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value) => {
              const IconComponent = value.icon;
              return (
                <Card key={value.title}>
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{value.title}</h3>
                        <p className="text-gray-600">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Leadership & Management</h2>
            <p className="text-lg text-gray-600">Experienced professionals leading our healthcare mission</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Placeholder for leadership profiles */}
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="font-semibold mb-1">Medical Director</h3>
                <p className="text-gray-600 text-sm mb-2">Overall Medical Administration</p>
                <p className="text-gray-500 text-sm italic">Profile to be updated</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="font-semibold mb-1">Chief Administrator</h3>
                <p className="text-gray-600 text-sm mb-2">Hospital Operations</p>
                <p className="text-gray-500 text-sm italic">Profile to be updated</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="font-semibold mb-1">Nursing Superintendent</h3>
                <p className="text-gray-600 text-sm mb-2">Patient Care Services</p>
                <p className="text-gray-500 text-sm italic">Profile to be updated</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Accreditations & Certifications</h2>
            <p className="text-green-50">Our commitment to quality and compliance</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center bg-white/10 p-4 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-300 mr-3 flex-shrink-0" />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}