import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import Autoplay from 'embla-carousel-autoplay';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

interface EventPost {
  id: string;
  image: string;
  title: {
    en: string;
    fr: string;
  };
  description: {
    en: string;
    fr: string;
  };
  date: {
    en: string;
    fr: string;
  };
  partnerLogo?: string;
}

interface PostEventProps {
  events: EventPost[];
}

const PostEvent: React.FC<PostEventProps> = ({ events }) => {
  const { t, language } = useLanguage();
  const [api, setApi] = useState<any>(null);
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());
  const [needsReadMore, setNeedsReadMore] = useState<Set<string>>(new Set());
  const contentRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const plugin = useRef(
    Autoplay({ delay: 10000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  useEffect(() => {
    if (!api) {
      return;
    }
  }, [api]);

  useEffect(() => {
    // Check if content exceeds 4 lines
    const checkContentHeight = () => {
      const newNeedsReadMore = new Set<string>();
      Object.keys(contentRefs.current).forEach((eventId) => {
        const element = contentRefs.current[eventId];
        if (element && element.textContent) {
          // Remove line-clamp temporarily to measure
          const hasLineClamp = element.classList.contains('line-clamp-4');
          if (hasLineClamp) {
            element.classList.remove('line-clamp-4');
          }
          
          // Get computed styles
          const computedStyle = window.getComputedStyle(element);
          const lineHeight = parseFloat(computedStyle.lineHeight) || 20;
          const fontSize = parseFloat(computedStyle.fontSize) || 14;
          const actualLineHeight = lineHeight || fontSize * 1.5;
          
          // Calculate max height for 4 lines
          const maxHeight = actualLineHeight * 4;
          const actualHeight = element.scrollHeight;
          
          // Restore line-clamp if it was there
          if (hasLineClamp) {
            element.classList.add('line-clamp-4');
          }
          
          // Add small buffer to account for rounding
          if (actualHeight > maxHeight + 2) {
            newNeedsReadMore.add(eventId);
          }
        }
      });
      setNeedsReadMore(newNeedsReadMore);
    };

    // Check after content is rendered with multiple attempts
    const timer1 = setTimeout(checkContentHeight, 100);
    const timer2 = setTimeout(checkContentHeight, 300);
    const timer3 = setTimeout(checkContentHeight, 600);
    window.addEventListener('resize', checkContentHeight);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      window.removeEventListener('resize', checkContentHeight);
    };
  }, [events, language]);

  const toggleExpand = (eventId: string) => {
    setExpandedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(eventId)) {
        newSet.delete(eventId);
      } else {
        newSet.add(eventId);
      }
      return newSet;
    });
  };

  const isExpanded = (eventId: string) => expandedCards.has(eventId);
  const shouldShowReadMore = (eventId: string) => needsReadMore.has(eventId);

  const getDescription = (event: EventPost) => {
    return language === 'fr' ? event.description.fr : event.description.en;
  };

  const getTitle = (event: EventPost) => {
    return language === 'fr' ? event.title.fr : event.title.en;
  };

  return (
    <section id="events" className="bg-gray-50 py-16 md:py-24">
      <div className="container-custom">
        <SectionTitle title={t('events.title')} />
        
        <Carousel
          setApi={setApi}
          plugins={[plugin.current]}
          opts={{
            align: "start",
            loop: true,
            draggable: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {events.map((event, index) => {
              const description = getDescription(event);
              const title = getTitle(event);
              const isCardExpanded = isExpanded(event.id);
              const hasDescription = description && description.trim().length > 0;
              
              return (
                <CarouselItem key={event.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col"
                    whileHover={{ y: -5 }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <motion.img
                        src={event.image}
                        alt={title}
                        className="w-full h-full object-cover object-top"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center text-primary mb-3">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="text-sm font-semibold">
                          {language === 'fr' ? event.date.fr : event.date.en}
                        </span>
                      </div>
                      {event.partnerLogo && (
                        <div className="mb-3 flex items-center">
                          <span className="text-sm text-gray-500 mr-2">
                            {t('events.contributed_by')}:
                          </span>
                          <img
                            src={event.partnerLogo}
                            alt="Partner logo"
                            className="h-8 w-auto object-contain"
                          />
                        </div>
                      )}
                      <h3 className="text-xl font-bold mb-3 text-gray-800 leading-tight capitalize">
                        {title}
                      </h3>
                      {hasDescription && (
                        <div className="flex-grow">
                          <div 
                            ref={(el) => { 
                              if (el) {
                                contentRefs.current[event.id] = el;
                              }
                            }}
                            className={`text-gray-600 text-sm leading-relaxed ${
                              !isCardExpanded && shouldShowReadMore(event.id) 
                                ? 'line-clamp-4' 
                                : ''
                            }`}
                          >
                            {description}
                          </div>
                          {shouldShowReadMore(event.id) && (
                            <button
                              onClick={() => toggleExpand(event.id)}
                              className="mt-3 text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1 transition-colors cursor-pointer"
                              type="button"
                            >
                              {isCardExpanded ? (
                                <>
                                  {t('events.readLess')}
                                  <ChevronDown className="w-4 h-4 rotate-180 transition-transform" />
                                </>
                              ) : (
                                <>
                                  {t('events.readMore')}
                                  <ChevronDown className="w-4 h-4 transition-transform" />
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default PostEvent;
