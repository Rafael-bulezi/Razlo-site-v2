import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MovingArchiveShowcase from '../components/Works/MovingArchiveShowcase';
import SectionCompartment from '../components/SectionCompartment';
import { WORKS_PROJECTS } from '../data/projects';
import { Project } from '../types/project';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { lockBodyScroll } from '../lib/scrollLock';
import { useLanguage } from '../i18n/LanguageContext';
import './Works.css';

const loadProjectDetail = () => import('../components/Works/ProjectDetail');
const loadStudioCoversFan = () => import('../components/Works/StudioCoversFan');
const LazyProjectDetail = lazy(loadProjectDetail);
const LazyStudioCoversFan = lazy(loadStudioCoversFan);

export default function Works() {
  const { t } = useLanguage();

  useDocumentMeta(
    t(
      'Our Work — Websites, Web Apps & Brand Design | Razlo.digital Luanda',
      'Nosso Trabalho — Websites, Web Apps e Design | Razlo.digital Luanda'
    ),
    t(
      "Browse Razlo.digital's portfolio of websites, interactive web apps, and brand design crafted for clients in Angola and worldwide.",
      'Explore o portfólio da Razlo.digital com websites, aplicações web interativas e design de marca criados em Angola e para o mundo.'
    ),
    '/works'
  );

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalMounted, setModalMounted] = useState(false);
  const [vaultOpen, setVaultOpen] = useState(false);

  const selectedIndex = selectedProject
    ? WORKS_PROJECTS.findIndex((project) => project.id === selectedProject.id)
    : -1;

  const handleSelectProject = useCallback((project: Project) => {
    void loadProjectDetail();
    setModalMounted(true);
    setSelectedProject(project);
  }, []);

  const handleOpenVault = useCallback(() => {
    void loadStudioCoversFan();
    setVaultOpen(true);
  }, []);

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
          onSelectProject={handleSelectProject}
          onOpenVault={handleOpenVault}
        />
      </SectionCompartment>

      <SectionCompartment id="footer">
        <Footer />
      </SectionCompartment>

      {/* ============ PROJECT CASE STUDY LIGHTBOX ============ */}
      {modalMounted && (
        <Suspense fallback={null}>
          <LazyProjectDetail
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onPrev={() => selectedIndex > 0 && setSelectedProject(WORKS_PROJECTS[selectedIndex - 1])}
            onNext={() =>
              selectedIndex < WORKS_PROJECTS.length - 1 &&
              setSelectedProject(WORKS_PROJECTS[selectedIndex + 1])
            }
            hasPrev={selectedIndex > 0}
            hasNext={selectedIndex < WORKS_PROJECTS.length - 1}
          />
        </Suspense>
      )}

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
              <Suspense fallback={null}>
                <LazyStudioCoversFan />
              </Suspense>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
