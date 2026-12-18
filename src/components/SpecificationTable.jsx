import { ArrowRight } from 'lucide-react';

const SPEC_ROWS = [
  { key: 'hp', label: 'Engine Power' },
  { key: 'drive', label: 'Drive' },
  { key: 'engineConfiguration', label: 'Engine Configuration' },
  { key: 'transmission', label: 'Transmission' },
  { key: 'steering', label: 'Steering' },
  { key: 'pto', label: 'PTO' },
  { key: 'hydraulicLift', label: 'Hydraulic Lift' },
  { key: 'fuelTank', label: 'Fuel Tank' },
  { key: 'price', label: 'Illustrative Price' }
];

export default function SpecificationTable({ models, onSelectModel }) {
  return (
    <div>
      {/* Desktop & Tablet Comparison Table */}
      <div className="hidden md:block bg-pure-white text-industrial-charcoal rounded-[10px] border border-machinery-border overflow-hidden shadow-lg">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-machinery-border bg-warm-ivory">
              <th
                scope="col"
                className="p-5 w-[24%] align-bottom text-[12px] font-bold uppercase tracking-[0.12em] text-muted-stone"
              >
                Specification (Illustrative)
              </th>
              {models.map((model) => (
                <th key={model.id} scope="col" className="p-5 w-[25%] align-top border-l border-machinery-border">
                  <div className="aspect-[16/10] rounded-[6px] overflow-hidden bg-soft-sage/50 border border-machinery-border mb-3">
                    <img
                      src={model.image}
                      alt={`Illustrative thumbnail of ${model.shortName}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="inline-block px-2 py-0.5 rounded-[4px] bg-forest-green text-harvest-gold font-display-heading font-bold text-[13px] tracking-wider uppercase">
                    {model.hp} &bull; {model.drive}
                  </span>
                  <div className="font-display-heading font-bold uppercase text-[26px] text-industrial-charcoal mt-1">
                    {model.shortName}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SPEC_ROWS.map((row, idx) => (
              <tr
                key={row.key}
                className={`border-b border-machinery-border/80 transition-colors hover:bg-soft-sage/35 ${
                  idx % 2 === 1 ? 'bg-warm-ivory/40' : 'bg-pure-white'
                }`}
              >
                <th
                  scope="row"
                  className="px-5 py-3.5 text-[14px] font-semibold text-industrial-charcoal"
                >
                  {row.label}
                </th>
                {models.map((model) => (
                  <td
                    key={`${model.id}-${row.key}`}
                    className={`px-5 py-3.5 border-l border-machinery-border text-[14px] ${
                      row.key === 'price'
                        ? 'font-display-heading font-bold text-[22px] text-forest-green'
                        : 'text-industrial-charcoal'
                    }`}
                  >
                    {model[row.key]}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="bg-warm-ivory">
              <td className="p-5 text-[12px] text-muted-stone">
                Fictional demonstration specifications
              </td>
              {models.map((model) => (
                <td key={`${model.id}-cta`} className="p-5 border-l border-machinery-border">
                  <button
                    type="button"
                    onClick={() => onSelectModel(model.id)}
                    className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2 rounded-[5px] bg-forest-green text-warm-ivory hover:bg-machinery-green text-[13px] font-semibold transition-colors"
                  >
                    <span>View Model Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Accessible Mobile Stacked Comparison Panels */}
      <div className="md:hidden space-y-5">
        {models.map((model) => (
          <article
            key={model.id}
            className="bg-pure-white text-industrial-charcoal rounded-[8px] border border-machinery-border overflow-hidden"
          >
            <div className="p-4 bg-warm-ivory border-b border-machinery-border flex items-center gap-4">
              <img
                src={model.image}
                alt={`Illustrative thumbnail of ${model.shortName}`}
                loading="lazy"
                className="w-24 h-16 object-cover rounded-[5px] border border-machinery-border shrink-0"
              />
              <div>
                <span className="inline-block px-2 py-0.5 rounded-[4px] bg-forest-green text-harvest-gold text-[12px] font-bold">
                  {model.hp} &bull; {model.drive}
                </span>
                <h3 className="font-display-heading font-bold uppercase text-[24px] leading-tight mt-1">
                  {model.shortName}
                </h3>
              </div>
            </div>

            <dl className="divide-y divide-machinery-border/70 text-[14px]">
              {SPEC_ROWS.map((row) => (
                <div
                  key={`${model.id}-mob-${row.key}`}
                  className="px-4 py-2.5 flex items-center justify-between gap-3"
                >
                  <dt className="text-muted-stone">{row.label}</dt>
                  <dd className="font-semibold text-right text-industrial-charcoal">
                    {model[row.key]}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="p-4 bg-warm-ivory border-t border-machinery-border">
              <button
                type="button"
                onClick={() => onSelectModel(model.id)}
                className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-[5px] bg-forest-green text-warm-ivory hover:bg-machinery-green text-[13px] font-semibold"
              >
                <span>View Model Details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
