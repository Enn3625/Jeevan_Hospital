import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  FileText, 
  CreditCard, 
  Clock, 
  Users, 
  Shield, 
  CheckCircle,
  AlertTriangle,
  Phone,
  UserPlus,
  Building,
  Info
} from 'lucide-react';

export function PatientInfoPage() {
  const admissionProcess = [
    {
      step: '1',
      title: 'Registration',
      description: 'Complete patient registration with required documents',
      details: ['Valid ID proof', 'Address proof', 'Medical history if any', 'Emergency contact details']
    },
    {
      step: '2',
      title: 'Medical Assessment',
      description: 'Initial medical evaluation by our medical team',
      details: ['Vital signs check', 'Medical history review', 'Symptom assessment', 'Preliminary diagnosis']
    },
    {
      step: '3',
      title: 'Admission',
      description: 'Room allocation and admission completion',
      details: ['Room assignment', 'Admission formalities', 'Insurance verification', 'Treatment plan discussion']
    }
  ];

  const emergencyProcess = [
    {
      step: '1',
      title: 'Immediate Care',
      description: 'Immediate medical attention for emergency cases',
      icon: AlertTriangle
    },
    {
      step: '2',
      title: 'Stabilization',
      description: 'Patient stabilization and emergency treatment',
      icon: Shield
    },
    {
      step: '3',
      title: 'Documentation',
      description: 'Complete documentation after stabilization',
      icon: FileText
    }
  ];

  const insuranceCompanies = [
    'State Bank of India Insurance',
    'ICICI Lombard',
    'Bajaj Allianz',
    'Star Health Insurance',
    'Apollo Munich Health Insurance',
    'Max Bupa Health Insurance',
    'Reliance General Insurance',
    'HDFC ERGO Health Insurance',
    'Oriental Insurance Company',
    'National Insurance Company',
    'New India Assurance',
    'United India Insurance',
    'Government Employee Insurance Scheme (GEIS)',
    'ESI (Employee State Insurance)',
    'CGHS (Central Government Health Scheme)',
    'Karnataka State Government Employees Insurance'
  ];

  const visitorGuidelines = [
    { rule: 'Visiting hours: 10:00 AM - 12:00 PM & 4:00 PM - 7:00 PM', icon: Clock },
    { rule: 'Maximum 2 visitors allowed per patient at a time', icon: Users },
    { rule: 'Children below 12 years not allowed in ICU/CCU', icon: UserPlus },
    { rule: 'Mobile phones on silent mode inside hospital premises', icon: Phone },
    { rule: 'No outside food allowed for patients', icon: AlertTriangle },
    { rule: 'Smoking and alcohol strictly prohibited', icon: Shield }
  ];

  const requiredDocuments = {
    general: [
      'Government issued photo ID (Aadhar/Passport/Driving License)',
      'Address proof',
      'Insurance card (if applicable)',
      'Previous medical records',
      'Referral letter from doctor (if any)'
    ],
    emergency: [
      'Any available ID proof',
      'Insurance documents (if available)',
      'Medical records can be completed later'
    ]
  };

  return (
    <div className="min-h-screen py-8">
      {/* Hero Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-white/20 text-white mb-4">Patient Information</Badge>
            <h1 className="text-4xl font-bold mb-6">Patient Care Guidelines</h1>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              Important information for patients and visitors to ensure a smooth 
              healthcare experience at Jeevan Hospital.
            </p>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">General Admission Process</h2>
            <p className="text-lg text-gray-600">Step-by-step guide for planned admissions</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {admissionProcess.map((step, index) => (
              <Card key={index} className="relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mr-4 font-bold">
                      {step.step}
                    </div>
                    <h3 className="font-semibold text-lg">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Admission */}
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Emergency Admission</h2>
            <p className="text-lg text-gray-600">Priority care for medical emergencies</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {emergencyProcess.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <Card key={index} className="border-red-200">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-red-600" />
                    </div>
                    <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                      {step.step}
                    </div>
                    <h3 className="font-semibold mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Button className="bg-red-600 hover:bg-red-700">
              <Phone className="w-4 h-4 mr-2" />
              Emergency: 9741902403
            </Button>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Required Documents</h2>
            <p className="text-lg text-gray-600">Documents needed for admission</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <FileText className="w-8 h-8 text-primary mr-3" />
                  <h3 className="font-semibold text-xl">General Admission</h3>
                </div>
                <ul className="space-y-3">
                  {requiredDocuments.general.map((doc, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{doc}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="border-red-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <AlertTriangle className="w-8 h-8 text-red-600 mr-3" />
                  <h3 className="font-semibold text-xl">Emergency Admission</h3>
                </div>
                <ul className="space-y-3">
                  {requiredDocuments.emergency.map((doc, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{doc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 p-3 bg-red-50 rounded-lg">
                  <p className="text-sm text-red-800">
                    <Info className="w-4 h-4 inline mr-1" />
                    Documentation can be completed after patient stabilization
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Insurance Empanelment */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Insurance Empanelment</h2>
            <p className="text-lg text-gray-600">We accept cashless treatment for the following insurance providers</p>
          </div>
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <CreditCard className="w-8 h-8 text-primary mr-3" />
                <h3 className="font-semibold text-xl">Empaneled Insurance Companies</h3>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                {insuranceCompanies.map((company, index) => (
                  <div key={index} className="flex items-center p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    <span className="text-sm">{company}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <Info className="w-4 h-4 inline mr-1" />
                  Please verify your insurance coverage and bring your insurance card for cashless treatment. 
                  For insurance-related queries, contact our insurance desk.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Visitor Guidelines */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Visitor Guidelines</h2>
            <p className="text-lg text-gray-600">Important rules for visitors to ensure patient comfort and safety</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visitorGuidelines.map((guideline, index) => {
              const IconComponent = guideline.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <p className="text-gray-600">{guideline.rule}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">Need Help?</h2>
            <p className="text-xl text-green-50 mb-8">
              Our patient relations team is here to assist you with any queries or concerns.
            </p>
            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="bg-white/10 rounded-lg p-6">
                <Phone className="w-8 h-8 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Contact Us</h3>
                <p>9741902403</p>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Building className="w-8 h-8 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Information Desk</h3>
                <p>Ground Floor Lobby</p>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Users className="w-8 h-8 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Patient Relations</h3>
                <p>Available 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}