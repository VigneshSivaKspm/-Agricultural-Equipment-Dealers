import { useCallback, useEffect, useState } from 'react';
import AOS from 'aos';
import { ArrowUp } from 'lucide-react';

import UtilityBar from './components/UtilityBar';
import Header from './components/Header';
import MobileNavigation from './components/MobileNavigation';
import MachineryDetails from './components/MachineryDetails';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import EquipmentCategories from './sections/EquipmentCategories';
import TractorShowcase from './sections/TractorShowcase';
import ImplementCatalogue from './sections/ImplementCatalogue';
import CropSolutions from './sections/CropSolutions';
import MechanisationJourney from './sections/MechanisationJourney';
import EquipmentGuide from './sections/EquipmentGuide';
import MachineryComparison from './sections/MachineryComparison';
import About from './sections/About';
import DealershipCapabilities from './sections/DealershipCapabilities';
import SpareParts from './sections/SpareParts';
import Services from './sections/Services';
import FinancingInformation from './sections/FinancingInformation';
import SeasonalGuide from './sections/SeasonalGuide';
import Gallery from './sections/Gallery';
import Team from './sections/Team';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import ConversionBanner from './sections/ConversionBanner';
import Contact from './sections/Contact';

import { TRACTORS } from './data/tractors';

export default function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState('tractors');
  const [tractorFilter, setTractorFilter] = useState('All Machinery');
  const [highlightedImplementId, setHighlightedImplementId] = useState(null);
  const [detailModal, setDetailModal] = useState({ item: null, type: 'tractor' });
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: true,
      offset: 70,
      mirror: false,
      disable: prefersReducedMotion
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 650);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectCategory = useCallback((category) => {
    setSelectedCategoryId(category.id);
    if (category.filterKey) {
      setTractorFilter(category.filterKey);
    }
    if (category.highlightImplement) {
      setHighlightedImplementId(category.highlightImplement);
    } else {
      setHighlightedImplementId(null);
    }

    const target = document.querySelector(category.targetSection);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInspectTractor = useCallback((tractor) => {
    setDetailModal({ item: tractor, type: 'tractor' });
  }, []);

  const handleInspectTractorById = useCallback((tractorId) => {
    const found = TRACTORS.find((t) => t.id === tractorId);
    if (found) {
      setDetailModal({ item: found, type: 'tractor' });
    }
  }, []);

  const handleInspectImplement = useCallback((implement) => {
    setDetailModal({ item: implement, type: 'implement' });
  }, []);

  const handleCloseModal = useCallback(() => {
    setDetailModal({ item: null, type: 'tractor' });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory text-industrial-charcoal">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <UtilityBar />
      <Header onOpenMobileNav={() => setMobileNavOpen(true)} />
      <MobileNavigation
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <main id="main-content" className="flex-1">
        <Hero />
        <EquipmentCategories
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={handleSelectCategory}
        />
        <TractorShowcase
          activeFilter={tractorFilter}
          onFilterChange={setTractorFilter}
          onSelectTractor={handleInspectTractor}
        />
        <ImplementCatalogue
          highlightedImplementId={highlightedImplementId}
          onInspectImplement={handleInspectImplement}
        />
        <CropSolutions />
        <MechanisationJourney />
        <EquipmentGuide />
        <MachineryComparison onSelectModelById={handleInspectTractorById} />
        <About />
        <DealershipCapabilities />
        <SpareParts />
        <Services />
        <FinancingInformation />
        <SeasonalGuide />
        <Gallery />
        <Team />
        <Testimonials />
        <FAQ />
        <ConversionBanner />
        <Contact />
      </main>

      <Footer />

      <MachineryDetails
        item={detailModal.item}
        type={detailModal.type}
        onClose={handleCloseModal}
      />

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 z-30 min-w-[44px] min-h-[44px] rounded-[5px] bg-forest-green text-harvest-gold border border-harvest-gold/60 shadow-lg hover:bg-machinery-green transition-colors inline-flex items-center justify-center"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
