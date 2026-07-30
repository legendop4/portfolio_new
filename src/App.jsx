import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import Projects from './components/Projects';
import ToolGlobe from './components/ToolGlobe';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Articles from './components/Articles';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import TerminalModal from './components/TerminalModal';
import CommandPalette from './components/CommandPalette';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [scanlines, setScanlines] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Sync darkMode state to <html> element — CSS vars live on :root so must be set here
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.remove('light');
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [darkMode]);

  // Global Keyboard Shortcuts (Ctrl + ~, Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '`' || e.key === '~')) {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={`min-h-screen ${scanlines ? 'scanlines' : ''}`}>
      {/* Top Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        scanlines={scanlines}
        setScanlines={setScanlines}
        openTerminal={() => setTerminalOpen(true)}
        openCommandPalette={() => setCommandPaletteOpen(true)}
        openResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Main Sections */}
      <main>
        <Hero
          openResumeModal={() => setResumeModalOpen(true)}
          openTerminal={() => setTerminalOpen(true)}
        />
        <MarqueeTicker />
        <Projects setSelectedProject={setSelectedProject} />
        <div id="globe">
          <ToolGlobe />
        </div>
        <Skills />
        <Certifications />
        <Articles />
        <Education />
        <Contact />
        <div className="py-8">
          <MarqueeTicker />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Overlays & Modals */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <TerminalModal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        openTerminal={() => setTerminalOpen(true)}
        openResumeModal={() => setResumeModalOpen(true)}
      />
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </div>
  );
}
