import {useEffect, useMemo, useState} from 'react';
import {ArrowRight, Search, X} from 'lucide-react';
import {
  VOLUNTEER_PROGRAMS,
  type VolunteerProgram,
  type VolunteerTrackCategory,
} from '../data/programs';
import {ResilientImage} from './ResilientImage';

interface VolunteeringSectionProps {
  onApplyForProgram: (program: VolunteerProgram) => void;
}

const CATEGORIES: VolunteerTrackCategory[] = [
  'All',
  'Technology',
  'Education',
  'Environment',
  'Public Health',
];

const STATES = ['All States', 'Lagos', 'FCT Abuja', 'Enugu', 'Kano', 'Rivers', 'Oyo'];

export function VolunteeringSection({onApplyForProgram}: VolunteeringSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<VolunteerTrackCategory>('All');
  const [selectedState, setSelectedState] = useState<string>('All States');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProgram, setActiveProgram] = useState<VolunteerProgram | null>(null);

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOLUNTEER_PROGRAMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesState =
        selectedState === 'All States' || item.state === selectedState;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesState && matchesQuery;
    });
  }, [selectedCategory, selectedState, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedState('All States');
    setSearchQuery('');
  };

  useEffect(() => {
    if (!activeProgram) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProgram(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProgram]);

  return (
    <section id="volunteering" className="scroll-mt-20 bg-white border-b border-[#D8E6DE] py-12 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#006B3F] mb-3">
              Faith in Action · Q1 2027 Volunteering Deployments
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2318] tracking-tight text-balance">
              Active field and virtual volunteer tracks.
            </h2>
          </div>
          <p className="text-sm text-[#526D5E] max-w-md">
            Put your skills and Christian compassion into action. Every role
            includes chapter orientation, local mentorship, and verified civic
            service hours.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#EBF2EE]">
          <div
            role="tablist"
            aria-label="Filter volunteering tracks by sector"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F7F4] border border-[#D8E6DE] rounded-lg"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-3 sm:px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#006B3F] text-white shadow-xs'
                      : 'text-[#1F3A2C] hover:text-[#006B3F] hover:bg-white/60'
                  }`}
                >
                  {category === 'All' ? 'All Tracks' : category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#526D5E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search role or city..."
                aria-label="Search volunteer roles"
                className="w-full sm:w-56 min-h-[44px] pl-9 pr-3 py-2.5 text-base sm:text-sm bg-white border border-[#D8E6DE] rounded-lg text-[#0B2318] placeholder:text-[#789284] focus:outline-none focus:border-[#006B3F]"
              />
            </div>

            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              aria-label="Filter by state"
              className="min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8E6DE] rounded-lg text-[#0B2318] focus:outline-none focus:border-[#006B3F] cursor-pointer"
            >
              {STATES.map((stateName) => (
                <option key={stateName} value={stateName}>
                  {stateName}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Programs Grid */}
        {filteredPrograms.length === 0 ? (
          <div className="mt-10 p-10 text-center bg-[#F7FAF8] border border-[#D8E6DE] rounded-xl">
            <p className="font-display text-lg font-semibold text-[#0B2318]">
              No volunteer cohorts match your current filter.
            </p>
            <p className="text-sm text-[#526D5E] mt-1.5">
              Try clearing the state filter or viewing all active tracks across Nigeria.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 px-4 py-2 text-xs font-semibold text-white bg-[#006B3F] hover:bg-[#008751] rounded-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrograms.map((program) => (
              <article
                key={program.id}
                className={`bg-white border border-[#D8E6DE] rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#006B3F] ${
                  program.featured && filteredPrograms.length >= 2 && selectedCategory === 'All' && selectedState === 'All States' && !searchQuery
                    ? 'lg:col-span-1'
                    : ''
                }`}
              >
                <div>
                  {program.imageUrl && (
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#D8E6DE] bg-[#F2F7F4]">
                      <ResilientImage
                        src={program.imageUrl}
                        alt={program.imageAlt || program.title}
                        fallbackTitle={program.category}
                        fallbackSubtitle={program.location}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-5 sm:p-6">
                    {/* Unboxed inline metadata */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#006B3F] mb-2.5">
                      <span>{program.category}</span>
                      <span aria-hidden="true" className="text-[#8FA89B]">·</span>
                      <span className="text-[#526D5E]">{program.mode}</span>
                      <span aria-hidden="true" className="text-[#8FA89B]">·</span>
                      <span className="text-[#526D5E] tabular-nums">
                        {program.openSpots} seats open
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#0B2318] leading-snug">
                      {program.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#2D4A3B]">
                      {program.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-[#EBF2EE] flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#526D5E] tabular-nums">
                    <span className="font-medium text-[#0B2318]">{program.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.commitment}</span>
                    <span aria-hidden="true">·</span>
                    <span>Starts {program.startDate}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProgram(program)}
                      className="min-h-[42px] py-2 text-xs font-semibold text-[#0B2318] hover:text-[#006B3F] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Role Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyForProgram(program)}
                      className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#006B3F] hover:bg-[#008751] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Role Details Modal */}
      {activeProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2318]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-role-title"
          onClick={() => setActiveProgram(null)}
        >
          <div
            className="bg-white border border-[#D8E6DE] rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EBF2EE]">
              <div>
                <p className="text-xs font-medium text-[#006B3F]">
                  {activeProgram.category} · {activeProgram.mode} · {activeProgram.duration}
                </p>
                <h3
                  id="modal-role-title"
                  className="font-display text-2xl font-bold text-[#0B2318] mt-1"
                >
                  {activeProgram.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProgram(null)}
                aria-label="Close role details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#D8E6DE] text-[#0B2318] hover:bg-[#F2F7F4] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 bg-[#F7FAF8] border border-[#D8E6DE] rounded-xl text-xs">
                <div>
                  <p className="text-[#526D5E]">Location</p>
                  <p className="font-semibold text-[#0B2318] mt-0.5">{activeProgram.location}</p>
                </div>
                <div>
                  <p className="text-[#526D5E]">Time Commitment</p>
                  <p className="font-semibold text-[#0B2318] mt-0.5 tabular-nums">
                    {activeProgram.commitment}
                  </p>
                </div>
                <div>
                  <p className="text-[#526D5E]">Cohort Start</p>
                  <p className="font-semibold text-[#0B2318] mt-0.5 tabular-nums">
                    {activeProgram.startDate}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[#0B2318] mb-2">
                  Scope &amp; Responsibilities
                </h4>
                <ul className="space-y-2 text-sm text-[#2D4A3B]">
                  {activeProgram.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#006B3F] font-mono text-xs mt-1" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-[#F2F7F4] border border-[#D8E6DE] rounded-xl">
                <p className="text-xs font-semibold text-[#006B3F]">
                  Onboarding &amp; Training Provided
                </p>
                <p className="text-sm text-[#0B2318] mt-1">
                  {activeProgram.trainingProvided}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EBF2EE] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveProgram(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#1F3A2C] hover:bg-[#F2F7F4] rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const chosen = activeProgram;
                  setActiveProgram(null);
                  onApplyForProgram(chosen);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#006B3F] hover:bg-[#008751] rounded-lg transition-colors cursor-pointer"
              >
                <span>Apply for This Role</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
