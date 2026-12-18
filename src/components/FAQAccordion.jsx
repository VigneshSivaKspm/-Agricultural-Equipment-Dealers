import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-machinery-border border-y border-machinery-border">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full min-h-[56px] py-4 px-2 flex items-center justify-between gap-4 text-left font-semibold text-[16px] sm:text-[17px] text-industrial-charcoal hover:text-forest-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold rounded-[4px]"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-display-heading font-bold text-[18px] text-dark-gold shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item.question}</span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-forest-green transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen}
              className="accordion-content"
            >
              <div className="accordion-inner">
                <p className="pb-5 pl-9 pr-4 text-[15px] text-muted-stone leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
