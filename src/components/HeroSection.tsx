import {ArrowRight} from 'lucide-react';
import heroNigerianYouthImg from '../assets/images/hero_nigerian_youth_1796730892152.jpg';
import {HERO_STATS} from '../data/programs';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  onExploreSkills: () => void;
  onExploreVolunteering: () => void;
  onExploreMentorship: () => void;
}

export function HeroSection({
  onExploreSkills,
  onExploreVolunteering,
  onExploreMentorship,
}: HeroSectionProps) {
  return (
    <section id="top" className="bg-white border-b border-[#D8E6DE]">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-12 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Single Dominant Primary Action */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#006B3F] mb-5">
              <span>TYGN-I</span>
              <span aria-hidden="true" className="text-[#8FA89B]">·</span>
              <span>Christian Youth Empowerment</span>
              <span aria-hidden="true" className="text-[#8FA89B]">·</span>
              <span>Making Nigeria Greater</span>
            </div>

            <h1 className="font-display font-bold text-[#0B2318] tracking-tight leading-[1.08] text-balance text-[clamp(2.25rem,4vw,3.5rem)]">
              Equipping Nigerian youth with faith, skills, and purpose.
            </h1>

            <p className="mt-6 text-base lg:text-[17px] leading-[1.65] text-[#2D4A3B] max-w-[54ch]">
              TYGN-I Making Nigeria Greater is a Christ-centered youth
              empowerment initiative delivering tuition-free vocational and
              digital skill training, compassionate community volunteering, and
              1-on-1 mentorship across all 36 states and the FCT.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onExploreSkills}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#006B3F] hover:bg-[#008751] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3F]"
              >
                <span>Explore Skill Tracks</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreVolunteering}
                className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#006B3F] hover:text-[#053B24] border-b border-[#006B3F]/40 hover:border-[#053B24] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Volunteer</span>
              </button>

              <button
                type="button"
                onClick={onExploreMentorship}
                className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#006B3F] hover:text-[#053B24] border-b border-[#006B3F]/40 hover:border-[#053B24] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Find a Mentor</span>
              </button>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 Editorial Visual Carrier */}
          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col rounded-2xl overflow-hidden border border-[#D8E6DE] bg-[#F2F7F4]">
              <div className="relative flex-1 min-h-[260px] lg:min-h-[380px]">
                <ResilientImage
                  src={heroNigerianYouthImg}
                  alt="Young Nigerian volunteers and community leaders wearing green and white shirts collaborating outdoors with blueprints and saplings in Abuja"
                  fallbackTitle="TYGN-I Abuja Civic Cohort"
                  fallbackSubtitle="Youth volunteers & community mentors"
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-white border-t border-[#D8E6DE] text-xs text-[#526D5E]">
                <span className="font-medium text-[#0B2318]">Fig. 01</span>
                <span className="mx-2 text-[#8FA89B]" aria-hidden="true">—</span>
                <span>
                  Abuja civic courtyard cohort reviewing urban tree-planting maps and neighborhood learning plans.
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-[#D8E6DE] rounded-xl overflow-hidden bg-[#F7FAF8] divide-y sm:divide-y-0 sm:divide-x divide-[#D8E6DE]">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="p-6 bg-white">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#006B3F] tabular-nums tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#0B2318]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[#526D5E]">{stat.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
