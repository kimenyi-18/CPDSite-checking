
import React, { useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SectionTitle from '@/components/SectionTitle';
import Autoplay from 'embla-carousel-autoplay';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

const PartnerFapros = () => {
  const { t } = useLanguage();

  const activities = [
    {
      image: "/fapros-activities-2.jpg",
      description: t('partner.fapros.activities.description'),
    },
    {
      image: "/cpd_mpox_sensitization.jpg",
      description: t('partner.fapros.activities.mpox'),
    },
    {
      image: "/partenairRDC4.jpeg",
      description:
        "Lutte contre le harcèlement sexuel en milieu scolaire et prévention des mariages précoces dans les moyens et hauts plateaux d’Uvira",
    },
  ];

  const autoplayPlugin = useRef(
    Autoplay({ delay: 10000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className="py-20 bg-gray-50">
          <div className="container-custom">
            <SectionTitle title={t('partner.fapros.title')} />
            
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
              <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
                 <div className="w-full md:w-1/3 flex-shrink-0">
                    <img 
                      src="/WhatsApp Image 2026-01-21 at 09.52.17.jpeg" 
                      alt="Local Humanitarian Partner" 
                      className="w-full h-auto rounded-lg shadow-sm"
                    />
                 </div>
                 <div className="w-full md:w-2/3">
                    <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line mb-6">
                      {t('partner.fapros.content')}
                    </p>
                    
                    <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                      {t('partner.fapros.activities.title')}
                    </h3>

                    <Carousel
                      plugins={[autoplayPlugin.current]}
                      opts={{
                        align: "start",
                        loop: true,
                        draggable: false,
                      }}
                      className="w-full pb-6"
                    >
                      <CarouselContent>
                        {activities.map((activity, index) => (
                          <CarouselItem
                            key={index}
                            className="md:basis-1/2 lg:basis-1/3"
                          >
                            <div className="w-full flex flex-col">
                              <img
                                src={activity.image}
                                alt={activity.description}
                                className="w-full h-56 object-cover rounded-lg shadow-sm mb-3"
                              />
                              <p className="text-sm text-gray-600 italic">
                                {activity.description}
                              </p>
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </Carousel>
                 </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default PartnerFapros;
