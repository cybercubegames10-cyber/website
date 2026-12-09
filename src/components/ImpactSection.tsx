import {IMPACT_STORIES, REGIONAL_CHAPTERS} from '../data/programs';

export function ImpactSection() {
  return (
    <section id="impact" className="scroll-mt-20 bg-[#F7FAF8] border-b border-[#D8E6DE] py-12 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#006B3F] mb-3">
            Verified Outcomes · Nationwide Chapter Network
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2318] tracking-tight text-balance">
            Voices from our cohorts and regional chapters.
          </h2>
        </div>

        {/* Attributable Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-16">
          {IMPACT_STORIES.map((story) => (
            <figure
              key={story.id}
              className="bg-white border border-[#D8E6DE] rounded-xl p-5 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#006B3F] mb-3 sm:mb-4">
                  {story.outcomeMetric}
                </p>
                <blockquote className="text-[15px] leading-relaxed text-[#1F3A2C]">
                  “{story.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-5 sm:mt-6 pt-4 border-t border-[#EBF2EE]">
                <p className="font-display font-semibold text-sm text-[#0B2318]">
                  {story.name}
                </p>
                <p className="text-xs text-[#526D5E] mt-0.5">
                  {story.role} · {story.chapter}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Regional Chapters Directory */}
        <div className="bg-white border border-[#D8E6DE] rounded-xl overflow-hidden">
          <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#D8E6DE] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B2318]">
                Regional Coordination Hubs
              </h3>
              <p className="text-xs text-[#526D5E] mt-0.5">
                Active volunteer deployments across all six geopolitical zones of Nigeria.
              </p>
            </div>
            <p className="text-xs font-medium text-[#006B3F] tabular-nums">
              Total Active Network: 14,800 Volunteers
            </p>
          </div>

          {/* Mobile Card View (Zero Horizontal Scroll on Android Phones) */}
          <div className="md:hidden divide-y divide-[#EBF2EE]">
            {REGIONAL_CHAPTERS.map((chapter) => (
              <div key={chapter.zone} className="p-4 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-display text-base font-bold text-[#0B2318]">
                    {chapter.zone}
                  </p>
                  <p className="font-mono text-xs font-semibold text-[#006B3F] tabular-nums">
                    {chapter.activeVolunteers.toLocaleString()} volunteers
                  </p>
                </div>
                <p className="text-xs font-medium text-[#1F3A2C]">
                  Hub: {chapter.hubCity} · Lead: {chapter.coordinator}
                </p>
                <p className="text-xs text-[#526D5E] leading-relaxed">
                  States: {chapter.statesCovered}
                </p>
                <p className="text-xs text-[#526D5E] tabular-nums">
                  Next Orientation: <span className="font-medium text-[#0B2318]">{chapter.nextOrientation}</span>
                </p>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D8E6DE] bg-[#F7FAF8] text-xs font-semibold text-[#526D5E]">
                  <th className="py-3.5 px-6">Zone</th>
                  <th className="py-3.5 px-6">Hub City</th>
                  <th className="py-3.5 px-6">States Covered</th>
                  <th className="py-3.5 px-6">Zonal Lead</th>
                  <th className="py-3.5 px-6 text-right">Active Volunteers</th>
                  <th className="py-3.5 px-6 text-right">Next Orientation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBF2EE] text-sm text-[#1F3A2C]">
                {REGIONAL_CHAPTERS.map((chapter) => (
                  <tr key={chapter.zone} className="hover:bg-[#F7FAF8]/70 transition-colors">
                    <td className="py-4 px-6 font-semibold text-[#0B2318] whitespace-nowrap">
                      {chapter.zone}
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap">{chapter.hubCity}</td>
                    <td className="py-4 px-6 text-xs text-[#526D5E] min-w-[200px]">
                      {chapter.statesCovered}
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap">{chapter.coordinator}</td>
                    <td className="py-4 px-6 text-right font-mono text-xs font-medium text-[#006B3F] tabular-nums whitespace-nowrap">
                      {chapter.activeVolunteers.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right text-xs text-[#526D5E] tabular-nums whitespace-nowrap">
                      {chapter.nextOrientation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
