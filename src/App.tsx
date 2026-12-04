import { AboutEducation } from './components/AboutEducation';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <AboutEducation />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
