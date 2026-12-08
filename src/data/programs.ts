import volunteerTechWorkshopImg from '../assets/images/volunteer_tech_workshop_1796730894667.jpg';
import volunteerCommunityDriveImg from '../assets/images/volunteer_community_drive_1796730893091.jpg';
import mentorAdaoraImg from '../assets/images/mentor_portrait_adaora_1796730893078.jpg';
import mentorTundeImg from '../assets/images/mentor_portrait_tunde_1796730895505.jpg';

export type SkillCategory =
  | 'All'
  | 'Digital & Tech'
  | 'Vocational & Trades'
  | 'Agribusiness'
  | 'Creative & Media';

export interface SkillTrack {
  id: string;
  title: string;
  category: Exclude<SkillCategory, 'All'>;
  duration: string;
  schedule: string;
  format: 'In-Person Hub' | 'Hybrid' | 'Practical Workshop';
  hubs: string;
  seatsAvailable: number;
  toolsIncluded: string;
  outcome: string;
  summary: string;
}

export type VolunteerTrackCategory =
  | 'All'
  | 'Education'
  | 'Technology'
  | 'Environment'
  | 'Public Health';

export interface VolunteerProgram {
  id: string;
  title: string;
  category: Exclude<VolunteerTrackCategory, 'All'>;
  location: string;
  state: string;
  mode: 'On-Site' | 'Hybrid' | 'Remote';
  commitment: string;
  duration: string;
  openSpots: number;
  startDate: string;
  summary: string;
  responsibilities: string[];
  trainingProvided: string;
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
}

export type MentorDiscipline =
  | 'All'
  | 'Tech & Digital'
  | 'Civic Leadership'
  | 'Public Health'
  | 'Clean Energy';

export interface MentorProfile {
  id: string;
  name: string;
  role: string;
  organization: string;
  city: string;
  discipline: Exclude<MentorDiscipline, 'All'>;
  experienceYears: number;
  cohortSeats: number;
  bio: string;
  focusAreas: string[];
  portraitUrl?: string;
  initials: string;
}

export interface MentorshipPhase {
  step: string;
  timeframe: string;
  title: string;
  menteeDetail: string;
  mentorDetail: string;
}

export interface ImpactStory {
  id: string;
  name: string;
  role: string;
  chapter: string;
  outcomeMetric: string;
  quote: string;
}

export interface RegionalChapter {
  zone: string;
  hubCity: string;
  statesCovered: string;
  coordinator: string;
  activeVolunteers: number;
  nextOrientation: string;
}

export interface ApplicationSubmission {
  id: string;
  type: 'skill' | 'volunteer' | 'mentee' | 'mentor';
  fullName: string;
  email: string;
  phone: string;
  state: string;
  selectedProgramOrTrack: string;
  preferredMentor?: string;
  availability: string;
  motivation: string;
  submittedAt: string;
}

export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu',
  'FCT Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
  'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
  'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];

export const HERO_STATS = [
  {
    value: '14,800+',
    label: 'Youth Trained & Deployed',
    context: 'Skills, service & faith cohorts (2021–2026)',
  },
  {
    value: '6,340',
    label: 'Vocational & Tech Graduates',
    context: 'Tuition-free practical empowerment',
  },
  {
    value: '1,420',
    label: 'Christian Mentor Pairings',
    context: '91% 16-week completion rate',
  },
  {
    value: '86,400 hrs',
    label: 'Compassion & Service Hours',
    context: 'Verified church & civic outreaches',
  },
];

export const MISSION_PILLARS = [
  {
    number: '01.',
    title: 'Christian Character & Servant Leadership',
    description:
      'Rooted in Christ-centered stewardship, integrity, and compassion (Matthew 5:14–16), we raise young Nigerians who lead with humility, accountability, and moral courage.',
    detail: 'Weekly fellowship devotionals · Marketplace ethics seminar',
  },
  {
    number: '02.',
    title: 'Practical Skill Empowerment',
    description:
      'Tuition-free 8-to-12 week hands-on workshops equipping youth with high-demand technical, vocational, and agribusiness trades to achieve dignified self-reliance.',
    detail: 'Starter toolkits & industry-recognized completion certificates',
  },
  {
    number: '03.',
    title: 'Faith-Driven Community Volunteering',
    description:
      'Putting faith into action through neighborhood school literacy drives, Christian medical & welfare outreaches, and environmental stewardship across local communities.',
    detail: 'Verified civic service logs & chapter leadership pathways',
  },
  {
    number: '04.',
    title: 'Discipleship & Career Mentorship',
    description:
      'Every participant is paired for 16 weeks with an experienced Christian professional—engineer, artisan master, educator, or founder—for spiritual and career guidance.',
    detail: 'Bi-weekly 1-on-1 coaching · Capstone enterprise launch',
  },
];

export const SKILL_TRACKS: SkillTrack[] = [
  {
    id: 'skill-web-software',
    title: 'Software Development & Digital Product Craft',
    category: 'Digital & Tech',
    duration: '12 Weeks',
    schedule: 'Tue, Thu & Sat · 10:00–13:00',
    format: 'In-Person Hub',
    hubs: 'Lagos (Yaba), Abuja (Wuse II) & Virtual',
    seatsAvailable: 28,
    toolsIncluded: 'Shared hub workstations, cloud sandbox & portfolio review',
    outcome: 'Deploy 3 real-world civic or SME web applications',
    summary:
      'Master modern HTML/CSS, TypeScript, and UI engineering alongside Christian workplace ethics and freelance client stewardship.',
  },
  {
    id: 'skill-solar-electrical',
    title: 'Solar PV Installation & Electrical Maintenance',
    category: 'Vocational & Trades',
    duration: '10 Weeks',
    schedule: 'Mon, Wed & Fri · 09:00–13:00',
    format: 'Practical Workshop',
    hubs: 'Enugu, Ibadan & Kaduna Workshops',
    seatsAvailable: 20,
    toolsIncluded: 'Multimeter kit, crimping tools & field safety gear',
    outcome: 'Hands-on inverter sizing & residential solar wiring certification',
    summary:
      'Train with certified electrical engineers to install, troubleshoot, and maintain off-grid solar power systems for homes, churches, and small clinics.',
  },
  {
    id: 'skill-tailoring-fashion',
    title: 'Apparel Design, Tailoring & Textile Enterprise',
    category: 'Vocational & Trades',
    duration: '10 Weeks',
    schedule: 'Tue–Fri · 09:30–12:30',
    format: 'Practical Workshop',
    hubs: 'Abuja, Kano & Port Harcourt Centers',
    seatsAvailable: 22,
    toolsIncluded: 'Industrial sewing lab access, drafting rulers & starter fabric pack',
    outcome: 'Produce a 5-piece ready-to-wear line & micro-atelier costing plan',
    summary:
      'Learn pattern drafting, neat garment finishing, and honest pricing stewardship to launch a sustainable fashion or uniform production business.',
  },
  {
    id: 'skill-agribusiness',
    title: 'Climate-Smart Agribusiness & Greenhouse Farming',
    category: 'Agribusiness',
    duration: '8 Weeks',
    schedule: 'Thu–Sat · 08:00–12:00',
    format: 'Practical Workshop',
    hubs: 'Nsukka, Abeokuta & Jos Demo Farms',
    seatsAvailable: 25,
    toolsIncluded: 'Seedling trays, drip-irrigation demo kit & soil testing',
    outcome: 'Manage a live crop cycle from nursery to cooperative market sale',
    summary:
      'Gain practical skills in drip irrigation, poultry/horticulture management, post-harvest preservation, and cooperative financial stewardship.',
  },
  {
    id: 'skill-media-design',
    title: 'Brand Design, Photography & Church/NGO Media',
    category: 'Creative & Media',
    duration: '8 Weeks',
    schedule: 'Wed & Sat · 11:00–14:30',
    format: 'Hybrid',
    hubs: 'Lagos, Benin City & Online Cohort',
    seatsAvailable: 30,
    toolsIncluded: 'Editing lab access, brand templates & camera workshop',
    outcome: 'Build a complete visual brand and livestream production portfolio',
    summary:
      'Equip youth to serve local ministries, non-profits, and Nigerian small businesses with crisp graphic design, video storytelling, and sound media.',
  },
  {
    id: 'skill-data-office',
    title: 'Business Operations, Bookkeeping & Data Literacy',
    category: 'Digital & Tech',
    duration: '8 Weeks',
    schedule: 'Mon & Thu · 16:00–18:30',
    format: 'Hybrid',
    hubs: 'Abuja, Kano, Port Harcourt & Online',
    seatsAvailable: 32,
    toolsIncluded: 'Spreadsheet templates, financial integrity workbook',
    outcome: 'Manage SME ledgers, payroll sheets & grant reporting accurately',
    summary:
      'Build rock-solid competence in spreadsheet modeling, transparent bookkeeping, and administrative leadership rooted in biblical integrity.',
  },
];

export const VOLUNTEER_PROGRAMS: VolunteerProgram[] = [
  {
    id: 'vol-digital-fellows',
    title: 'Neighborhood Digital Skill Coaches',
    category: 'Technology',
    location: 'Yaba & Surulere Hubs, Lagos',
    state: 'Lagos',
    mode: 'On-Site',
    commitment: '6 hrs/week',
    duration: '12 Weeks',
    openSpots: 18,
    startDate: 'Jan 18, 2027',
    featured: true,
    imageUrl: volunteerTechWorkshopImg,
    imageAlt: 'Nigerian youth mentor guiding teenagers on laptops inside a bright Lagos community hub',
    summary:
      'Serve alongside our Lagos tech hub team to coach secondary school youth and parish youth groups in foundational coding, spreadsheets, and safe digital work.',
    responsibilities: [
      'Lead hands-on 2-hour Saturday skill labs for cohorts of 15 learners.',
      'Encourage students through weekly portfolio milestones and peer support.',
      'Collaborate with senior Christian tech mentors on curriculum updates.',
    ],
    trainingProvided: '2-day facilitation & youth discipleship onboarding in Yaba before deployment.',
  },
  {
    id: 'vol-civic-books',
    title: 'Community Literacy & Christian Outreach Drive',
    category: 'Education',
    location: 'Wuse II & Garki, Abuja FCT',
    state: 'FCT Abuja',
    mode: 'On-Site',
    commitment: '5 hrs/week',
    duration: '10 Weeks',
    openSpots: 24,
    startDate: 'Jan 25, 2027',
    featured: true,
    imageUrl: volunteerCommunityDriveImg,
    imageAlt: 'Young Nigerian volunteers wearing crisp white and green shirts organizing school textbooks for a community outreach drive',
    summary:
      'Organize textbook distributions, character-building reading clubs, and youth civic mentorship across partner schools and community fellowships.',
    responsibilities: [
      'Catalog and distribute curriculum-aligned Mathematics, English, and Civic kits.',
      'Facilitate weekly 90-minute reading and values circles with local teachers.',
      'Document inventory and student progress for quarterly transparency reports.',
    ],
    trainingProvided: 'Child safeguarding briefing and community outreach coordination toolkit.',
  },
  {
    id: 'vol-green-corridor',
    title: 'Creation Care & Urban Greening Corps',
    category: 'Environment',
    location: 'Enugu North & Nsukka',
    state: 'Enugu',
    mode: 'On-Site',
    commitment: '4 hrs/week',
    duration: '16 Weeks',
    openSpots: 30,
    startDate: 'Feb 01, 2027',
    summary:
      'Practice faithful stewardship of the land by partnering with local churches and schools to plant native shade trees and build community gardens.',
    responsibilities: [
      'Coordinate bi-weekly tree planting and seedling survival check-ins.',
      'Host waste-sorting and composting workshops at neighborhood markets.',
      'Log GPS coordinates and growth updates for planted saplings.',
    ],
    trainingProvided: 'Native forestry workshop led by regional agricultural extension officers.',
  },
  {
    id: 'vol-health-outreach',
    title: 'Community Compassion & Preventive Health Team',
    category: 'Public Health',
    location: 'Nassarawa & Tarauni, Kano',
    state: 'Kano',
    mode: 'Hybrid',
    commitment: '6 hrs/week',
    duration: '12 Weeks',
    openSpots: 14,
    startDate: 'Feb 08, 2027',
    summary:
      'Support volunteer Christian physicians and community nurses during weekend preventive health screenings, clean-water talks, and family care outreaches.',
    responsibilities: [
      'Assist with compassionate guest check-in and patient flow at outreaches.',
      'Deliver clear, respectful hygiene and maternal nutrition workshops.',
      'Compile anonymized community feedback summaries for partner clinics.',
    ],
    trainingProvided: 'Public health communication certification with partner medical volunteers.',
  },
  {
    id: 'vol-career-mentors-ops',
    title: 'Skill & Mentorship Cohort Coordinator',
    category: 'Education',
    location: 'Port Harcourt & Remote',
    state: 'Rivers',
    mode: 'Remote',
    commitment: '4 hrs/week',
    duration: '16 Weeks',
    openSpots: 10,
    startDate: 'Jan 18, 2027',
    summary:
      'Support pairing logistics, prayerful check-in calls, and demo-day showcase scheduling for skill trainees and mentor-mentee pairs across Nigeria.',
    responsibilities: [
      'Facilitate monthly virtual peer check-ins for assigned trainee and mentee pods.',
      'Help coordinate apprenticeship placements with partner employers.',
      'Prepare concise cohort progress briefs for regional chapter leads.',
    ],
    trainingProvided: 'Remote program coordination and pastoral care facilitation playbook.',
  },
  {
    id: 'vol-solar-microgrid',
    title: 'Solar Light & Clean Energy Mission Team',
    category: 'Environment',
    location: 'Ibadan & Abeokuta',
    state: 'Oyo',
    mode: 'Hybrid',
    commitment: '5 hrs/week',
    duration: '12 Weeks',
    openSpots: 16,
    startDate: 'Feb 15, 2027',
    summary:
      'Apply vocational solar skills to install study lighting in rural community reading rooms and coach youth micro-entrepreneurs on clean energy savings.',
    responsibilities: [
      'Survey rural study halls and youth centers for off-grid lighting needs.',
      'Teach basic solar panel maintenance to local student caretakers.',
      'Support community energy-saving awareness campaigns.',
    ],
    trainingProvided: 'Introductory solar PV safety and community energy audit training.',
  },
];

export const MENTOR_PROFILES: MentorProfile[] = [
  {
    id: 'mentor-adaora',
    name: 'Adaora Nwosu',
    role: 'Principal Product Engineer',
    organization: 'Christian Tech Fellowship & CivicTech Lagos',
    city: 'Lagos',
    discipline: 'Tech & Digital',
    experienceYears: 11,
    cohortSeats: 4,
    portraitUrl: mentorAdaoraImg,
    initials: 'AN',
    bio: 'Mentors young Nigerian believers and graduates transitioning from skill bootcamps into software engineering roles marked by excellence and integrity.',
    focusAreas: ['Frontend & Systems Craft', 'Ethical Tech Leadership', 'Technical Interview Prep'],
  },
  {
    id: 'mentor-tunde',
    name: 'Tunde Adeyemi',
    role: 'Civic & Ministry Operations Director',
    organization: 'Abuja Kingdom Youth Lab',
    city: 'FCT Abuja',
    discipline: 'Civic Leadership',
    experienceYears: 9,
    cohortSeats: 5,
    portraitUrl: mentorTundeImg,
    initials: 'TA',
    bio: 'Guides youth community leaders on servant leadership, transparent non-profit stewardship, social enterprise budgeting, and local parish outreach.',
    focusAreas: ['Servant Leadership', 'Social Enterprise Strategy', 'Transparent Stewardship'],
  },
  {
    id: 'mentor-amina',
    name: 'Dr. Grace Bello',
    role: 'Community Health & Missions Advisor',
    organization: 'Northern Care & Medical Outreach',
    city: 'Jos / Kano',
    discipline: 'Public Health',
    experienceYears: 12,
    cohortSeats: 4,
    initials: 'GB',
    bio: 'Supports nursing, pharmacy, and public health youth designing compassionate community health outreaches and family welfare clinics.',
    focusAreas: ['Medical Outreach Design', 'Rural Health Leadership', 'Compassionate Care'],
  },
  {
    id: 'mentor-chukwudi',
    name: 'Engr. Chukwudi Okafor',
    role: 'Clean Energy & Vocational Master',
    organization: 'South-East Solar & Trade Guild',
    city: 'Enugu',
    discipline: 'Clean Energy',
    experienceYears: 10,
    cohortSeats: 3,
    initials: 'CO',
    bio: 'Coaches engineering trainees and trade apprentices on solar microgrid installation, honest pricing, and building profitable Christian-owned workshops.',
    focusAreas: ['Solar Microgrid Trades', 'Workshop Entrepreneurship', 'Artisan Excellence'],
  },
];

export const MENTORSHIP_PHASES: MentorshipPhase[] = [
  {
    step: '01.',
    timeframe: 'Weeks 1–3',
    title: 'Calling, Character & Skill Charter',
    menteeDetail: 'Clarify your God-given strengths, practical skill goals, and 16-week accountability rhythm with your mentor.',
    mentorDetail: 'Listen prayerfully to your mentee’s aspirations and co-sign a clear 16-week growth charter (2 hrs/month).',
  },
  {
    step: '02.',
    timeframe: 'Weeks 4–9',
    title: 'Craft Mastery & Faithful Habits',
    menteeDetail: 'Complete bi-weekly applied skill tasks—portfolio builds, trade practice, business costing, or field leadership.',
    mentorDetail: 'Provide honest, encouraging feedback during 45-minute bi-weekly sessions rooted in Christian character.',
  },
  {
    step: '03.',
    timeframe: 'Weeks 10–13',
    title: 'Service & Enterprise Capstone',
    menteeDetail: 'Apply your new skill to serve a real community need or launch your first client-ready micro-enterprise.',
    mentorDetail: 'Advise on quality control, ethical pricing, and readiness ahead of the regional showcase.',
  },
  {
    step: '04.',
    timeframe: 'Weeks 14–16',
    title: 'Commissioning & Career Launch',
    menteeDetail: 'Present your work at the TYGN-I Commissioning Day and connect with employers, fellowships, and seed-tool grants.',
    mentorDetail: 'Write formal character & skill endorsements and help open doors to internships or apprenticeships.',
  },
];

export const IMPACT_STORIES: ImpactStory[] = [
  {
    id: 'story-zainab',
    name: 'Deborah Samuel-Ojo',
    role: 'Frontend Developer & Former Skill Trainee',
    chapter: 'Lagos Chapter · Cohort 2025',
    outcomeMetric: 'Completed 12-week Software Craft · Hired full-time within 4 months',
    quote:
      'Joining TYGN-I gave me both technical structure and spiritual encouragement when I was ready to give up. My mentor Adaora prayed with me, reviewed my code every two weeks, and guided me into my first full-time engineering role.',
  },
  {
    id: 'story-emeka',
    name: 'Emeka Nwachukwu',
    role: 'Solar Installation Lead & Trade Graduate',
    chapter: 'Enugu Chapter · Cohort 2024–2026',
    outcomeMetric: 'Installed 38 solar study hubs · Trained 14 younger apprentices',
    quote:
      'The 10-week Solar PV workshop equipped me with real diagnostic tools and honest business practices. Today my small crew wires homes across Enugu and volunteers every quarter to light up rural church reading rooms.',
  },
  {
    id: 'story-fatima',
    name: 'Esther Danladi',
    role: 'Apparel Entrepreneur & Youth Volunteer',
    chapter: 'Abuja FCT Chapter · Cohort 2025',
    outcomeMetric: 'Launched 4-person tailoring studio · Donates 100 school uniforms yearly',
    quote:
      'TYGN-I taught me neat garment finishing, accurate costing, and what it means to honor God through dependable craftsmanship. Our studio now supports four families and equips neighborhood schoolchildren.',
  },
];

export const REGIONAL_CHAPTERS: RegionalChapter[] = [
  {
    zone: 'South-West',
    hubCity: 'Yaba, Lagos',
    statesCovered: 'Lagos, Ogun, Oyo, Osun, Ondo, Ekiti',
    coordinator: 'Oluwaseun Bakare',
    activeVolunteers: 4320,
    nextOrientation: 'Jan 11, 2027',
  },
  {
    zone: 'North-Central',
    hubCity: 'Wuse II, Abuja FCT',
    statesCovered: 'FCT, Benue, Kogi, Kwara, Nasarawa, Niger, Plateau',
    coordinator: 'Grace Danjuma',
    activeVolunteers: 3180,
    nextOrientation: 'Jan 16, 2027',
  },
  {
    zone: 'North-West',
    hubCity: 'Nassarawa GRA, Kano',
    statesCovered: 'Kano, Kaduna, Katsina, Kebbi, Sokoto, Jigawa, Zamfara',
    coordinator: 'Daniel Audu',
    activeVolunteers: 2640,
    nextOrientation: 'Jan 23, 2027',
  },
  {
    zone: 'South-East',
    hubCity: 'Independence Layout, Enugu',
    statesCovered: 'Enugu, Anambra, Imo, Abia, Ebonyi',
    coordinator: 'Chidinma Eze',
    activeVolunteers: 2150,
    nextOrientation: 'Jan 25, 2027',
  },
  {
    zone: 'South-South',
    hubCity: 'GRA Phase II, Port Harcourt',
    statesCovered: 'Rivers, Delta, Edo, Akwa Ibom, Cross River, Bayelsa',
    coordinator: 'Ebiere Tari',
    activeVolunteers: 1690,
    nextOrientation: 'Feb 01, 2027',
  },
  {
    zone: 'North-East',
    hubCity: 'Yola & Bauchi Hubs',
    statesCovered: 'Adamawa, Bauchi, Borno, Gombe, Taraba, Yobe',
    coordinator: 'Bitrus Musa',
    activeVolunteers: 820,
    nextOrientation: 'Feb 06, 2027',
  },
];
