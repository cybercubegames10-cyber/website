import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, Trash2} from 'lucide-react';
import {
  MENTOR_PROFILES,
  NIGERIAN_STATES,
  SKILL_TRACKS,
  VOLUNTEER_PROGRAMS,
  type ApplicationSubmission,
} from '../data/programs';

export interface IntakePreset {
  type: 'skill' | 'volunteer' | 'mentee' | 'mentor';
  programOrTrack?: string;
  preferredMentor?: string;
  timestamp: number;
}

interface ApplicationSectionProps {
  preset: IntakePreset | null;
}

const STORAGE_KEY = 'tygn_i_applications_v1';

const MENTORSHIP_TRACKS = [
  'Tech & Digital Careers',
  'Civic Leadership & Policy',
  'Public Health Outreach',
  'Clean Energy & Climate Enterprise',
];

export function ApplicationSection({preset}: ApplicationSectionProps) {
  const [applicationType, setApplicationType] = useState<'skill' | 'volunteer' | 'mentee' | 'mentor'>('skill');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [stateOfResidence, setStateOfResidence] = useState('Lagos');
  const [selectedProgramOrTrack, setSelectedProgramOrTrack] = useState(
    SKILL_TRACKS[0].title
  );
  const [preferredMentor, setPreferredMentor] = useState('');
  const [availability, setAvailability] = useState('In-Person Workshop (Weekday)');
  const [motivation, setMotivation] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestReceipt, setLatestReceipt] = useState<ApplicationSubmission | null>(null);
  const [savedApplications, setSavedApplications] = useState<ApplicationSubmission[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ApplicationSubmission[]) : [];
    } catch {
      return [];
    }
  });
  const [showSavedList, setShowSavedList] = useState(false);

  // Sync incoming preset when user clicks a specific skill, volunteer role, or mentor
  useEffect(() => {
    if (!preset) return;
    setApplicationType(preset.type);
    setLatestReceipt(null);
    setErrors({});
    if (preset.programOrTrack) {
      setSelectedProgramOrTrack(preset.programOrTrack);
    } else if (preset.type === 'skill') {
      setSelectedProgramOrTrack(SKILL_TRACKS[0].title);
    } else if (preset.type === 'volunteer') {
      setSelectedProgramOrTrack(VOLUNTEER_PROGRAMS[0].title);
    } else {
      setSelectedProgramOrTrack(MENTORSHIP_TRACKS[0]);
    }
    setPreferredMentor(preset.preferredMentor || '');
    if (preset.type === 'skill') {
      setAvailability('In-Person Workshop (Weekday)');
    } else if (preset.type === 'volunteer') {
      setAvailability('4–6 hours / week');
    } else if (preset.type === 'mentee') {
      setAvailability('3–4 hours / week');
    } else {
      setAvailability('2 hours / month');
    }
  }, [preset]);

  const handleTypeSwitch = (nextType: 'skill' | 'volunteer' | 'mentee' | 'mentor') => {
    setApplicationType(nextType);
    setLatestReceipt(null);
    setErrors({});
    if (nextType === 'skill') {
      setSelectedProgramOrTrack(SKILL_TRACKS[0].title);
      setPreferredMentor('');
      setAvailability('In-Person Workshop (Weekday)');
    } else if (nextType === 'volunteer') {
      setSelectedProgramOrTrack(VOLUNTEER_PROGRAMS[0].title);
      setPreferredMentor('');
      setAvailability('4–6 hours / week');
    } else if (nextType === 'mentee') {
      setSelectedProgramOrTrack(MENTORSHIP_TRACKS[0]);
      setAvailability('3–4 hours / week');
    } else {
      setSelectedProgramOrTrack(MENTORSHIP_TRACKS[0]);
      setPreferredMentor('');
      setAvailability('2 hours / month');
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'Please enter your full name (at least 3 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{10,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid phone number (e.g. +234 803 000 0000 or 08030000000).';
    }
    if (motivation.trim().length < 20) {
      nextErrors.motivation =
        'Share a brief note on your goals or community interest (at least 20 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const submission: ApplicationSubmission = {
      id: `TYGN-${Math.floor(100000 + Math.random() * 900000)}`,
      type: applicationType,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      state: stateOfResidence,
      selectedProgramOrTrack,
      preferredMentor: preferredMentor || undefined,
      availability,
      motivation: motivation.trim(),
      submittedAt: new Date().toLocaleDateString('en-NG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    const updated = [submission, ...savedApplications];
    setSavedApplications(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues gracefully
    }

    setLatestReceipt(submission);
    setFullName('');
    setEmail('');
    setPhone('');
    setMotivation('');
    setErrors({});
  };

  const handleRemoveApplication = (id: string) => {
    const updated = savedApplications.filter((item) => item.id !== id);
    setSavedApplications(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues gracefully
    }
  };

  const typeLabelMap: Record<ApplicationSubmission['type'], string> = {
    skill: 'Skill Training',
    volunteer: 'Volunteer',
    mentee: 'Mentee',
    mentor: 'Mentor',
  };

  return (
    <section id="apply" className="scroll-mt-20 bg-white py-12 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Context & Saved Submissions Toggle */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#006B3F] mb-3">
                Program Enrollment · Tuition-Free Christian Cohort
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2318] tracking-tight text-balance">
                Take your place in making Nigeria greater.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2D4A3B]">
                Enroll in a hands-on skill empowerment track, serve as a field
                volunteer, join a 16-week Christian mentee cohort, or volunteer
                two hours a month as a mentor. State leads respond within 5
                working days.
              </p>
            </div>

            <div className="p-6 bg-[#F7FAF8] border border-[#D8E6DE] rounded-xl space-y-3 text-sm text-[#1F3A2C]">
              <p className="font-display font-semibold text-[#0B2318]">
                What happens after you apply?
              </p>
              <ol className="space-y-2 text-xs leading-relaxed text-[#2D4A3B]">
                <li>01. Your application is routed to your selected state chapter lead.</li>
                <li>02. Skill trainees and volunteers attend a Saturday welcome fellowship &amp; orientation.</li>
                <li>03. Mentees receive mentor pairing details 7 days before cohort kickoff.</li>
              </ol>
            </div>

            {savedApplications.length > 0 && (
              <div className="border border-[#D8E6DE] rounded-xl p-5 bg-white">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-semibold text-[#0B2318]">
                      Your Saved Applications ({savedApplications.length})
                    </p>
                    <p className="text-xs text-[#526D5E]">
                      Stored locally on this browser
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSavedList((prev) => !prev)}
                    className="px-3 py-1.5 text-xs font-semibold text-[#006B3F] border border-[#D8E6DE] hover:border-[#006B3F] rounded-lg transition-colors cursor-pointer"
                  >
                    {showSavedList ? 'Hide List' : 'View Saved'}
                  </button>
                </div>

                {showSavedList && (
                  <ul className="mt-4 pt-4 border-t border-[#EBF2EE] space-y-3">
                    {savedApplications.map((app) => (
                      <li
                        key={app.id}
                        className="flex items-start justify-between gap-3 text-xs p-3 bg-[#F7FAF8] border border-[#D8E6DE] rounded-lg"
                      >
                        <div>
                          <p className="font-mono font-medium text-[#006B3F]">{app.id}</p>
                          <p className="font-semibold text-[#0B2318] mt-0.5">
                            {app.selectedProgramOrTrack}
                          </p>
                          <p className="text-[#526D5E] mt-0.5">
                            {typeLabelMap[app.type] ?? app.type} · {app.state} · {app.submittedAt}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveApplication(app.id)}
                          aria-label={`Withdraw application ${app.id}`}
                          className="p-1.5 text-[#526D5E] hover:text-red-700 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Interactive Application Form or Confirmation Receipt */}
          <div className="lg:col-span-7">
            <div className="border border-[#D8E6DE] rounded-2xl p-4 sm:p-8 bg-white">
              {/* Role Mode Tabs */}
              <div
                role="tablist"
                aria-label="Choose application pathway"
                className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 bg-[#F2F7F4] border border-[#D8E6DE] rounded-lg mb-6 sm:mb-7"
              >
                {(
                  [
                    {id: 'skill', label: 'Skill Training'},
                    {id: 'volunteer', label: 'Volunteer'},
                    {id: 'mentee', label: 'Mentee'},
                    {id: 'mentor', label: 'Mentor'},
                  ] as const
                ).map((tab) => {
                  const active = applicationType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleTypeSwitch(tab.id)}
                      className={`min-h-[40px] py-2 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#006B3F] text-white'
                          : 'text-[#1F3A2C] hover:text-[#006B3F]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {latestReceipt ? (
                <div className="p-6 sm:p-8 bg-[#F7FAF8] border border-[#006B3F]/40 rounded-xl space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#006B3F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#006B3F]">
                        Application Confirmed · Reference {latestReceipt.id}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#0B2318] mt-1">
                        Thank you, {latestReceipt.fullName}.
                      </h3>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#D8E6DE] text-sm">
                    <div>
                      <dt className="text-xs text-[#526D5E]">Pathway</dt>
                      <dd className="font-semibold text-[#0B2318] mt-0.5">
                        {typeLabelMap[latestReceipt.type]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#526D5E]">Chapter State</dt>
                      <dd className="font-semibold text-[#0B2318] mt-0.5">
                        {latestReceipt.state}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#526D5E]">Selected Program / Track</dt>
                      <dd className="font-semibold text-[#0B2318] mt-0.5">
                        {latestReceipt.selectedProgramOrTrack}
                        {latestReceipt.preferredMentor
                          ? ` (Requested Mentor: ${latestReceipt.preferredMentor})`
                          : ''}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-sm text-[#2D4A3B]">
                    Your {latestReceipt.state} chapter coordinator will send
                    orientation and fellowship details to{' '}
                    <span className="font-semibold">{latestReceipt.email}</span>.
                  </p>

                  <button
                    type="button"
                    onClick={() => setLatestReceipt(null)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#006B3F] hover:bg-[#008751] rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="app-full-name"
                        className="block text-xs font-semibold text-[#0B2318] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="app-full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Chinedu Okafor"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8E6DE] rounded-lg text-[#0B2318] focus:outline-none focus:border-[#006B3F]"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="app-email"
                        className="block text-xs font-semibold text-[#0B2318] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="app-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="chinedu@example.com"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8E6DE] rounded-lg text-[#0B2318] focus:outline-none focus:border-[#006B3F]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="app-phone"
                        className="block text-xs font-semibold text-[#0B2318] mb-1.5"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="app-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 803 000 0000"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8E6DE] rounded-lg text-[#0B2318] focus:outline-none focus:border-[#006B3F]"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="app-state"
                        className="block text-xs font-semibold text-[#0B2318] mb-1.5"
                      >
                        State of Residence
                      </label>
                      <select
                        id="app-state"
                        value={stateOfResidence}
                        onChange={(e) => setStateOfResidence(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8E6DE] rounded-lg text-[#0B2318] focus:outline-none focus:border-[#006B3F] cursor-pointer"
                      >
                        {NIGERIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="app-track"
                        className="block text-xs font-semibold text-[#0B2318] mb-1.5"
                      >
                        {applicationType === 'skill'
                          ? 'Skill Empowerment Track'
                          : applicationType === 'volunteer'
                          ? 'Volunteer Track'
                          : 'Mentorship Discipline'}
                      </label>
                      <select
                        id="app-track"
                        value={selectedProgramOrTrack}
                        onChange={(e) => setSelectedProgramOrTrack(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8E6DE] rounded-lg text-[#0B2318] focus:outline-none focus:border-[#006B3F] cursor-pointer"
                      >
                        {applicationType === 'skill'
                          ? SKILL_TRACKS.map((sk) => (
                              <option key={sk.id} value={sk.title}>
                                {sk.title}
                              </option>
                            ))
                          : applicationType === 'volunteer'
                          ? VOLUNTEER_PROGRAMS.map((prog) => (
                              <option key={prog.id} value={prog.title}>
                                {prog.title}
                              </option>
                            ))
                          : MENTORSHIP_TRACKS.map((track) => (
                              <option key={track} value={track}>
                                {track}
                              </option>
                            ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="app-availability"
                        className="block text-xs font-semibold text-[#0B2318] mb-1.5"
                      >
                        {applicationType === 'skill'
                          ? 'Preferred Learning Format'
                          : 'Weekly / Monthly Availability'}
                      </label>
                      <select
                        id="app-availability"
                        value={availability}
                        onChange={(e) => setAvailability(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8E6DE] rounded-lg text-[#0B2318] focus:outline-none focus:border-[#006B3F] cursor-pointer"
                      >
                        {applicationType === 'skill' ? (
                          <>
                            <option value="In-Person Workshop (Weekday)">
                              In-Person Workshop (Weekday)
                            </option>
                            <option value="In-Person Hub (Saturday Cohort)">
                              In-Person Hub (Saturday Cohort)
                            </option>
                            <option value="Hybrid / Virtual Cohort">
                              Hybrid / Virtual Cohort
                            </option>
                          </>
                        ) : applicationType === 'mentor' ? (
                          <>
                            <option value="2 hours / month">2 hours / month</option>
                            <option value="4 hours / month">4 hours / month</option>
                            <option value="Workshop Guest Speaker">
                              Workshop Guest Speaker
                            </option>
                          </>
                        ) : (
                          <>
                            <option value="3–4 hours / week">3–4 hours / week</option>
                            <option value="4–6 hours / week">4–6 hours / week</option>
                            <option value="6+ hours / week (Weekends)">
                              6+ hours / week (Weekends)
                            </option>
                          </>
                        )}
                      </select>
                    </div>
                  </div>

                  {applicationType === 'mentee' && (
                    <div>
                      <label
                        htmlFor="app-mentor-choice"
                        className="block text-xs font-semibold text-[#0B2318] mb-1.5"
                      >
                        Preferred Mentor (Optional)
                      </label>
                      <select
                        id="app-mentor-choice"
                        value={preferredMentor}
                        onChange={(e) => setPreferredMentor(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8E6DE] rounded-lg text-[#0B2318] focus:outline-none focus:border-[#006B3F] cursor-pointer"
                      >
                        <option value="">Match me automatically with an available Christian mentor</option>
                        {MENTOR_PROFILES.map((mentor) => (
                          <option key={mentor.id} value={mentor.name}>
                            {mentor.name} — {mentor.discipline} ({mentor.city})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="app-motivation"
                      className="block text-xs font-semibold text-[#0B2318] mb-1.5"
                    >
                      {applicationType === 'skill'
                        ? 'What skill do you hope to master and build with?'
                        : applicationType === 'mentor'
                        ? 'Professional Background & Christian Mentoring Focus'
                        : 'Why would you like to join this cohort?'}
                    </label>
                    <textarea
                      id="app-motivation"
                      rows={4}
                      value={motivation}
                      onChange={(e) => setMotivation(e.target.value)}
                      placeholder={
                        applicationType === 'skill'
                          ? 'Share your learning goals, current experience level, and how you hope to use this skill to support your family and community...'
                          : applicationType === 'mentor'
                          ? 'Briefly describe your field experience and how you are excited to disciple and coach young Nigerians...'
                          : 'Share your relevant interests, church/community fellowship goals, or what you hope to build during the cohort...'
                      }
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8E6DE] rounded-lg text-[#0B2318] focus:outline-none focus:border-[#006B3F]"
                    />
                    {errors.motivation && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {errors.motivation}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#526D5E]">
                      Zero tuition or application fees · Open across all 36 states &amp; FCT.
                    </p>
                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#006B3F] hover:bg-[#008751] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3F]"
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
