import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectDetail from '../components/Works/ProjectDetail';
import MovingArchiveShowcase from '../components/Works/MovingArchiveShowcase';
import StudioCoversFan from '../components/Works/StudioCoversFan';
import SectionCompartment from '../components/SectionCompartment';
import { PROJECTS } from '../data/projects';
import { Project } from '../types/project';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { lockBodyScroll } from '../lib/scrollLock';
import { useLanguage } from '../i18n/LanguageContext';
import './Works.css';

export default function Works() {
  const { t } = useLanguage();

  useDocumentMeta(
    t(
      'Our Work — Web Design & Branding Projects | Razlo.digital Luanda',
      'Nosso Trabalho — Web Design & Branding | Razlo.digital Luanda'
    ),
    t(
      "Browse Razlo.digital's portfolio of websites, brand identities, AI media, and video projects built for clients in Angola and across Africa.",
      'Explore o portfólio da Razlo.digital com websites, identidades visuais, média com IA e filmes criados em Angola e para toda a África.'
    ),
    '/works'
  );

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [vaultOpen, setVaultOpen] = useState(false);

  const selectedIndex = selectedProject
    ? PROJECTS.findIndex((project) => project.id === selectedProject.id)
    : -1;

  useEffect(() => {
    if (!selectedProject) return;
    return lockBodyScroll('project-detail');
  }, [selectedProject]);

  useEffect(() => {
    if (!vaultOpen) return;
    const releaseScrollLock = lockBodyScroll('works-vault');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVaultOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      releaseScrollLock();
      window.removeEventListener('keydown', onKey);
    };
  }, [vaultOpen]);

  return (
    <div className="wk">
      <Navbar />

      <SectionCompartment id="works-showcase" initialInView>
        <MovingArchiveShowcase
          onSelectProject={setSelectedProject}
          onOpenVault={() => setVaultOpen(true)}
        />
      </SectionCompartment>

      <SectionCompartment id="footer">
        <Footer />
      </SectionCompartment>

      {/* ============ PROJECT CASE STUDY LIGHTBOX ============ */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onPrev={() => selectedIndex > 0 && setSelectedProject(PROJECTS[selectedIndex - 1])}
            onNext={() =>
              selectedIndex < PROJECTS.length - 1 &&
              setSelectedProject(PROJECTS[selectedIndex + 1])
            }
            hasPrev={selectedIndex > 0}
            hasNext={selectedIndex < PROJECTS.length - 1}
          />
        )}
      </AnimatePresence>

      {/* ============ EASTER-EGG STUDIO COVERS & POSTERS VAULT LIGHTBOX ============ */}
      {vaultOpen && (
        <div
          className="wk-vault-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={t('Studio covers and posters vault', 'Cofre de capas e cartazes do estúdio')}
          onClick={(e) => {
            if (e.target === e.currentTarget) setVaultOpen(false);
          }}
        >
          <div className="wk-vault-modal">
            <button
              type="button"
              className="wk-vault-close"
              aria-label={t('Close studio covers vault', 'Fechar cofre de capas do estúdio')}
              onClick={() => setVaultOpen(false)}
            >
              <X size={18} />
            </button>
            <div className="wk-vault-body">
              <StudioCoversFan />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
