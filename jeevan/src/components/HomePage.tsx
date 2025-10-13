import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Phone, 
  Clock, 
  MapPin, 
  Heart, 
  Users, 
  Award, 
  Stethoscope,
  Car,
  Building,
  UserCheck,
  MessageCircle,
  ArrowRight
} from 'lucide-react';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const quickLinks = [
    { id: 'departments', icon: Building, title: 'Departments', description: 'View all specialties' },
    { id: 'services', icon: Stethoscope, title: 'Services', description: '24/7 Medical care' },
    { id: 'doctors', icon: UserCheck, title: 'Doctors', description: 'Expert medical team' },
    { id: 'contact', icon: Phone, title: 'Emergency', description: 'Call 9741902403' },
  ];

  const features = [
    { icon: Clock, title: '24/7 Emergency', description: 'Round-the-clock emergency services' },
    { icon: Users, title: '50-Bed Facility', description: 'Modern patient care facilities' },
    { icon: Award, title: 'Since 2012', description: 'Over a decade of trusted care' },
    { icon: Heart, title: 'Multispecialty', description: '12+ medical specializations' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-green-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-white/20 text-white mb-4">Established 2012</Badge>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Jeevan Hospital
                <span className="block text-2xl lg:text-3xl font-normal mt-2">
                  Your Health, Our Priority
                </span>
              </h1>
              <p className="text-xl mb-8 text-green-50">
                50-bedded multispecialty hospital providing comprehensive healthcare services 
                to the Chikballapur community with modern facilities and expert medical care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-green-50"
                  onClick={() => onPageChange('contact')}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Emergency: 9741902403
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-primary"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Appointment
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1662414185445-b9a05e26dba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzU4NzYxMTg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Jeevan Hospital Building"
                className="rounded-lg shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Access</h2>
            <p className="text-lg text-gray-600">Fast access to our key services and information</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <Card 
                  key={link.id} 
                  className="cursor-pointer hover:shadow-lg transition-shadow group"
                  onClick={() => onPageChange(link.id)}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{link.title}</h3>
                    <p className="text-gray-600 text-sm">{link.description}</p>
                    <ArrowRight className="w-4 h-4 text-primary mx-auto mt-3 group-hover:translate-x-1 transition-transform" />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1565647946321-a146ac24a220?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFscyUyMGRvY3RvcnMlMjBob3NwaXRhbHxlbnwxfHx8fDE3NTg4MzM3NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Medical Professionals"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
            <div>
              <Badge className="mb-4">About Jeevan Hospital</Badge>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Serving Chikballapur Since 2012
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Jeevan Hospital is a 50-bedded multispecialty hospital committed to providing 
                quality healthcare services to the people of Chikballapur and surrounding areas. 
                With over a decade of experience, we have established ourselves as a trusted 
                healthcare provider in the region.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {features.map((feature) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={feature.title} className="flex items-start">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{feature.title}</h4>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <Button onClick={() => onPageChange('about')}>
                Learn More About Us
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Mission & Vision</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Our Mission</h3>
                <p className="text-green-50">
                  To provide compassionate, quality healthcare services with modern medical 
                  technology and skilled professionals, ensuring the well-being of our 
                  community while maintaining the highest standards of patient care and safety.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Our Vision</h3>
                <p className="text-green-50">
                  To be the leading multispecialty hospital in the region, recognized for 
                  excellence in patient care, medical innovation, and community health 
                  improvement, making quality healthcare accessible to all.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Us Today</h2>
            <p className="text-lg text-gray-600">We're here to serve you 24/7</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-gray-600">
                  Shidlaghatta Circle, BB Road<br />
                  Chikkaballapur, Karnataka 562101
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Emergency</h3>
                <p className="text-gray-600">
                  <a href="tel:9741902403" className="text-primary hover:underline">
                    9741902403
                  </a>
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Car className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Ambulance</h3>
                <p className="text-gray-600">
                  24/7 Emergency<br />
                  Ambulance Service
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}