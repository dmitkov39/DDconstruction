import React from 'react';

// Фонова снимка за hero секциите.
// Всеки сайт-размер тегли само своята WebP версия:
//   - мобилен (< 1024px): <снимка>-800.webp
//   - десктоп (≥ 1024px): <снимка>-1600.webp
// На другия размер браузърът зарежда празен 1x1 пиксел вместо цялата снимка.
// При нова hero снимка: направи и двете WebP версии със същото име + -800 / -1600.

const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export const webpVariant = (src: string, width: 800 | 1600) =>
  src.replace(/\.(jpe?g|png)$/i, `-${width}.webp`);

interface HeroImageProps {
  src: string;
  alt: string;
  variant: 'mobile' | 'desktop';
  className?: string;
  width?: number;
  height?: number;
}

const HeroImage = ({ src, alt, variant, className = '', width = 1600, height = 900 }: HeroImageProps) => {
  const isDesktop = variant === 'desktop';
  return (
    <picture>
      <source
        media={isDesktop ? '(min-width: 1024px)' : '(max-width: 1023px)'}
        srcSet={webpVariant(src, isDesktop ? 1600 : 800)}
        type="image/webp"
      />
      <img
        src={BLANK}
        alt={alt}
        width={width}
        height={height}
        fetchPriority="high"
        decoding="async"
        className={`${className} ${isDesktop ? 'hero-kenburns' : ''}`}
      />
    </picture>
  );
};

export default HeroImage;
