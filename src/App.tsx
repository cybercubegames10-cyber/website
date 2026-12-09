import {useState} from 'react';
import {ApplicationSection, type IntakePreset} from './components/ApplicationSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ImpactSection} from './components/ImpactSection';
import {MentorshipSection} from './components/MentorshipSection';
import {MissionSection} from './components/MissionSection';
import {SkillsSection} from './components/SkillsSection';
import {VolunteeringSection} from './components/VolunteeringSection';
import type {MentorProfile, SkillTrack, VolunteerProgram} from './data/programs';

const DISCIPLINE_TO_TRACK: Record<MentorProfile['discipline'], string> = {
  'Tech & Digital': 'Tech & Digital Careers',
  'Civic Leadership': 'Civic Leadership & Policy',
  'Public Health': 'Public Health Outreach',
  'Clean Energy': 'Clean Energy & Climate Enterprise',
};

export function App() {
  const [intakePreset, setIntakePreset] = useState<IntakePreset | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleEnrollSkill = (skill: SkillTrack) => {
    setIntakePreset({
      type: 'skill',
      programOrTrack: skill.title,
      timestamp: Date.now(),
    });
    scrollToSection('apply');
  };

  const handleApplyForProgram = (program: VolunteerProgram) => {
    setIntakePreset({
      type: 'volunteer',
      programOrTrack: program.title,
      timestamp: Date.now(),
    });
    scrollToSection('apply');
  };

  const handleSelectMentor = (mentor: MentorProfile) => {
    setIntakePreset({
      type: 'mentee',
      programOrTrack: DISCIPLINE_TO_TRACK[mentor.discipline],
      preferredMentor: mentor.name,
      timestamp: Date.now(),
    });
    scrollToSection('apply');
  };

  const handleSelectMentorRole = (role: 'mentee' | 'mentor') => {
    setIntakePreset({
      type: role,
      timestamp: Date.now(),
    });
    scrollToSection('apply');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B2318] overflow-x-clip">
      <Header onJoinClick={() => scrollToSection('apply')} />
      <main className="flex-1">
        <HeroSection
          onExploreSkills={() => scrollToSection('skills')}
          onExploreVolunteering={() => scrollToSection('volunteering')}
          onExploreMentorship={() => scrollToSection('mentorship')}
        />
        <MissionSection />
        <SkillsSection onEnrollSkill={handleEnrollSkill} />
        <VolunteeringSection onApplyForProgram={handleApplyForProgram} />
        <MentorshipSection
          onSelectMentor={handleSelectMentor}
          onSelectMentorRole={handleSelectMentorRole}
        />
        <ImpactSection />
        <ApplicationSection preset={intakePreset} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
