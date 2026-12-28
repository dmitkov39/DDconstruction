const BRAND_NAME = 'D&D Construction';
const SITE_URL = 'https://www.ddconstructiongp.com';

import type { Metadata } from 'next';

import Header from '@/components/common/Header';
import HeroSection from '@/app/homepage/components/HeroSection';
import ClientTypesBanner from '@/app/homepage/components/ClientTypesBanner';
import ServicesOverview from '@/app/homepage/components/ServicesOverview';
import ProjectsPreview from '@/app/homepage/components/ProjectsPreview';
import TrustIndicators from '@/app/homepage/components/TrustIndicators';
import TestimonialsCarousel from '@/app/homepage/components/TestimonialsCarousel';
import Footer from '@/app/homepage/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Изкопни услуги и оформяне на дворове в София | ${BRAND_NAME}`,
  description:
    'Цялостно оформяне на двор в София и региона: изкопи, заравняване, подпорни стени, дренаж, ВиК, настилки и засаждане. Един изпълнител, собствена техника.',
  keywords: [
    'оформяне на двор',
    'преобразяване на двор',
    'озеленяване София',
    'настилки и павета',
    'подпорни стени',
    'засаждане на трева',
    'изкопни услуги',
    'мини багер',
    'изкопни работи',
    'заравняване на терени',
    'почистване на обекти',
    'транспорт на материали',
    'строителни услуги',
    'DD Construction',
    'D&D Construction',
    'изкопни услуги София',
    'изкопни работи Ихтиман',
    'мини багер под наем София',
    'заравняване терен Софийска област',
    'почистване двор София',
    'изкопни дейности Банкя',
    'мини багер Нови хан',
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    title: `Изкопни услуги и оформяне на дворове в София | ${BRAND_NAME}`,
    description:
      'Цялостно преобразяване на двора в София и региона – от първия изкоп до готов двор. Един изпълнител, собствена техника.',
    siteName: BRAND_NAME,
    locale: 'bg_BG',
    images: [{ url: '/assets/images/og-image.png', width: 1200, height: 630, alt: 'D&D Construction' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Изкопни услуги и оформяне на дворове в София | ${BRAND_NAME}`,
    description:
      'Цялостно преобразяване на двора в София и региона – от първия изкоп до готов двор.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

export default function Homepage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: BRAND_NAME,
    alternateName: 'D&D Construction GP',
    url: SITE_URL,
    logo: `${SITE_URL}/assets/images/logo-full.png`,
    image: `${SITE_URL}/assets/images/og-image.png`,
    telephone: '+359878827128',
    email: 'ddconstruction988@gmail.com',
    description:
      'Цялостно преобразяване на двора в София и Софийска област: изкопи, заравняване, подпорни стени, дренаж, ВиК, настилки и засаждане на трева и растения.',
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Софийска област',
      },
      {
        '@type': 'City',
        name: 'София',
      },
      {
        '@type': 'City',
        name: 'Ихтиман',
      },
      {
        '@type': 'City',
        name: 'Банкя',
      },
      {
        '@type': 'City',
        name: 'Нови хан',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      postalCode: '1138',
      addressLocality: 'София',
      addressRegion: 'София-град',
      addressCountry: 'BG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 42.6418455,
      longitude: 23.6162115,
    },
    hasMap: 'https://www.google.com/maps?cid=3088087059006807942',
    sameAs: ['https://www.google.com/maps?cid=3088087059006807942'],
    priceRange: '$$',
    openingHours: 'Mo-Su 07:00-20:00',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '14',
      bestRating: '5',
      worstRating: '1',
    },
    serviceType: [
      'Оформяне на дворове',
      'Настилки и павета',
      'Засаждане на трева и растения',
      'Подпорни стени и дренаж',
      'Изкопни дейности',
      'Почистване на обекти',
      'Заравняване на терени',
      'Транспорт на материали',
      'Канални изкопи',
      'Къртене на бетон',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Строителни услуги',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Цялостно оформяне на двор',
            description: 'Изкопи, заравняване, терасиране, подпорни стени, дренаж, поливна система, настилки и засаждане',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Бетонни и павирани настилки',
            description: 'Настилки и пътеки от бетон и павета за дворове',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Засаждане на трева и растения',
            description: 'Подготовка на почвата, затревяване и засаждане на растения',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Изкопни дейности с мини багер',
            description: 'Изкопни работи за основи, канализация, кабели и ВиК с мини багер Takeuchi TB016',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Заравняване на терени',
            description: 'Прецизно заравняване и подготовка на терени за строителство',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Почистване на обекти',
            description: 'Почистване на дворове, строителни обекти и подземни пространства',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Транспорт на материали',
            description: 'Извозване на строителни отпадъци и транспорт на материали',
          },
        },
      ],
    },
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <div className="pt-20">
        <HeroSection />
        <ClientTypesBanner />
        <ServicesOverview />
        <ProjectsPreview />
        <TrustIndicators />
        <TestimonialsCarousel />
        <Footer />
      </div>
    </main>
  );
}
