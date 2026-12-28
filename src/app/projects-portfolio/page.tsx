import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import PortfolioInteractive from './components/PortfolioInteractive';

const PAGE_URL = 'https://www.ddconstructiongp.com/projects-portfolio';

export const metadata: Metadata = {
  title: 'Реализирани проекти – изкопи, дворове и ВиК в София',
  description:
    'Реални обекти на D&D Construction в София и Софийска област: изкопи, заравняване, дренаж, почистване и оформяне на дворове – със снимки преди и след и отзиви от клиенти.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: 'Реализирани проекти | D&D Construction',
    description: 'Реални обекти в София и региона – снимки преди и след и отзиви от клиенти.',
  },
};

export default function ProjectsPortfolioPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <PortfolioInteractive />
      </main>
    </div>
  );
}