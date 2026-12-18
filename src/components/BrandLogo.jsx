import { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

export default function BrandLogo({
  variant = 'light',
  showSupporting = false,
  size = 'header',
  className = ''
}) {
  const [imgSrc, setImgSrc] = useState(BRAND_CONFIG.localLogoSrc);

  const handleError = () => {
    if (imgSrc !== BRAND_CONFIG.officialLogoUrl) {
      setImgSrc(BRAND_CONFIG.officialLogoUrl);
    }
  };

  const sizeClasses =
    size === 'footer'
      ? 'h-[40px] sm:h-[46px] w-auto'
      : 'h-[36px] md:h-[48px] w-auto';

  const isDarkSurface = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`inline-flex items-center justify-center shrink-0 ${
          isDarkSurface
            ? 'bg-warm-ivory/95 rounded-[6px] px-1.5 py-1 shadow-sm'
            : ''
        }`}
      >
        <img
          src={imgSrc}
          onError={handleError}
          alt={`${BRAND_CONFIG.businessName} Official Logo`}
          className={`${sizeClasses} object-contain block`}
          width={48}
          height={48}
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display-heading font-bold tracking-tight text-[24px] md:text-[28px] ${
            isDarkSurface ? 'text-warm-ivory' : 'text-forest-green'
          }`}
        >
          {BRAND_CONFIG.businessName}
        </span>
        {showSupporting && (
          <span
            className={`text-[11px] md:text-[12px] font-medium tracking-[0.08em] uppercase mt-0.5 ${
              isDarkSurface ? 'text-warm-ivory/75' : 'text-muted-stone'
            }`}
          >
            {BRAND_CONFIG.supportingDescriptor}
          </span>
        )}
      </div>
    </div>
  );
}
