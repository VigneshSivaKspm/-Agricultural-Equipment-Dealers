import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { TEAM_MEMBERS } from '../data/team';

function TeamRoleIllustration({ initials, index }) {
  return (
    <div className="relative h-44 bg-deep-forest bg-engineering-grid flex items-center justify-center overflow-hidden border-b border-machinery-border">
      {/* Clean non-photographic industrial role badge */}
      <svg
        viewBox="0 0 180 120"
        className="w-40 h-28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="90"
          cy="60"
          r="46"
          stroke="#E8B33E"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx="90" cy="60" r="36" fill="#183D2B" stroke="#E8B33E" strokeWidth="2" />
        <text
          x="90"
          y="69"
          textAnchor="middle"
          fill="#F8F5EC"
          fontSize="26"
          fontWeight="700"
          fontFamily="Barlow Condensed, sans-serif"
          letterSpacing="2"
        >
          {initials}
        </text>
      </svg>
      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-forest-green/90 text-harvest-gold text-[10px] font-bold uppercase tracking-[0.12em]">
        Role 0{index + 1} &bull; Demo Profile
      </span>
    </div>
  );
}

export default function Team() {
  return (
    <section className="section-padding bg-pure-white border-b border-machinery-border">
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            eyebrow="Demonstration Dealership Team"
            title="People Who Understand the Equipment Behind Your Work."
            description="Sample role profiles illustrating how sales advisory, service coordination and spare parts specialists support agricultural customers."
          />
          <DemoNotice
            text="Fictional demonstration team profiles."
            className="shrink-0"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="rounded-[10px] border border-machinery-border bg-warm-ivory overflow-hidden flex flex-col justify-between"
            >
              <div>
                <TeamRoleIllustration initials={member.initials} index={idx} />
                <div className="p-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-dark-gold">
                    {member.role}
                  </span>
                  <h3 className="font-display-heading font-bold uppercase text-[28px] text-industrial-charcoal mt-1 leading-tight">
                    {member.name}
                  </h3>
                  <p className="mt-2.5 text-[14px] text-muted-stone leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-soft-sage/75 border-t border-machinery-border text-[12px] font-semibold text-forest-green">
                Focus: {member.focus}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
