'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const navigationItems = [
    { name: 'Начало', href: '/' },
    { name: 'Услуги', href: '/excavation-services', hasDropdown: true },
    { name: 'Как работим', href: '/#kak-rabotim' },
    { name: 'Проекти', href: '/projects-portfolio' },
    { name: 'Отзиви', href: '/#otzivi' },
    { name: 'За D&D', href: '/about' },
    { name: 'Контакт', href: '/contact' },
  ];

  const serviceItems = [
    { name: 'Озеленяване и дворове', href: '/landscaping-services' },
    { name: 'Изкопни работи', href: '/excavation-services' },
    { name: 'ВиК услуги', href: '/vik-services' },
    { name: 'Почистване на терени', href: '/site-cleaning-services' },
    { name: 'Нивелиране на терени', href: '/land-leveling-services' },
    { name: 'Транспорт на материали', href: '/material-transport-services' },
    { name: 'Събаряне на стари постройки', href: '/demolition-services'},
  ];

  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-card shadow-md' : 'bg-card'
      } ${className}`}
    >
      <div
        className={`hidden ${isScrolled ? '' : 'lg:block'} bg-[#00101f] text-white/80 text-sm`}
      >
        <div className="container mx-auto px-4 flex items-center space-x-6 h-9">
          <a href="tel:+359878827128" className="flex items-center space-x-2 hover:text-white transition-colors duration-300">
            <Icon name="PhoneIcon" size={14} />
            <span>+359 878 827 128</span>
          </a>
          <a href="mailto:ddconstruction988@gmail.com" className="flex items-center space-x-2 hover:text-white transition-colors duration-300">
            <Icon name="EnvelopeIcon" size={14} />
            <span>ddconstruction988@gmail.com</span>
          </a>
          <span className="flex items-center space-x-2">
            <Icon name="ClockIcon" size={14} />
            <span>Всеки ден: 07:00 - 20:00</span>
          </span>
        </div>
      </div>
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between transition-[height] duration-300 ${isScrolled ? 'h-20 lg:h-16' : 'h-20'}`}>
          <Link
            href="/"
            className="flex items-center space-x-3 group"
            onClick={closeMobileMenu}
          >
            <img
              src="/assets/images/logo-full-light.png"
              alt="D&D Construction – изкопни услуги и оформяне на дворове"
              width={732}
              height={197}
              className={`w-auto transition-all duration-300 group-hover:scale-105 ${isScrolled ? 'h-14 lg:h-11' : 'h-14'}`}
            />
          </Link>

          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div
                    className="relative group"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <button
                      className="px-4 py-2 text-base font-heading font-semibold text-foreground hover:text-primary transition-colors duration-300 flex items-center space-x-1"
                    >
                      <span>{item.name}</span>
                      <Icon name="ChevronDownIcon" size={16} />
                    </button>
                    {isServicesOpen && (
                      <div
                        className="absolute top-full left-0 mt-0 w-56 bg-card shadow-md rounded-md py-2 animate-fade-in"
                      >
                        {serviceItems.map((service) => (
                          <Link
                            key={service.name}
                            href={service.href}
                            className="block px-4 py-2 text-sm font-sans text-foreground hover:bg-muted hover:text-primary transition-colors duration-200"
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="px-4 py-2 text-base font-heading font-semibold text-foreground hover:text-primary transition-colors duration-300"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-3">
            <a
              href="tel:+359 885 078 098"
              className="flex items-center space-x-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-md font-cta font-bold text-sm hover:bg-opacity-90 transition-all duration-300 hover:shadow-md"
            >
              <Icon name="PhoneIcon" size={18} />
              <span>Обадете се сега</span>
            </a>
            <Link
              href="/quick-quote"
              className="px-6 py-2 bg-primary text-primary-foreground rounded-md font-cta font-bold text-sm hover:bg-opacity-90 transition-all duration-300 hover:shadow-md animate-pulse-scale"
            >
              Безплатна оферта
            </Link>
          </div>

          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors duration-300"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <Icon name="XMarkIcon" size={28} />
            ) : (
              <Icon name="Bars3Icon" size={28} />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-20 bg-card z-40 lg:hidden overflow-y-auto animate-slide-in-right">
          <nav className="container mx-auto px-4 py-6 space-y-1">
            {navigationItems.map((item) => (
              <div key={item.name}>
                {item.hasDropdown ? (
                  <>
                    <button
                      onClick={() => setIsServicesOpen(!isServicesOpen)}
                      className="w-full flex items-center justify-between px-4 py-3 text-lg font-heading font-semibold text-foreground hover:bg-muted rounded-md transition-colors duration-200"
                    >
                      <span>{item.name}</span>
                      <Icon
                        name="ChevronDownIcon"
                        size={20}
                        className={`transition-transform duration-200 ${
                          isServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isServicesOpen && (
                      <div className="ml-4 mt-1 space-y-1">
                        {serviceItems.map((service) => (
                          <Link
                            key={service.name}
                            href={service.href}
                            onClick={closeMobileMenu}
                            className="block px-4 py-2 text-base font-sans text-muted-foreground hover:text-primary hover:bg-muted rounded-md transition-colors duration-200"
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="block px-4 py-3 text-lg font-heading font-semibold text-foreground hover:bg-muted rounded-md transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}

            <div className="pt-6 space-y-3 border-t border-border mt-6">
              <a
                href="tel:+359885078098"
                className="flex items-center justify-center space-x-2 w-full px-6 py-3 bg-destructive text-destructive-foreground rounded-md font-cta font-bold text-base hover:bg-opacity-90 transition-all duration-300"
                onClick={closeMobileMenu}
              >
                <Icon name="PhoneIcon" size={20} />
                <span>Обадете се сега</span>
              </a>
              <Link
                href="/quick-quote"
                onClick={closeMobileMenu}
                className="block text-center w-full px-6 py-3 bg-primary text-primary-foreground rounded-md font-cta font-bold text-base hover:bg-opacity-90 transition-all duration-300"
              >
                Безплатна оферта
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
