import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Zap, 
  TestTube, 
  Camera, 
  Scan, 
  Building, 
  Pill, 
  Scissors, 
  Car,
  Clock,
  CheckCircle,
  Phone,
  Shield
} from 'lucide-react';

export function ServicesPage() {
  const coreServices = [
    {
      icon: Zap,
      title: '24/7 Emergency Services',
      description: 'Round-the-clock emergency medical care with immediate response team',
      features: ['Emergency Consultation', 'Trauma Care', 'Critical Care', 'Ambulance Service'],
      availability: '24/7',
      image: 'https://images.unsplash.com/photo-1567622153803-4526f47899d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxob3NwaXRhbCUyMGVtZXJnZW5jeSUyMHJvb20lMjBtZWRpY2FsJTIwZXF1aXBtZW50fGVufDF8fHx8MTc1ODgzMzc1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      icon: TestTube,
      title: 'Laboratory Services',
      description: 'Comprehensive diagnostic testing with accurate and timely results',
      features: ['Blood Tests', 'Urine Analysis', 'Biochemistry', 'Microbiology'],
      availability: '24/7',
      image: 'https://images.unsplash.com/photo-1601273703778-54f00287ae5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGxhYm9yYXRvcnklMjBtZWRpY2FsJTIwdGVzdGluZ3xlbnwxfHx8fDE3NTg4MzM3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      icon: Camera,
      title: 'X-Ray Services',
      description: 'Digital X-ray imaging for accurate diagnosis of bone and chest conditions',
      features: ['Digital X-Ray', 'Chest Imaging', 'Bone Fractures', 'Immediate Results'],
      availability: '24/7',
      image: 'https://images.unsplash.com/photo-1659019479972-82d9e3e8cfb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwc3RldGhvc2NvcGUlMjBoZWFsdGglMjBjYXJlfGVufDF8fHx8MTc1ODgzMzc2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      icon: Scan,
      title: 'CT Scan',
      description: 'Advanced CT imaging for detailed internal body examination',
      features: ['Whole Body CT', 'Brain CT', 'Contrast Studies', 'Emergency Scans'],
      availability: '24/7',
      image: 'https://images.unsplash.com/photo-1757152962882-6bf8495b324d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwc3VyZ2VyeSUyMG9wZXJhdGluZyUyMHJvb218ZW58MXx8fHwxNzU4NzY1NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const additionalServices = [
    {
      icon: Building,
      title: 'OPD Services',
      description: 'Outpatient consultations across all medical specialties',
      features: ['Specialist Consultations', 'Follow-up Care', 'Health Check-ups', 'Preventive Care']
    },
    {
      icon: Pill,
      title: 'Pharmacy',
      description: '24-hour pharmacy with all essential medicines and medical supplies',
      features: ['Prescription Medicines', 'OTC Drugs', 'Medical Supplies', 'Home Delivery']
    },
    {
      icon: Scissors,
      title: 'Modular OT',
      description: 'State-of-the-art operating theaters with advanced surgical equipment',
      features: ['Laparoscopic Surgery', 'General Surgery', 'Emergency Operations', 'Sterile Environment']
    },
    {
      icon: Car,
      title: 'Ambulance Services',
      description: '24/7 ambulance service with trained paramedical staff',
      features: ['Emergency Transport', 'ICU Ambulance', 'Inter-hospital Transfer', 'Trained Staff']
    }
  ];

  const supportServices = [
    { title: 'Patient Registration', description: 'Quick and efficient admission process' },
    { title: 'Insurance Desk', description: 'Cashless treatment for empaneled insurances' },
    { title: 'Medical Records', description: 'Secure maintenance of patient medical records' },
    { title: 'Discharge Planning', description: 'Comprehensive post-treatment care guidance' },
    { title: 'Billing Services', description: 'Transparent and itemized billing' },
    { title: 'Patient Relations', description: 'Dedicated support for patient concerns' }
  ];

  return (
    <div className="min-h-screen py-8">
      {/* Hero Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-white/20 text-white mb-4">Hospital Services</Badge>
            <h1 className="text-4xl font-bold mb-6">Comprehensive Healthcare Services</h1>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              From emergency care to specialized treatments, Jeevan Hospital offers a complete 
              range of medical services with modern facilities and expert care.
            </p>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Core Medical Services</h2>
            <p className="text-lg text-gray-600">Essential healthcare services available 24/7</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {coreServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <Card key={service.title} className="hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-1/3">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-48 lg:h-full object-cover"
                      />
                    </div>
                    <CardContent className="lg:w-2/3 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                            <IconComponent className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{service.title}</h3>
                            <Badge className="bg-red-100 text-red-800 mt-1">
                              <Clock className="w-3 h-3 mr-1" />
                              {service.availability}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <div>
                        <h4 className="font-medium mb-2">Key Features:</h4>
                        <ul className="space-y-1">
                          {service.features.map((feature, index) => (
                            <li key={index} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="w-3 h-3 text-primary mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Additional Services</h2>
            <p className="text-lg text-gray-600">Supporting services for comprehensive patient care</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {additionalServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <Card key={service.title} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{service.title}</h3>
                        <p className="text-gray-600 mb-3">{service.description}</p>
                      </div>
                    </div>
                    <div>
                      <ul className="space-y-1">
                        {service.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Patient Support Services</h2>
            <p className="text-lg text-gray-600">Additional support to ensure a smooth healthcare experience</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportServices.map((service, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Services Highlight */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Zap className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-6">Emergency Services Available 24/7</h2>
            <p className="text-xl text-red-50 mb-8 max-w-3xl mx-auto">
              Our emergency department is always ready to handle medical emergencies with 
              immediate response, expert care, and state-of-the-art facilities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-white/10 rounded-lg p-6">
                <Phone className="w-8 h-8 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Emergency Hotline</h3>
                <p className="text-2xl font-bold">9741902403</p>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Car className="w-8 h-8 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Ambulance Service</h3>
                <p className="text-lg">Available 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Quality */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Why Choose Our Services?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Quality Care</h3>
                <p className="text-gray-600">Maintained medical standards with experienced professionals</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">24/7 Availability</h3>
                <p className="text-gray-600">Round-the-clock emergency services and critical care</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Modern Facilities</h3>
                <p className="text-gray-600">State-of-the-art equipment and sterile environment</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}