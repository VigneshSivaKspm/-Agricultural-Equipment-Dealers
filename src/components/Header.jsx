import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from './BrandLogo';
import Button from './Button';

export default function Header({ onOpenMobileNav }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = BRAND_CONFIG.navigationLinks.map((link) =>
        document.getElementById(link.id)
      );
      const scrollPos = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveId(BRAND_CONFIG.navigationLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-shadow duration-200 bg-pure-white/95 backdrop-blur-sm border-b border-machinery-border ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="section-container h-[72px] md:h-[80px] flex items-center justify-between gap-4">
        <a
          href="#home"
          className="rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold"
          aria-label={`${BRAND_CONFIG.businessName} Home`}
        >
          <BrandLogo variant="light" showSupporting size="header" />
        </a>

        <nav
          className="hidden xl:flex items-center gap-7"
          aria-label="Primary Navigation"
        >
          {BRAND_CONFIG.navigationLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                data-active={isActive}
                className={`nav-underline text-[14px] font-semibold tracking-[0.02em] py-1 transition-colors ${
                  isActive
                    ? 'text-forest-green'
                    : 'text-industrial-charcoal hover:text-forest-green'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <Button href="#machinery" variant="primary" className="min-h-[44px] px-5 py-2.5 text-[14px]">
              Explore Equipment
            </Button>
          </div>

          <button
            type="button"
            onClick={onOpenMobileNav}
            className="xl:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[5px] border border-machinery-border bg-warm-ivory text-forest-green hover:bg-soft-sage transition-colors"
            aria-label="Open navigation menu"
            aria-expanded="false"
          >
            <Menu className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
