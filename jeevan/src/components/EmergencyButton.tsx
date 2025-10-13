import { useState } from 'react';
import { Button } from './ui/button';
import { Phone, MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function EmergencyButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const handleEmergencyCall = () => {
    window.open('tel:9741902403', '_self');
  };

  const handleWhatsApp = () => {
    window.open(
      'https://wa.me/919741902403?text=Hello, I need medical assistance',
      '_blank'
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mb-3 space-y-2"
          >
            <Button
              onClick={handleEmergencyCall}
              className="w-full bg-red-600 hover:bg-red-700 text-white shadow-lg"
              size="sm"
            >
              <Phone className="w-4 h-4 mr-2" />
              Emergency Call
            </Button>
            <Button
              onClick={handleWhatsApp}
              className="w-full bg-green-600 hover:bg-green-700 text-white shadow-lg"
              size="sm"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        onClick={toggleExpanded}
        className={`w-14 h-14 rounded-full shadow-lg transition-all ${
          isExpanded
            ? 'bg-gray-600 hover:bg-gray-700'
            : 'bg-red-600 hover:bg-red-700 animate-pulse'
        }`}
      >
        {isExpanded ? <X className="w-6 h-6" /> : <Phone className="w-6 h-6" />}
      </Button>
    </div>
  );
}
