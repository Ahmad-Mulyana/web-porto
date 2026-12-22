import { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import ProjectCatalog from './components/ProjectCatalog';
import ProjectModal from './components/ProjectModal';
import ServicesAndStack from './components/ServicesAndStack';
import AboutAndCerts from './components/AboutAndCerts';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <FeaturedProjects onSelectProject={setSelectedProject} />
        <ProjectCatalog onSelectProject={setSelectedProject} />
        <ServicesAndStack />
        <AboutAndCerts />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
