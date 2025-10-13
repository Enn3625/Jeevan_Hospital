import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Heart, 
  Baby, 
  Zap, 
  Brain, 
  Bone, 
  Eye, 
  Ear, 
  Stethoscope,
  Scissors,
  User,
  Pill,
  Activity
} from 'lucide-react';

export function DepartmentsPage() {
  const departments = [
    {
      icon: Baby,
      name: 'Obstetrics & Gynaecology',
      description: 'Comprehensive women\'s health services including pregnancy care, delivery, and gynecological treatments.',
      services: ['Antenatal Care', 'Normal & C-Section Delivery', 'Gynec Surgeries', 'Family Planning'],
      available: '24/7'
    },
    {
      icon: Zap,
      name: 'Anaesthesiology',
      description: 'Expert anesthesia services for all surgical procedures with patient safety as the top priority.',
      services: ['General Anesthesia', 'Spinal Anesthesia', 'Epidural', 'Pain Management'],
      available: '24/7'
    },
    {
      icon: Heart,
      name: 'Cardiology',
      description: 'Comprehensive heart care including diagnosis and treatment of cardiovascular conditions.',
      services: ['ECG', 'Echo Cardiography', 'Cardiac Consultation', 'Emergency Cardiac Care'],
      available: 'OPD Hours'
    },
    {
      icon: Brain,
      name: 'Neurology',
      description: 'Specialized care for neurological disorders and conditions affecting the nervous system.',
      services: ['Neurological Assessment', 'Stroke Management', 'Seizure Treatment', 'Headache Clinic'],
      available: 'OPD Hours'
    },
    {
      icon: Bone,
      name: 'Orthopedics',
      description: 'Treatment of bone, joint, and muscle disorders with both surgical and non-surgical approaches.',
      services: ['Fracture Treatment', 'Joint Pain', 'Sports Injuries', 'Orthopedic Surgery'],
      available: '24/7'
    },
    {
      icon: Activity,
      name: 'Radiology',
      description: 'Advanced imaging services for accurate diagnosis and treatment planning.',
      services: ['X-Ray', 'CT Scan', 'Ultrasound', 'Digital Imaging'],
      available: '24/7'
    },
    {
      icon: Baby,
      name: 'Paediatrics & Neonatology',
      description: 'Specialized medical care for infants, children, and adolescents.',
      services: ['Child Health Check-ups', 'Vaccination', 'Newborn Care', 'Pediatric Emergencies'],
      available: '24/7'
    },
    {
      icon: Stethoscope,
      name: 'General Medicine',
      description: 'Primary healthcare services for a wide range of medical conditions and preventive care.',
      services: ['General Consultation', 'Health Screening', 'Chronic Disease Management', 'Preventive Care'],
      available: '24/7'
    },
    {
      icon: Scissors,
      name: 'General Surgery',
      description: 'Comprehensive surgical services with modern operating facilities.',
      services: ['Laparoscopic Surgery', 'Emergency Surgery', 'Minor Procedures', 'Surgical Consultation'],
      available: '24/7'
    },
    {
      icon: Ear,
      name: 'ENT (Ear, Nose & Throat)',
      description: 'Specialized treatment for ear, nose, throat, and related head and neck disorders.',
      services: ['Hearing Tests', 'Sinus Treatment', 'Throat Infections', 'ENT Surgery'],
      available: 'OPD Hours'
    },
    {
      icon: User,
      name: 'Urology',
      description: 'Comprehensive care for urological conditions and kidney-related disorders.',
      services: ['Kidney Stone Treatment', 'Urological Surgery', 'Prostate Care', 'Urinary Tract Infections'],
      available: 'OPD Hours'
    },
    {
      icon: Brain,
      name: 'Psychiatry',
      description: 'Mental health services providing counseling and treatment for psychological disorders.',
      services: ['Mental Health Assessment', 'Counseling', 'Psychiatric Consultation', 'Therapy Sessions'],
      available: 'OPD Hours'
    }
  ];

  const emergencyDepartments = departments.filter(dept => dept.available === '24/7');
  const opdDepartments = departments.filter(dept => dept.available === 'OPD Hours');

  return (
    <div className="min-h-screen py-8">
      {/* Hero Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-white/20 text-white mb-4">Medical Specialties</Badge>
            <h1 className="text-4xl font-bold mb-6">Departments & Specialities</h1>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              Jeevan Hospital offers comprehensive medical services across 12 specialized 
              departments with experienced doctors and modern facilities.
            </p>
          </div>
        </div>
      </section>

      {/* 24/7 Emergency Departments */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">24/7 Emergency Services</h2>
            <p className="text-lg text-gray-600">
              Round-the-clock medical care for urgent and emergency situations
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {emergencyDepartments.map((department) => {
              const IconComponent = department.icon;
              return (
                <Card key={department.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{department.name}</h3>
                          <Badge className="bg-red-100 text-red-800">24/7</Badge>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">{department.description}</p>
                    <div>
                      <h4 className="font-medium mb-2">Key Services:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {department.services.map((service, index) => (
                          <li key={index} className="flex items-center">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                            {service}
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

      {/* OPD Departments */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">OPD Specialties</h2>
            <p className="text-lg text-gray-600">
              Specialized consultation services available during outpatient hours
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opdDepartments.map((department) => {
              const IconComponent = department.icon;
              return (
                <Card key={department.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{department.name}</h3>
                          <Badge variant="outline">OPD</Badge>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">{department.description}</p>
                    <div>
                      <h4 className="font-medium mb-2">Key Services:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {department.services.map((service, index) => (
                          <li key={index} className="flex items-center">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                            {service}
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

      {/* Appointment Information */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">Book Your Appointment</h2>
            <p className="text-xl text-green-50 mb-8 max-w-2xl mx-auto">
              Get expert medical consultation from our experienced specialists. 
              Book your appointment through WhatsApp or call us directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-white/10 rounded-lg p-6">
                <Pill className="w-8 h-8 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Emergency Services</h3>
                <p className="text-green-50 text-sm">Available 24/7 for urgent care</p>
                <p className="font-semibold mt-2">Call: 9741902403</p>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Eye className="w-8 h-8 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">OPD Consultations</h3>
                <p className="text-green-50 text-sm">Schedule your specialist visit</p>
                <p className="font-semibold mt-2">WhatsApp Booking</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}