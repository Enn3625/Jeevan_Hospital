import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Clock, 
  Phone, 
  MessageCircle, 
  GraduationCap,
  Award,
  Calendar
} from 'lucide-react';

export function DoctorsPage() {
  const doctorCategories = [
    {
      category: 'Emergency & Critical Care',
      doctors: [
        {
          name: 'Dr. [Name]',
          specialty: 'Emergency Medicine',
          qualification: 'MBBS, MD (Emergency Medicine)',
          experience: 'X+ Years',
          availability: '24/7 Emergency',
          timing: 'On-call',
          languages: ['English', 'Kannada', 'Hindi']
        },
        {
          name: 'Dr. [Name]',
          specialty: 'Anaesthesiology',
          qualification: 'MBBS, MD (Anaesthesiology)',
          experience: 'X+ Years',
          availability: '24/7 Emergency',
          timing: 'On-call',
          languages: ['English', 'Kannada']
        }
      ]
    },
    {
      category: 'Surgical Specialties',
      doctors: [
        {
          name: 'Dr. [Name]',
          specialty: 'General Surgery',
          qualification: 'MBBS, MS (General Surgery)',
          experience: 'X+ Years',
          availability: 'Daily',
          timing: '9:00 AM - 2:00 PM',
          languages: ['English', 'Kannada', 'Hindi']
        },
        {
          name: 'Dr. [Name]',
          specialty: 'Orthopedics',
          qualification: 'MBBS, MS (Orthopedics)',
          experience: 'X+ Years',
          availability: 'Mon, Wed, Fri',
          timing: '10:00 AM - 1:00 PM',
          languages: ['English', 'Kannada']
        }
      ]
    },
    {
      category: 'Medicine & Specialties',
      doctors: [
        {
          name: 'Dr. [Name]',
          specialty: 'General Medicine',
          qualification: 'MBBS, MD (Internal Medicine)',
          experience: 'X+ Years',
          availability: 'Daily',
          timing: '8:00 AM - 12:00 PM',
          languages: ['English', 'Kannada', 'Hindi']
        },
        {
          name: 'Dr. [Name]',
          specialty: 'Cardiology',
          qualification: 'MBBS, MD, DM (Cardiology)',
          experience: 'X+ Years',
          availability: 'Tue, Thu, Sat',
          timing: '2:00 PM - 5:00 PM',
          languages: ['English', 'Kannada']
        },
        {
          name: 'Dr. [Name]',
          specialty: 'Neurology',
          qualification: 'MBBS, MD, DM (Neurology)',
          experience: 'X+ Years',
          availability: 'Mon, Wed',
          timing: '3:00 PM - 6:00 PM',
          languages: ['English', 'Kannada']
        }
      ]
    },
    {
      category: 'Women & Child Care',
      doctors: [
        {
          name: 'Dr. [Name]',
          specialty: 'Obstetrics & Gynaecology',
          qualification: 'MBBS, MD (OBG)',
          experience: 'X+ Years',
          availability: '24/7 Emergency',
          timing: '10:00 AM - 2:00 PM (OPD)',
          languages: ['English', 'Kannada', 'Hindi']
        },
        {
          name: 'Dr. [Name]',
          specialty: 'Paediatrics',
          qualification: 'MBBS, MD (Paediatrics)',
          experience: 'X+ Years',
          availability: 'Daily',
          timing: '9:00 AM - 1:00 PM',
          languages: ['English', 'Kannada']
        }
      ]
    },
    {
      category: 'Other Specialties',
      doctors: [
        {
          name: 'Dr. [Name]',
          specialty: 'ENT',
          qualification: 'MBBS, MS (ENT)',
          experience: 'X+ Years',
          availability: 'Mon, Wed, Fri',
          timing: '11:00 AM - 2:00 PM',
          languages: ['English', 'Kannada']
        },
        {
          name: 'Dr. [Name]',
          specialty: 'Urology',
          qualification: 'MBBS, MS (Urology)',
          experience: 'X+ Years',
          availability: 'Tue, Thu, Sat',
          timing: '10:00 AM - 1:00 PM',
          languages: ['English', 'Kannada']
        },
        {
          name: 'Dr. [Name]',
          specialty: 'Psychiatry',
          qualification: 'MBBS, MD (Psychiatry)',
          experience: 'X+ Years',
          availability: 'Mon, Thu',
          timing: '4:00 PM - 7:00 PM',
          languages: ['English', 'Kannada', 'Hindi']
        },
        {
          name: 'Dr. [Name]',
          specialty: 'Radiology',
          qualification: 'MBBS, MD (Radiology)',
          experience: 'X+ Years',
          availability: '24/7',
          timing: 'On-call',
          languages: ['English', 'Kannada']
        }
      ]
    }
  ];

  const DoctorCard = ({ doctor }: { doctor: any }) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          {/* Placeholder for doctor photo */}
          <div className="w-20 h-20 bg-gray-200 rounded-full flex-shrink-0 flex items-center justify-center">
            <span className="text-gray-500 text-xs">Photo</span>
          </div>
          
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-lg">{doctor.name}</h3>
                <Badge className="mb-2">{doctor.specialty}</Badge>
              </div>
              <Badge 
                variant={doctor.availability.includes('24/7') ? 'destructive' : 'outline'}
                className={doctor.availability.includes('24/7') ? 'bg-red-600' : ''}
              >
                {doctor.availability.includes('24/7') ? '24/7' : 'OPD'}
              </Badge>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex items-center">
                <GraduationCap className="w-4 h-4 mr-2" />
                {doctor.qualification}
              </div>
              <div className="flex items-center">
                <Award className="w-4 h-4 mr-2" />
                {doctor.experience} Experience
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                {doctor.timing}
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {doctor.availability}
              </div>
            </div>
            
            <div className="mb-4">
              <span className="text-sm font-medium">Languages: </span>
              <span className="text-sm text-gray-600">
                {doctor.languages.join(', ')}
              </span>
            </div>
            
            <div className="flex gap-2">
              <Button size="sm" className="flex-1">
                <MessageCircle className="w-4 h-4 mr-1" />
                Book Appointment
              </Button>
              {doctor.availability.includes('24/7') && (
                <Button size="sm" variant="outline" className="border-red-600 text-red-600">
                  <Phone className="w-4 h-4 mr-1" />
                  Emergency
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen py-8">
      {/* Hero Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-white/20 text-white mb-4">Medical Team</Badge>
            <h1 className="text-4xl font-bold mb-6">Our Expert Doctors</h1>
            <p className="text-xl text-green-50 max-w-3xl mx-auto">
              Meet our team of experienced medical professionals dedicated to providing 
              quality healthcare services across all specialties.
            </p>
          </div>
        </div>
      </section>

      {/* Note about profiles */}
      <section className="py-8 bg-yellow-50 border-b border-yellow-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-yellow-800">
              <strong>Note:</strong> Detailed doctor profiles with photos, complete qualifications, 
              and specific timings will be updated soon. For current doctor availability and 
              appointments, please contact us directly.
            </p>
          </div>
        </div>
      </section>

      {/* Doctor Categories */}
      {doctorCategories.map((category, categoryIndex) => (
        <section key={categoryIndex} className={categoryIndex % 2 === 0 ? 'py-16' : 'py-16 bg-gray-50'}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{category.category}</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              {category.doctors.map((doctor, doctorIndex) => (
                <DoctorCard key={doctorIndex} doctor={doctor} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Appointment Guidelines */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6">Appointment Guidelines</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6 text-center">
                <Phone className="w-12 h-12 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Emergency Cases</h3>
                <p className="text-green-50 text-sm mb-4">
                  For medical emergencies, call us immediately. Our emergency doctors are available 24/7.
                </p>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  Call Now: 9741902403
                </Button>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6 text-center">
                <MessageCircle className="w-12 h-12 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">WhatsApp Booking</h3>
                <p className="text-green-50 text-sm mb-4">
                  Book OPD appointments easily through WhatsApp. Send us your preferred date and time.
                </p>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  WhatsApp Us
                </Button>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6 text-center">
                <Clock className="w-12 h-12 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">OPD Timings</h3>
                <p className="text-green-50 text-sm mb-4">
                  Regular OPD consultations are available as per doctor schedules. Please check timings before visiting.
                </p>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  View Timings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}