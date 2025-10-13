import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { DepartmentsPage } from './components/DepartmentsPage';
import { DoctorsPage } from './components/DoctorsPage';
import { ServicesPage } from './components/ServicesPage';
import { PatientInfoPage } from './components/PatientInfoPage';
import { ContactPage } from './components/ContactPage';
import { EmergencyButton } from './components/EmergencyButton';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    // Scroll to top when changing pages
    window.scrollTo(0, 0);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={handlePageChange} />;
      case 'about':
        return <AboutPage />;
      case 'departments':
        return <DepartmentsPage />;
      case 'doctors':
        return <DoctorsPage />;
      case 'services':
        return <ServicesPage />;
      case 'patient-info':
        return <PatientInfoPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage={currentPage} onPageChange={handlePageChange} />
      <main>{renderCurrentPage()}</main>
      <EmergencyButton />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Hospital Info */}
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-bold">JH</span>
                </div>
                <div>
                  <h3 className="font-bold">Jeevan Hospital</h3>
                  <p className="text-sm text-gray-400">Chikballapur</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                50-bedded multispecialty hospital providing quality healthcare services since 2012.
              </p>
              <div className="text-sm text-gray-400">
                <p>Shidlaghatta Circle, BB Road</p>
                <p>Chikkaballapur, Karnataka 562101</p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button 
                    onClick={() => handlePageChange('about')}
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handlePageChange('departments')}
                    className="hover:text-white transition-colors"
                  >
                    Departments
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handlePageChange('doctors')}
                    className="hover:text-white transition-colors"
                  >
                    Our Doctors
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handlePageChange('services')}
                    className="hover:text-white transition-colors"
                  >
                    Services
                  </button>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>24/7 Emergency</li>
                <li>Laboratory</li>
                <li>X-Ray & CT Scan</li>
                <li>Pharmacy</li>
                <li>Ambulance</li>
                <li>OPD Consultations</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Emergency: 9741902403</p>
                <p>Email: jeevanhospitalcbp1@gmail.com</p>
                <p>WhatsApp: Available</p>
              </div>
              <div className="mt-4">
                <h5 className="font-medium mb-2">Emergency Hours</h5>
                <p className="text-sm text-red-400">24/7 - Always Open</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-sm text-gray-400 mb-4 md:mb-0">
                <p>&copy; 2024 Jeevan Hospital, Chikballapur. All rights reserved.</p>
              </div>
              <div className="flex space-x-6 text-sm text-gray-400">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Medical Disclaimer</a>
              </div>
            </div>
            <div className="text-center mt-4">
              <p className="text-xs text-gray-500">
                This website is for informational purposes only and does not constitute medical advice. 
                Always consult with qualified healthcare professionals for medical concerns.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}