import { ArrowUpRight } from 'lucide-react';

function CategorySilhouette({ id }) {
  const common = {
    viewBox: '0 0 64 44',
    className: 'w-12 h-9 text-forest-green group-hover:text-machinery-green transition-colors',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.75',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true'
  };

  switch (id) {
    case 'tractors':
      return (
        <svg {...common}>
          <circle cx="17" cy="30" r="9" />
          <circle cx="17" cy="30" r="3.5" />
          <circle cx="48" cy="33" r="6" />
          <circle cx="48" cy="33" r="2" />
          <path d="M10 22 L10 10 L26 10 L28 20 L48 20 L52 27" />
          <path d="M26 20 L26 30 L42 30" />
          <path d="M34 20 L34 12 L37 12" />
        </svg>
      );
    case 'power-tillers':
      return (
        <svg {...common}>
          <circle cx="24" cy="31" r="8" />
          <circle cx="24" cy="31" r="2.5" />
          <path d="M16 25 L36 22 L38 28 L28 29" />
          <path d="M32 23 L52 13 L56 16" />
          <path d="M8 31 L16 31 M10 27 L14 35" />
        </svg>
      );
    case 'rotavators':
      return (
        <svg {...common}>
          <path d="M10 16 L54 16 L56 26 L8 26 Z" />
          <path d="M24 16 L32 8 L40 16" />
          <circle cx="16" cy="32" r="5" />
          <circle cx="32" cy="32" r="5" />
          <circle cx="48" cy="32" r="5" />
          <path d="M12 26 L12 36 M52 26 L52 36" />
        </svg>
      );
    case 'cultivators':
      return (
        <svg {...common}>
          <path d="M8 16 L56 16" />
          <path d="M26 16 L32 8 L38 16" />
          <path d="M14 16 C12 26, 18 28, 14 36" />
          <path d="M26 16 C24 26, 30 28, 26 36" />
          <path d="M38 16 C36 26, 42 28, 38 36" />
          <path d="M50 16 C48 26, 54 28, 50 36" />
        </svg>
      );
    case 'seed-drills':
      return (
        <svg {...common}>
          <path d="M12 10 L52 10 L48 22 L16 22 Z" />
          <circle cx="12" cy="32" r="6" />
          <circle cx="52" cy="32" r="6" />
          <path d="M22 22 L20 35 M32 22 L32 35 M42 22 L44 35" />
        </svg>
      );
    case 'harvesters':
      return (
        <svg {...common}>
          <path d="M14 14 L42 14 L48 26 L14 26 Z" />
          <path d="M36 14 L56 6" />
          <circle cx="24" cy="32" r="7" />
          <circle cx="44" cy="33" r="5" />
          <path d="M6 26 L14 22 L14 32 L6 32 Z" />
        </svg>
      );
    case 'sprayers':
      return (
        <svg {...common}>
          <rect x="22" y="10" width="20" height="16" rx="3" />
          <path d="M4 22 L22 22 M42 22 L60 22" />
          <path d="M8 22 L8 28 M16 22 L16 28 M48 22 L48 28 M56 22 L56 28" />
          <path d="M25 26 L25 36 M39 26 L39 36" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M32 38 L32 14" />
          <path d="M18 18 L48 12" />
          <path d="M22 26 L42 26" />
          <path d="M14 10 C18 6, 22 6, 26 9" />
          <path d="M40 8 C46 5, 52 7, 55 11" />
        </svg>
      );
  }
}

export default function EquipmentCategory({ category, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category)}
      aria-pressed={isSelected}
      className={`group text-left flex flex-col justify-between p-4 sm:p-5 rounded-[8px] border transition-all duration-200 min-h-[148px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold ${
        isSelected
          ? 'bg-forest-green text-warm-ivory border-forest-green shadow-md'
          : 'bg-pure-white text-industrial-charcoal border-machinery-border hover:border-machinery-green hover:shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div
          className={`p-2 rounded-[6px] ${
            isSelected ? 'bg-warm-ivory/15' : 'bg-soft-sage/75'
          }`}
        >
          <div className={isSelected ? '[&_svg]:text-harvest-gold' : ''}>
            <CategorySilhouette id={category.id} />
          </div>
        </div>
        <ArrowUpRight
          className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            isSelected ? 'text-harvest-gold' : 'text-muted-stone group-hover:text-forest-green'
          }`}
          aria-hidden="true"
        />
      </div>

      <div className="mt-4">
        <span
          className={`block text-[11px] font-bold uppercase tracking-[0.09em] ${
            isSelected ? 'text-harvest-gold' : 'text-dark-gold'
          }`}
        >
          {category.powerRange}
        </span>
        <h3 className="font-display-heading font-bold uppercase text-[22px] leading-tight mt-0.5">
          {category.name}
        </h3>
        <p
          className={`text-[13px] mt-1 leading-snug ${
            isSelected ? 'text-warm-ivory/80' : 'text-muted-stone'
          }`}
        >
          {category.description}
        </p>
      </div>
    </button>
  );
}
