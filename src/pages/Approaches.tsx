import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SectionTitle from '@/components/SectionTitle';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Approaches: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-12">
        <section className="container-custom">
          <SectionTitle title={t('fields.title')} />
          <div className="max-w-4xl mx-auto text-gray-700">
            <p className="mb-4">{t('fields.content')}</p>
            <ul className="list-disc pl-5 space-y-2 mb-8">
              <li>{t('fields.scope')}</li>
              <li>{t('approach.educate_train')}</li>
              <li>{t('approach.fight_disturbances')}</li>
              <li>{t('approach.support_vulnerable')}</li>
              <li>{t('approach.accompany_organizations')}</li>
              <li>{t('approach.advocate_human_rights')}</li>
            </ul>
            <div className="flex justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/contact" className="btn-primary">
                  {t('nav.contact')}
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Approaches;


