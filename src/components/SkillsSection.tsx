import {useMemo, useState} from 'react';
import {ArrowRight, Wrench} from 'lucide-react';
import {
  SKILL_TRACKS,
  type SkillCategory,
  type SkillTrack,
} from '../data/programs';

interface SkillsSectionProps {
  onEnrollSkill: (skill: SkillTrack) => void;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Digital & Tech',
  'Vocational & Trades',
  'Agribusiness',
  'Creative & Media',
];

export function SkillsSection({onEnrollSkill}: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') {
      return SKILL_TRACKS;
    }
    return SKILL_TRACKS.filter((track) => track.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="scroll-mt-20 bg-white border-b border-[#D8E6DE] py-12 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#006B3F] mb-3">
              Skill Empowerment Academy · Tuition-Free Cohorts
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2318] tracking-tight text-balance">
              Practical trades &amp; digital skills for self-reliance.
            </h2>
          </div>
          <p className="text-sm text-[#526D5E] max-w-md">
            Every skill track pairs hands-on technical mastery with Christian
            workplace ethics, honest financial stewardship, and starter workshop
            resources.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div className="pb-8 border-b border-[#EBF2EE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter skill empowerment tracks"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F7F4] border border-[#D8E6DE] rounded-lg"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-3 sm:px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#006B3F] text-white'
                      : 'text-[#1F3A2C] hover:text-[#006B3F] hover:bg-white/60'
                  }`}
                >
                  {category === 'All' ? 'All Skill Tracks' : category}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-[#526D5E] tabular-nums">
            Showing {filteredSkills.length} active skill cohorts
          </p>
        </div>

        {/* Skill Cards Grid */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredSkills.map((track) => (
            <article
              key={track.id}
              className="bg-[#F7FAF8] border border-[#D8E6DE] hover:border-[#006B3F] rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-colors duration-150"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#006B3F] mb-3">
                  <span>{track.category}</span>
                  <span aria-hidden="true" className="text-[#8FA89B]">·</span>
                  <span className="text-[#526D5E] tabular-nums">{track.duration}</span>
                  <span aria-hidden="true" className="text-[#8FA89B]">·</span>
                  <span className="text-[#526D5E] tabular-nums">
                    {track.seatsAvailable} seats
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-[#0B2318] leading-snug">
                  {track.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#2D4A3B]">
                  {track.summary}
                </p>

                <dl className="mt-5 pt-4 border-t border-[#D8E6DE] space-y-2.5 text-xs">
                  <div>
                    <dt className="text-[#526D5E]">Training Hubs &amp; Schedule</dt>
                    <dd className="font-medium text-[#0B2318] mt-0.5">
                      {track.hubs} · {track.schedule}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#526D5E]">Tools &amp; Lab Access</dt>
                    <dd className="font-medium text-[#0B2318] mt-0.5">
                      {track.toolsIncluded}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#526D5E]">Capstone Outcome</dt>
                    <dd className="font-semibold text-[#006B3F] mt-0.5">
                      {track.outcome}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 pt-4 border-t border-[#D8E6DE] flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526D5E]">
                  <Wrench className="w-3.5 h-3.5 text-[#006B3F]" aria-hidden="true" />
                  <span>{track.format}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onEnrollSkill(track)}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#006B3F] hover:bg-[#008751] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enroll in Skill Track</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
