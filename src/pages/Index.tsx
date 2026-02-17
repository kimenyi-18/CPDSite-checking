
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import PostEvent from '@/components/PostEvent';
import SectionTitle from '@/components/SectionTitle';
import ContactInfo from '@/components/ContactInfo';
import TeamMember from '@/components/TeamMember';
import AchievementCard from '@/components/AchievementCard';
import DonationSection from '@/components/DonationSection';
import Partners from '@/components/Partners';
import ReportsSection from './ReportsSection';
import { motion } from 'framer-motion';
import { Globe, Users, Book, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";
import { cn } from '@/lib/utils';

const Index = () => {
  const { t } = useLanguage();

  const teamMembers = [
    {
      name: "MONSIEUR JACQUES NTIBARIKURE",
      role: "Coordinateur Général",
      imageUrl: "https://static.wixstatic.com/media/88ee31_4ea2559eb96746cf89e185bd34328b93~mv2.jpg/v1/crop/x_0,y_12,w_1168,h_1179/fill/w_624,h_630,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Jacques-Site-Web_edited.jpg"
    },
    {
      name: "MADAME NANCY ROY",
      role: "Membre volontaire auprès des personnes âgées.",
      imageUrl: "https://static.wixstatic.com/media/88ee31_7f95537f2e394b0894de9c610f20b409~mv2.jpeg/v1/crop/x_0,y_107,w_976,h_867/fill/w_710,h_630,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image%20site%20cpd%20canda.jpeg"
    },
    {
      name: "MADAME GORETTE KONYOLA",
      role: "Membre volontaire",
      imageUrl: "https://static.wixstatic.com/media/88ee31_f794c2a47edb4d3fa546bffaf3cbaeeb~mv2.jpg/v1/fill/w_631,h_552,al_c,q_80,enc_avif,quality_auto/Goreth-site-Jacques_edited_edited.jpg"
    },

    {
      name: "MADAME DIANE GOSSAN",
      role: "Présidente du conseil d'administration",
      imageUrl: "https://static.wixstatic.com/media/88ee31_ef8f7c1434624f9e8713836c5a9ea10b~mv2.jpeg/v1/fill/w_720,h_630,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202020-07-16%20at%2011_13_47_jp.jpeg"
    },
    {
      name: "MONSIEUR PIERRE NIYONKURU",
      role: "Directeur Administratif et chargé de la communication",
      imageUrl: "https://static.wixstatic.com/media/88ee31_8be619dbbe20443e877b6907e7c496c7~mv2.jpeg/v1/crop/x_0,y_0,w_640,h_560/fill/w_734,h_639,al_c,lg_1,q_85,enc_avif,quality_auto/WhatsApp%20Image%202020-07-16%20at%2011_14_51_jp.jpeg"
    },
    {
      name: "MADAME ROSE CHOUNMELE",
      role: "Membre responsable de la pôle thématique d'Action sociale",
      imageUrl: "https://static.wixstatic.com/media/88ee31_ec91c9433a3748cd8460d1129b75d093~mv2.jpeg/v1/crop/x_0,y_160,w_1200,h_1050/fill/w_720,h_630,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Rose1.jpeg"
    },
    {
      name: "MONSIEUR ADOLPHE GATORE ND",
      role: "Membre responsable adjoint de la pôle thématique d'Action sociale",
      imageUrl: "https://static.wixstatic.com/media/88ee31_088b1c596ad749999deac6de2ad3a114~mv2.jpeg/v1/crop/x_0,y_275,w_1200,h_1050/fill/w_720,h_630,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Photo-Adolphe.jpeg"
    },
    {
      name: "MONSIEUR JEAN PIERRE NGANYIRA",
      role: "En charge  des projets et de la mobilisation des ressources",
      imageUrl: "https://static.wixstatic.com/media/88ee31_65560d2380ed4539a55fb3d2d983a61f~mv2.jpeg/v1/crop/x_0,y_90,w_720,h_630/fill/w_720,h_630,al_c,q_85,enc_avif,quality_auto/Jean-Pierre.jpeg"
    },
    {
      name: "Mr Pierre claver",
      role: "secrétaire général",
      imageUrl: "/mr_Pierre Claver.jpeg"
    },
    {
      name: "Madame Annie Kavugho",
      role: "Conseil d'administration",
      imageUrl: "/madame.jpeg"
    },
    {
      name: "MADAME NANCY CÔTÉ",
      role: "Conseil d'administration",
      imageUrl: "https://static.wixstatic.com/media/88ee31_19cdb02a60b44a1689de0dace4542c14~mv2.jpeg/v1/crop/x_66,y_0,w_636,h_650/fill/w_617,h_630,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Nancy%20C%C3%B4t%C3%A9-Gimp.jpeg"
    }
  ];

  const goalImages = [
    {
      url: "https://static.wixstatic.com/media/88ee31_adfe032a47704a5a85f5488564b72702~mv2.jpg/v1/crop/x_0,y_106,w_1919,h_1133/fill/w_1035,h_611,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/people-3140100_1920.jpg",
      alt: "Elderly support"
    },
    {
      url: "https://static.wixstatic.com/media/88ee31_e68b8c93b30e4f8c86cabd1106a5ab42~mv2.jpg/v1/fill/w_459,h_690,al_c,q_80,usm_0.66_1.00_0.01,enc_auto/unsplash-old-woman.jpg"
    },
    {
      url: "https://static.wixstatic.com/media/88ee31_36511b399fad413bb21942bad2234a56~mv2.jpg/v1/fill/w_477,h_690,al_c,q_80,usm_0.66_1.00_0.01,enc_auto/88ee31_36511b399fad413bb21942bad2234a56~mv2.jpg"
    }
  ];

  const eventPosts = [
    {
      id: '5',
      image: '/activeity.jpeg',
      title: {
        en: 'Humanitarian Visit to Goma — Distribution of Clothing, Refreshments and Wishes Exchange with Vulnerable Children',
        fr: 'Geste humanitaire et plaidoyer pour l’éducation des enfants victimes des conflits à Goma en République démocratique du Congo, distribution de vêtements, rafraîchissements et échanges de vœux avec des enfants vulnérables'
      },
      description: {
        en: '',
        fr: ''
      },
      date: {
        en: 'Friday, January 16, 2026',
        fr: 'Vendredi 16 Janvier 2026'
      },
      partnerLogo: '/WhatsApp Image 2026-01-21 at 09.52.17.jpeg'
    },
    {
      id: '1',
      image: '/post01.jpeg',
      title: {
        en: 'Participation in the Commemoration of Burundian Heroes of Independence and Democracy',
        fr: 'Débat sur la paix, les droits humains, en profitant de la participation à la commémoration des héros burundais de l’indépendance et de la démocratie.'
      },
      description: {
        en: 'Join us this Saturday, October 25, 2025, as we honor and commemorate the Burundian Heroes of Independence and Democracy. This important event brings together our community to remember and celebrate those who fought for freedom and democratic values.',
        fr: ''
      },
      date: {
        en: 'Saturday, October 25, 2025',
        fr: 'Samedi 25 Octobre 2025'
      }
    },
    {
      id: '2',
      image: '/post02.jpeg',
      title: {
        en: 'Actions of International Women\'s Rights Day March 8, 2025 - Humanitarian Gesture in Favor of Children and Women Victims of Armed Conflicts in Goma - Democratic Republic of Congo',
        fr: 'Geste humanitaire et plaidoyer pour les droits de l\'Homme et la non-violence, en célébrant la Journée internationale des femmes du 8 mars 2025. (Distribution des non-vivres à Goma en RDC).'
      },
      description: {
        en: '',
        fr: ''
      },
      date: {
        en: 'Saturday, March 8, 2025',
        fr: 'Samedi 8 Mars 2025'
      }
    },
    {
      id: '3',
      image: '/post03.jpeg',
      title: {
        en: 'Actions of Celebration of International Women\'s Rights Day in Quebec – Canada Saturday March 8, 2025',
        fr: 'Le Coordinateur général de CPD rappelle le respect des droits de la femme et de l\'enfant lors de la célébration de la Journée internationale des droits de la femme à Québec – Canada, samedi 8 mars 2025'
      },
      description: {
        en: '',
        fr: ''
      },
      date: {
        en: 'Saturday, March 8, 2025',
        fr: 'Samedi 8 Mars 2025'
      }
    },
    {
      id: '4',
      image: '/foto_famille.jpeg',
      title: {
        en: 'Partnership Agreement Signed with OPPRC Organization',
        fr: 'Photo en famille de CPD et OPPRC qui s\'engagent à collaborer pour contribuer à la construction et à la consolidation de la paix en Afrique, des pays de l\'Afrique centrale des Grands Lacs.'
      },
      description: {
        en: 'In order to strengthen the partnership with civil society organizations that work in favor of peace and youth, CPD has signed a partnership agreement with the OPPRC organization.',
        fr: ''
      },
      date: {
        en: '',
        fr: ''
      }
    },
    {
      id: '6',
      image: '/partenairRDC4.jpeg',
      title: {
        en: 'Fight against sexual harassment in schools and prevention of early marriages in the mid and high plateaus of Uvira',
        fr: 'Lutte contre le harcèlement sexuel en milieu scolaire et prévention des mariages précoces dans les moyens et hauts plateaux d’Uvira'
      },
      description: {
        en: 'Lutte contre le harcèlement sexuel en milieu scolaire et prévention des mariages précoces dans les moyens et hauts plateaux d’Uvira',
        fr: 'Lutte contre le harcèlement sexuel en milieu scolaire et prévention des mariages précoces dans les moyens et hauts plateaux d’Uvira'
      },
      date: {
        en: '',
        fr: ''
      }
    },

  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Post Event Section */}
        <PostEvent events={eventPosts} />

        {/* Presentation Section */}
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <SectionTitle title={t('presentation.title')} />
            <div className="max-w-4xl mx-auto">
              <p className="text-gray-700 mb-6">{t('presentation.content')}</p>
              <p className="text-gray-700 font-medium text-center">{t('presentation.motto')}</p>
            </div>
          </div>
          <div className="flex justify-center item-center py-8">
            <motion.a
              href="/contact"
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('presentation.contact.button')}
            </motion.a>
          </div>
        </section>



        {/* Objectives Section */}
        <section id="objectives" className="section-padding bg-gray-300">
          <div className="container-custom">
            <SectionTitle title={t('objectives.title')} />
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                {t('objectives.subtitle.purpose')}
              </h3>
              {t('objectives.intro') && (
                <p className="text-gray-700 mb-6 whitespace-pre-line">
                  {t('objectives.intro')}
                </p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {goalImages.map((image, index) => (
                  <div key={index} className="rounded-lg overflow-hidden shadow-md">
                    <img src={image.url} alt={image.alt} className="w-full h-48 object-cover" />
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-semibold text-gray-800 mt-2 mb-4 text-center md:text-left">
                {t('objectives.subtitle.goals')}
              </h3>

              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-3 mt-1">
                    <span className="text-primary-foreground font-bold text-xs">1</span>
                  </div>
                  <p className="text-gray-700">{t('objectives.1')}</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-3 mt-1">
                    <span className="text-primary-foreground font-bold text-xs">2</span>
                  </div>
                  <p className="text-gray-700">{t('objectives.2')}</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-3 mt-1">
                    <span className="text-primary-foreground font-bold text-xs">3</span>
                  </div>
                  <p className="text-gray-700">{t('objectives.3')}</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-3 mt-1">
                    <span className="text-primary-foreground font-bold text-xs">4</span>
                  </div>
                  <p className="text-gray-700">{t('objectives.4')}</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-3 mt-1">
                    <span className="text-primary-foreground font-bold text-xs">5</span>
                  </div>
                  <p className="text-gray-700">{t('objectives.5')}</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-3 mt-1">
                    <span className="text-primary-foreground font-bold text-xs">6</span>
                  </div>
                  <p className="text-gray-700">{t('objectives.6')}</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-3 mt-1">
                    <span className="text-primary-foreground font-bold text-xs">7</span>
                  </div>
                  <p className="text-gray-700">{t('objectives.7')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="section-padding bg-primary/5">
          <div className="container-custom">
            <SectionTitle title={t('mission.title')} />
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xl text-gray-700 font-medium">{t('mission.content')}</p>
            </div>
          </div>
        </section>

        {/* Fields of Action Section */}
        <section id="approaches" className="section-padding bg-secondary-foreground">
          <div className="container-custom">
            <SectionTitle title={t('fields.title')} titleClassName="text-white" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1531266752426-aad472b7bbf4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
                  alt="World Map"
                  className="rounded-lg shadow-lg w-full h-auto"
                />
              </div>
              <div>
                <p className="text-gray-400 mb-4">{t('fields.content')}</p>
                <ul className="text-gray-400 space-y-2 list-disc pl-5">
                  <li>{t('fields.scope')}</li>
                  <li>{t('approach.educate_train')}</li>
                  <li>{t('approach.fight_disturbances')}</li>
                  <li>{t('approach.support_vulnerable')}</li>
                  <li>{t('approach.accompany_organizations')}</li>
                  <li>{t('approach.advocate_human_rights')}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="section-padding bg-gray-50 py-20">
          <div className="container-custom">
            <SectionTitle title={t('team.title')} />
            <div className="mt-10 max-w-7xl mx-auto px-4">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-2 md:-ml-4">
                  {teamMembers.map((member, index) => (
                    <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                      <TeamMember
                        name={member.name}
                        role={member.role}
                        imageUrl={member.imageUrl}
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="flex justify-center mt-8 gap-4">
                  <CarouselPrevious className="relative static transform-none border-primary bg-white text-primary hover:bg-primary hover:text-white" />
                  <CarouselNext className="relative static transform-none border-primary bg-white text-primary hover:bg-primary hover:text-white" />
                </div>
              </Carousel>
            </div>
          </div>
        </section>

        {/* Partners Section - NEW */}
        <Partners />

        {/* Achievements Section */}
        <section id="achievements" className="section-padding bg-gray-400">
          <div className="container-custom">
            <SectionTitle title={t('achievements.title')} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AchievementCard text={t('achievements.1')} index={1} icon="users" />
              <AchievementCard text={t('achievements.2')} index={2} icon="users" />
              <AchievementCard text={t('achievements.3')} index={3} icon="book" />
              <AchievementCard text={t('achievements.4')} index={4} icon="globe" />
              <AchievementCard text={t('achievements.5')} index={5} icon="book" />
              <AchievementCard text={t('achievements.6')} index={6} icon="users" />
              <AchievementCard text={t('achievements.7')} index={7} icon="globe" />
            </div>
          </div>
        </section>

        <section>


        </section>
        {/* Activities Section - New Section */}
        <section id="activities" className="section-padding bg-gray-50">
          <div className="container-custom">
            <SectionTitle title={t('activities.title')} />
            <div className="max-w-4xl mx-auto">
              <p className="text-gray-700 mb-6 font-medium">{t('activities.intro')}</p>
              <div className="space-y-6">
                {/* Activity A: Benevolence */}
                <div>
                  <h4 className="text-lg font-semibold mb-2">{t('activities.a.title')}</h4>
                  <p className="text-gray-700">{t('activities.a.content')}</p>
                </div>

                {/* Activity B: Peace Education */}
                <div>
                  <h4 className="text-lg font-semibold mb-2">{t('activities.b.title')}</h4>
                  <ul className="text-gray-700 space-y-2 list-disc pl-5">
                    <li>{t('activities.b.bullet1')}</li>
                    <li>{t('activities.b.bullet2')}</li>
                    <li>{t('activities.b.bullet3')}</li>
                  </ul>
                  <p className="text-gray-700 mt-4">{t('activities.b.content')}</p>
                </div>

                {/* Activity C: Youth and Women Support */}
                <div>
                  <h4 className="text-lg font-semibold mb-2">{t('activities.c.title')}</h4>
                  <ul className="text-gray-700 space-y-2 list-disc pl-5">
                    <li>{t('activities.c.bullet1')}</li>
                  </ul>
                  <p className="text-gray-700 mt-4">{t('activities.c.content1')}</p>
                  <ul className="text-gray-700 space-y-2 list-disc pl-5">
                    <li>{t('activities.c.bullet2')}</li>
                  </ul>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Information Sections */}
        <section id="information" className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>


                <SectionTitle title={t('peace.title')} />
                <div className="mb-8">
                  <p className="text-gray-700 mb-4">{t('peace.content')}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <img
                      src="https://www.international-alert.org/wp-content/uploads/2021/07/Peace-Education-Formal-Schools-People-Chain-EN-2020-social-share.png"
                      alt="Peace Education"
                      className="rounded-lg shadow-md w-full h-48 object-cover"
                    />
                    <img
                      src="https://th.bing.com/th/id/R.08ef8766602b66a20a079e829de14833?rik=ewncvWzZddY29Q&riu=http%3a%2f%2f4.bp.blogspot.com%2f_KS9Ape0NjwY%2fTUIT0qbhKII%2fAAAAAAAABSE%2fK937ij7N_tQ%2fs1600%2fPAZ4.jpg&ehk=ADERVsnK43xD0drYGRnqdAu6RPzuAKFD61aTjSrQidk%3d&risl=&pid=ImgRaw&r=0"
                      alt="Non-violence Education"
                      className="rounded-lg shadow-md w-full h-48 object-cover"
                    />
                  </div>
                </div>
              </div>

              <div>
                <SectionTitle title={t('training.title')} />
                <div className="mb-8">
                  <p className="text-gray-700 mb-4">{t('training.content')}</p>
                  <div className="mt-4">
                    <img
                      src="https://images.unsplash.com/photo-1588702547919-26089e690ecc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
                      alt="ICT Training"
                      className="rounded-lg shadow-md w-full h-48 object-cover"
                    />
                  </div>
                </div>



                <SectionTitle title={t('volunteer.title')} />
                <p className="text-gray-700 mb-8">{t('volunteer.content')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact and News Section */}
        <section className="section-padding bg-gray-500">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <ContactInfo />

              <div className="bg-white shadow-md rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-6 text-center text-gray-800">
                  {t('news.title')}
                </h3>
                <p className="text-gray-700">{t('news.content')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Reports Section - Using our new component */}
        <ReportsSection />

        {/* Donation Section */}
        <DonationSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
