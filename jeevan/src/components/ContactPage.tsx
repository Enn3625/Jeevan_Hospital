import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Car,
  Stethoscope,
  Send,
  QrCode,
  Building
} from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission - placeholder
    console.log('Form submitted:', formData);
    alert('Thank you for your message. We will get back to you soon!');
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: [
        'Shidlaghatta Circle, BB Road',
        'Chikkaballapur, Karnataka 562101',
        'Near Government Hospital'
      ],
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Phone,
      title: 'Phone Numbers',
      details: [
        'Emergency: 9741902403',
        'General Enquiry: 9741902403',
        'Appointment Booking: 9741902403'
      ],
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      icon: Mail,
      title: 'Email',
      details: [
        'jeevanhospitalcbp1@gmail.com',
        'General Inquiries',
        'Patient Support'
      ],
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ];

  const operatingHours = [
    { service: 'Emergency Services', hours: '24/7 - Always Available', urgent: true },
    { service: 'OPD Consultations', hours: '8:00 AM - 8:00 PM', urgent: false },
    { service: 'Laboratory Services', hours: '24/7 - Always Available', urgent: true },
    { service: 'Pharmacy', hours: '24/7 - Always Available', urgent: true },
    { service: 'X-Ray & CT Scan', hours: '24/7 - Always Available', urgent: true },
    { service: 'Administrative Office', hours: '9:00 AM - 6:00 PM', urgent: false }
  ];

  return (
    <div className="min-h-screen py-8">
      {/* Hero Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-white/20 text-white mb-4">Contact Information</Badge>
            <h1 className="text-4xl font-bold mb-6">Get in Touch</h1>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              We're here to help you 24/7. Contact us for emergencies, appointments, 
              or any healthcare-related queries.
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Contact Banner */}
      <section className="py-6 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <Stethoscope className="w-8 h-8 mr-3" />
              <div>
                <h3 className="font-semibold">24/7 Emergency Services</h3>
                <p className="text-red-100">For immediate medical attention</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="bg-white text-red-600 hover:bg-red-50">
                <Phone className="w-4 h-4 mr-2" />
                Call: 9741902403
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-red-600">
                <Car className="w-4 h-4 mr-2" />
                Ambulance
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-lg text-gray-600">Multiple ways to reach us for your convenience</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 ${info.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <IconComponent className={`w-8 h-8 ${info.color}`} />
                    </div>
                    <h3 className="font-semibold text-lg mb-3">{info.title}</h3>
                    <div className="space-y-2">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className={`${detailIndex === 0 ? 'font-medium' : 'text-gray-600'} text-sm`}>
                          {detail}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Operating Hours */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Operating Hours</h2>
            <p className="text-lg text-gray-600">Service availability throughout the week</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {operatingHours.map((schedule, index) => (
              <Card key={index} className={schedule.urgent ? 'border-red-200 bg-red-50' : ''}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Clock className={`w-5 h-5 mr-3 ${schedule.urgent ? 'text-red-600' : 'text-primary'}`} />
                      <span className="font-medium">{schedule.service}</span>
                    </div>
                    <div className="text-right">
                      <span className={`font-semibold ${schedule.urgent ? 'text-red-600' : 'text-gray-900'}`}>
                        {schedule.hours}
                      </span>
                      {schedule.urgent && (
                        <Badge className="ml-2 bg-red-600 text-white">24/7</Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and WhatsApp */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <Card>
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number *</label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email Address</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Message *</label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="How can we help you?"
                        rows={4}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* WhatsApp Booking */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Quick Appointment Booking</h2>
              <Card className="mb-6">
                <CardContent className="p-6">
                  <div className="text-center">
                    <MessageCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">WhatsApp Appointment</h3>
                    <p className="text-gray-600 mb-6">
                      Book your appointment quickly through WhatsApp. Send us your preferred 
                      date, time, and department for consultation.
                    </p>
                    <Button className="bg-green-600 hover:bg-green-700 mb-4">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat on WhatsApp
                    </Button>
                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-600 mb-2">Or scan the QR code below:</p>
                      <div className="w-32 h-32 bg-gray-200 rounded-lg mx-auto flex items-center justify-center">
                        <QrCode className="w-16 h-16 text-gray-400" />
                      </div>
                      <p className="text-xs text-gray-500 mt-2">WhatsApp QR Code (To be updated)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">What to include in your message:</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2 mt-2"></div>
                      Your full name and phone number
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2 mt-2"></div>
                      Preferred appointment date and time
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2 mt-2"></div>
                      Department or doctor you want to consult
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2 mt-2"></div>
                      Brief description of your concern
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Find Us</h2>
            <p className="text-lg text-gray-600">Located at Shidlaghatta Circle, BB Road, Chikkaballapur</p>
          </div>
          <Card>
            <CardContent className="p-6">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Location Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-primary mr-3 mt-0.5" />
                      <div>
                        <p className="font-medium">Jeevan Hospital</p>
                        <p className="text-gray-600">Shidlaghatta Circle, BB Road</p>
                        <p className="text-gray-600">Chikkaballapur, Karnataka 562101</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Building className="w-5 h-5 text-primary mr-3" />
                      <span className="text-gray-600">Near Government Hospital</span>
                    </div>
                  </div>
                  <div className="mt-6">
                    <h4 className="font-medium mb-2">Directions:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Located on the main BB Road</li>
                      <li>• Easily accessible by bus and auto-rickshaw</li>
                      <li>• Ample parking space available</li>
                      <li>• Well-connected to major areas of Chikkaballapur</li>
                    </ul>
                  </div>
                </div>
                <div>
                  <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Google Maps Integration</p>
                      <p className="text-sm text-gray-400">(To be updated with actual map)</p>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    <MapPin className="w-4 h-4 mr-2" />
                    View on Google Maps
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}