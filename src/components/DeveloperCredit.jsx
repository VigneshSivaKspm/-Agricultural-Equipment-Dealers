import { BRAND_CONFIG } from '../config/brand';

export default function DeveloperCredit({ className = '' }) {
  const { prefix, brand, url } = BRAND_CONFIG.developerAttribution;

  return (
    <div
      className={`border-t border-warm-ivory/15 pt-5 pb-2 text-center ${className}`}
    >
      <p className="text-[13px] sm:text-[14px] text-warm-ivory/85 whitespace-nowrap">
        <span>{prefix} </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-link font-bold tracking-[0.01em]"
        >
          {brand}
        </a>
      </p>
    </div>
  );
}
