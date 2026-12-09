import {useMemo, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {
  MENTORSHIP_PHASES,
  MENTOR_PROFILES,
  type MentorDiscipline,
  type MentorProfile,
} from '../data/programs';
import {ResilientImage} from './ResilientImage';

interface MentorshipSectionProps {
  onSelectMentor: (mentor: MentorProfile) => void;
  onSelectMentorRole: (role: 'mentee' | 'mentor') => void;
}

const DISCIPLINES: MentorDiscipline[] = [
  'All',
  'Tech & Digital',
  'Civic Leadership',
  'Public Health',
  'Clean Energy',
];

export function MentorshipSection({
  onSelectMentor,
  onSelectMentorRole,
}: MentorshipSectionProps) {
  const [audienceMode, setAudienceMode] = useState<'mentee' | 'mentor'>('mentee');
  const [selectedDiscipline, setSelectedDiscipline] = useState<MentorDiscipline>('All');

  const visibleMentors = useMemo(() => {
    if (selectedDiscipline === 'All') {
      return MENTOR_PROFILES;
    }
    return MENTOR_PROFILES.filter((m) => m.discipline === selectedDiscipline);
  }, [selectedDiscipline]);

  return (
    <section id="mentorship" className="scroll-mt-20 bg-[#053B24] text-white py-12 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header & Role Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-10 sm:pb-12 border-b border-white/15">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#9FE0BE] mb-3">
              Christian Mentorship &amp; Discipleship · 16-Week Cohort
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight text-balance">
              1-on-1 guidance from faith-driven Nigerian leaders.
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#D8EFE2]">
              We pair young Nigerians with vetted Christian professionals across
              software engineering, clean energy trades, civic leadership, and
              community health for prayerful, practical 16-week mentorship.
            </p>
          </div>

          <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-3 w-full lg:w-auto shrink-0">
            <div
              role="tablist"
              aria-label="View mentorship program as mentee or mentor"
              className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex items-center p-1 bg-white/10 border border-white/20 rounded-lg"
            >
              <button
                type="button"
                role="tab"
                aria-selected={audienceMode === 'mentee'}
                onClick={() => setAudienceMode('mentee')}
                className={`min-h-[40px] px-3 sm:px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap text-center cursor-pointer ${
                  audienceMode === 'mentee'
                    ? 'bg-white text-[#053B24]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Mentees (16–30)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={audienceMode === 'mentor'}
                onClick={() => setAudienceMode('mentor')}
                className={`min-h-[40px] px-3 sm:px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap text-center cursor-pointer ${
                  audienceMode === 'mentor'
                    ? 'bg-white text-[#053B24]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Mentors (5+ Yrs)
              </button>
            </div>
            <button
              type="button"
              onClick={() => onSelectMentorRole(audienceMode)}
              className="min-h-[40px] inline-flex items-center text-xs font-semibold text-[#9FE0BE] hover:text-white underline underline-offset-4 cursor-pointer self-start lg:self-end"
            >
              {audienceMode === 'mentee'
                ? 'Enroll in the next Mentee Cohort →'
                : 'Volunteer 2 hrs/month as a Mentor →'}
            </button>
          </div>
        </div>

        {/* 16-Week Cadence Cards (Crisp White on Deep Forest Green) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MENTORSHIP_PHASES.map((phase) => (
            <div
              key={phase.step}
              className="bg-white text-[#0B2318] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#006B3F] mb-3">
                  <span className="font-mono tabular-nums">{phase.step}</span>
                  <span className="text-[#526D5E] tabular-nums">{phase.timeframe}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0B2318]">
                  {phase.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2D4A3B]">
                  {audienceMode === 'mentee' ? phase.menteeDetail : phase.mentorDetail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mentor Directory Spotlight */}
        <div className="mt-16 pt-12 border-t border-white/15">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Featured Cohort Mentors
              </h3>
              <p className="text-sm text-[#D8EFE2] mt-1">
                Filter by discipline and request a match directly in your application.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter mentors by discipline"
              className="flex flex-wrap items-center gap-1 p-1 bg-white/10 border border-white/20 rounded-lg"
            >
              {DISCIPLINES.map((discipline) => {
                const active = selectedDiscipline === discipline;
                return (
                  <button
                    key={discipline}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedDiscipline(discipline)}
                    className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#053B24]'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {discipline === 'All' ? 'All Disciplines' : discipline}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {visibleMentors.map((mentor) => (
              <article
                key={mentor.id}
                className="bg-white text-[#0B2318] rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start"
              >
                <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 border border-[#D8E6DE] bg-[#F2F7F4]">
                  {mentor.portraitUrl ? (
                    <ResilientImage
                      src={mentor.portraitUrl}
                      alt={`${mentor.name}, ${mentor.role}`}
                      fallbackTitle={mentor.initials}
                      fallbackSubtitle={mentor.city}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#F2F7F4] text-[#006B3F]">
                      <span className="font-display text-2xl font-bold tracking-tight">
                        {mentor.initials}
                      </span>
                      <span className="text-[11px] font-medium text-[#526D5E] mt-0.5">
                        {mentor.city}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#006B3F]">
                    <span>{mentor.discipline}</span>
                    <span aria-hidden="true" className="text-[#8FA89B]">·</span>
                    <span className="text-[#526D5E]">{mentor.city}</span>
                    <span aria-hidden="true" className="text-[#8FA89B]">·</span>
                    <span className="text-[#526D5E] tabular-nums">
                      {mentor.cohortSeats} seats
                    </span>
                  </div>

                  <h4 className="font-display text-xl font-bold text-[#0B2318] mt-1">
                    {mentor.name}
                  </h4>
                  <p className="text-xs font-medium text-[#526D5E]">
                    {mentor.role} · {mentor.organization} ({mentor.experienceYears} yrs exp)
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#2D4A3B]">
                    {mentor.bio}
                  </p>

                  <p className="mt-3 text-xs text-[#526D5E]">
                    Focus: {mentor.focusAreas.join(' · ')}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#EBF2EE]">
                    <button
                      type="button"
                      onClick={() => onSelectMentor(mentor)}
                      className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#006B3F] hover:text-[#053B24] cursor-pointer"
                    >
                      <span>Request Mentorship Match</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
