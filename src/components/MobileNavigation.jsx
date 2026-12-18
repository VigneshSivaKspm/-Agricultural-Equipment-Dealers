import { useEffect, useRef } from 'react';
import { Clock, Mail, MapPin, Phone, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from './BrandLogo';
import Button from './Button';

export default function MobileNavigation({ isOpen, onClose }) {
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { contactPlaceholders } = BRAND_CONFIG;

  return (
    <div
      ref={drawerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 bg-deep-forest text-warm-ivory flex flex-col justify-between overflow-y-auto"
    >
      <div>
        <div className="flex items-center justify-between px-4 sm:px-6 h-[76px] border-b border-warm-ivory/15">
          <BrandLogo variant="dark" showSupporting size="header" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[5px] border border-warm-ivory/25 text-warm-ivory hover:border-harvest-gold hover:text-harvest-gold transition-colors"
            aria-label="Close navigation menu"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        <nav className="px-4 sm:px-6 py-6" aria-label="Mobile Navigation Links">
          <ul className="space-y-1">
            {BRAND_CONFIG.navigationLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between min-h-[48px] px-3 py-3 font-display-heading font-bold uppercase text-[28px] tracking-wide text-warm-ivory hover:text-harvest-gold border-b border-warm-ivory/10 transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-harvest-gold text-sm font-sans font-semibold">
                    &rarr;
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <Button
              href="#machinery"
              onClick={onClose}
              variant="primary"
              className="w-full"
            >
              Explore Equipment
            </Button>
          </div>
        </nav>
      </div>

      <div className="px-4 sm:px-6 py-6 bg-forest-green/45 border-t border-warm-ivory/15 space-y-2.5 text-[14px] text-warm-ivory/85">
        <p className="text-[11px] uppercase tracking-[0.14em] font-bold text-harvest-gold">
          Showroom Contact Placeholders (Demo)
        </p>
        <p className="flex items-center gap-2.5">
          <MapPin className="w-4 h-4 text-harvest-gold shrink-0" aria-hidden="true" />
          <span>{contactPlaceholders.address}</span>
        </p>
        <p className="flex items-center gap-2.5">
          <Phone className="w-4 h-4 text-harvest-gold shrink-0" aria-hidden="true" />
          <span>{contactPlaceholders.phone}</span>
        </p>
        <p className="flex items-center gap-2.5">
          <Mail className="w-4 h-4 text-harvest-gold shrink-0" aria-hidden="true" />
          <span>{contactPlaceholders.email}</span>
        </p>
        <p className="flex items-center gap-2.5">
          <Clock className="w-4 h-4 text-harvest-gold shrink-0" aria-hidden="true" />
          <span>{contactPlaceholders.hoursWeekday}</span>
        </p>
      </div>
    </div>
  );
}
