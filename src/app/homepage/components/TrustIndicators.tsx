import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import CountUp from '@/components/ui/CountUp';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/data/googleReviews';

const stats = [
  { value: GOOGLE_RATING, decimals: 1, suffix: '', label: 'Оценка в Google', icon: 'StarIcon', color: 'text-[#f5b301]' },
  { value: GOOGLE_REVIEW_COUNT, decimals: 0, suffix: '', label: 'Отзива от клиенти', icon: 'ChatBubbleLeftRightIcon', color: 'text-primary' },
  { value: 30, decimals: 0, suffix: '+', label: 'Завършени проекта', icon: 'CheckBadgeIcon', color: 'text-success' },
  { value: 5, decimals: 0, suffix: '+', label: 'Години опит', icon: 'CalendarDaysIcon', color: 'text-accent' },
];

interface Equipment {
  id: number;
  name: string;
  image: string;
  alt: string;
  specs: string;
}

const equipment: Equipment[] = [
{
  id: 1,
  name: 'Takeuchi TB016',
  image: "/assets/images/takeuchi-tb016-obekt.jpg",
  alt: 'Минибагер Takeuchi TB016 при изкоп до сграда в строеж',
  specs: 'Минибагер 1.6 тона, идеален за тесни пространства'
},
{
  id: 2,
  name: 'Gehl 4240E',
  image: "/assets/images/gehl-4240e-palety.jpg",
  alt: 'Скид-стий товарач Gehl 4240E с вилици при разместване на палети с настилки в подземен гараж',
  specs: 'Скид-стий товарач с вилици и кофа, товароносимост 600 кг'
},
{
  id: 3,
  name: 'Iveco Daily 35C15',
  image: "/assets/images/iveco-daily-35c15.jpg",
  alt: 'Самосвал Iveco Daily 35C15 на D&D Construction за транспорт на земни маси и материали',
  specs: 'Самосвал за земни маси, инертни материали и строителни отпадъци'
}];


const TrustIndicators = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <Icon name="StarIcon" size={20} className="text-primary" variant="solid" />
            <span className="text-sm font-heading font-semibold text-foreground">
              Защо да ни изберете
            </span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
            Доверие, качество и{' '}
            <span className="text-primary">професионализъм</span>
          </h2>
          <p className="text-lg text-muted-foreground font-sans">
            Над 5 години опит, собствена техника и един изпълнител, който отговаря за резултата.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-5xl mx-auto mb-12 lg:mb-16">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-card rounded-2xl border border-border shadow-sm px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Icon name={s.icon as any} size={28} className={`${s.color} mx-auto mb-3`} variant="solid" />
              <div className="text-4xl lg:text-5xl font-heading font-bold text-foreground leading-none">
                <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm lg:text-base text-muted-foreground font-sans">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-lg border border-border max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-heading font-bold text-foreground mb-4">
              Нашата техника
            </h3>
            <p className="text-muted-foreground font-sans">
              Разполагаме с модерно оборудване от водещи световни производители
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {equipment.map((item) =>
            <div
              key={item.id}
              className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

                <div className="relative h-64 overflow-hidden">
                  <AppImage
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 via-45% to-transparent"></div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h4 className="text-xl font-heading font-bold mb-2 text-white text-center">
                    {item.name}
                  </h4>
                  <p className="text-sm opacity-90 font-sans">
                    {item.specs}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12 pt-12 border-t border-border">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="ClockIcon" size={32} className="text-primary" variant="solid" />
              </div>
              <h4 className="text-lg font-heading font-bold text-foreground mb-2">
                На разположение всеки ден
              </h4>
              <p className="text-sm text-muted-foreground font-sans">
                Работим всеки ден от 07:00 до 20:00
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="UserGroupIcon" size={32} className="text-success" variant="solid" />
              </div>
              <h4 className="text-lg font-heading font-bold text-foreground mb-2">
                Опитен екип
              </h4>
              <p className="text-sm text-muted-foreground font-sans">
                Квалифицирани специалисти с дългогодишен опит
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="CurrencyDollarIcon" size={32} className="text-accent" variant="solid" />
              </div>
              <h4 className="text-lg font-heading font-bold text-foreground mb-2">
                Конкурентни цени
              </h4>
              <p className="text-sm text-muted-foreground font-sans">
                Най-добро съотношение качество-цена
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TrustIndicators;