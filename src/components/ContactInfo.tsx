
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactInfo: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div id="contact" className="bg-white shadow-md rounded-lg p-6">
      <h3 className="text-xl font-semibold mb-6 text-center text-gray-800">
        {t('contact.title')}
      </h3>
      <div className="space-y-6">
        {/* Email Addresses */}
        <div className="flex items-start">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
            <Mail className="text-primary" size={22} />
          </div>
          <div>
            <p className="text-gray-700">{t('contact.email1')}</p>
            <p className="text-gray-700">{t('contact.email2')}</p>
          </div>
        </div>

        {/* Phone Numbers */}
        <div className="flex items-start">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
            <Phone className="text-primary" size={22} />
          </div>
          <div>
            <p className="text-gray-700">{t('contact.phone1')}</p>
            <p className="text-gray-700">{t('contact.phone2')}</p>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
            <MapPin className="text-primary" size={22} />
          </div>
          <div>
            <p className="text-gray-700">{t('contact.address')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
