import {MISSION_PILLARS} from '../data/programs';

export function MissionSection() {
  return (
    <section id="mission" className="scroll-mt-20 bg-[#F7FAF8] border-b border-[#D8E6DE] py-12 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-8 sm:mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#006B3F] mb-3">
              Christian Foundation · Proverbs 22:6 &amp; Matthew 5:16
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2318] tracking-tight text-balance">
              Faith-rooted skill empowerment for every Nigerian community.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-base leading-relaxed text-[#2D4A3B]">
              We believe transforming Nigeria begins when young people are
              grounded in Christian character, trained in practical income-earning
              skills, and mobilized to serve their neighbors with excellence and
              compassion.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {MISSION_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="bg-white border border-[#D8E6DE] rounded-xl p-5 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-sm font-medium text-[#006B3F] tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#0B2318]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-relaxed text-[#2D4A3B]">
                  {pillar.description}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-[#EBF2EE] text-xs font-medium text-[#526D5E]">
                {pillar.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
