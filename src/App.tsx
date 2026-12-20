import { useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { InquiryModal } from './components/InquiryModal';
import { ProjectModal } from './components/ProjectModal';
import { type PageRoute, type ProjectItem } from './data/siteData';

const SCROLL_SECTIONS = ['home', 'about', 'services', 'work', 'pricing'];

function getInitialRoute(): PageRoute {
  if (typeof window !== 'undefined' && window.location.hash === '#/contact') {
    return 'contact';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState('General Inquiry');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleOpenInquiry = useCallback((topic: string) => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
  }, []);

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    if (page === 'contact') {
      window.history.replaceState(null, '', '#/contact');
      if (sectionId && sectionId !== 'contact-hero' && sectionId !== 'inquiry-form-section') {
        requestAnimationFrame(() => {
          setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    window.history.replaceState(null, '', '#/');
    if (sectionId && sectionId !== 'home') {
      setActiveSection(
        sectionId === 'business-services' || sectionId === 'student-services'
          ? 'services'
          : sectionId
      );
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      });
    } else {
      setActiveSection('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') return;

    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = 'home';
      for (const id of SCROLL_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Header
        currentPage={currentPage}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {currentPage === 'home' ? (
        <HomePage
          onOpenInquiry={handleOpenInquiry}
          onSelectProject={setSelectedProject}
          onNavigate={handleNavigate}
        />
      ) : (
        <ContactPage />
      )}

      <Footer currentPage={currentPage} onNavigate={handleNavigate} />

      <InquiryModal
        isOpen={inquiryOpen}
        topic={inquiryTopic}
        onClose={() => setInquiryOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleOpenInquiry}
      />
      <Analytics />
    </div>
  );
}
