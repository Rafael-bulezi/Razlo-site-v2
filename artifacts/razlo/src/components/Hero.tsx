import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/projects';
import { Project } from '../types/project';
import { useCurtain } from './Curtain';
import { preloadRoute } from '../lib/routePrefetch';
import { optimizeCloudinaryUrl } from '../lib/utils';
import ProjectDetail from './Works/ProjectDetail';
import './Hero.css';

interface HeroTile {
  id: string;
  tileClass: string;
  tag: string;
  lines: string[];
  image: string;
  alt: string;
  route?: string;
  projectId?: string;
}

const HERO_TILES: HeroTile[] = [
  {
    id: 'tile-1',
    tileClass: 'hb-tile-1',
    tag: 'Brand',
    lines: ['CULTURE'],
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1775924514/A_high-end_editorial_202604111718_rfhgga.jpg',
    alt: 'Razlo creative direction — Culture',
    route: '/about',
  },
  {
    id: 'tile-2',
    tileClass: 'hb-tile-2',
    tag: 'Digital',
    lines: ['LUANDA'],
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1772994247/veloria-git-main-rafael-bulezis-projects.vercel.app__sycozm.webp',
    alt: 'Veloria coastal digital web experience in Luanda',
    projectId: '01',
  },
  {
    id: 'tile-3',
    tileClass: 'hb-tile-3',
    tag: 'Film',
    lines: ['STORIES'],
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773073079/Whisk_c451e4d9353ac399ab1438a486573712dr_d8hsrf.jpg',
    alt: 'Law and Order cinematic film production — Stories',
    projectId: '13',
  },
  {
    id: 'tile-4',
    tileClass: 'hb-tile-4',
    tag: 'Brand',
    lines: ['AUTHENTIC'],
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1775924519/keep_the_image_202604111713_jkcq2i.jpg',
    alt: 'Founder Rafael Bulezi — Authentic',
    route: '/about',
  },
  {
    id: 'tile-5',
    tileClass: 'hb-tile-5',
    tag: 'Digital',
    lines: ['DETAILS'],
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1786785301/file_00000000dd2071f4b0fc8f0d1fbf30ce_i7qm0r.png',
    alt: 'Razlo editorial visual world — Details',
    route: '/works',
  },
];

const FEATURED_MODAL_IDS = ['01', '13'];

export default function Hero() {
  const { navigate } = useCurtain();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const modalProjects = FEATURED_MODAL_IDS
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter(Boolean) as Project[];
  const selectedIndex = selectedProject
    ? modalProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handleTileClick = (tile: HeroTile) => {
    if (tile.projectId) {
      const proj = PROJECTS.find((p) => p.id === tile.projectId);
      if (proj) {
        setSelectedProject(proj);
        return;
      }
    }
    if (tile.route) {
      navigate(tile.route);
    }
  };

  return (
    <>
      <section className="hero-bento-sec">
        <div className="hero-bento-inner">
          <div className="hero-copy">
            <p className="hero-kicker">
              Based in <b>Luanda</b>
            </p>

            <h1 className="hero-title">
              <span className="hero-title-line">Digital</span>
              <span className="hero-title-line">experiences</span>
              <span className="hero-title-line">
                that <span className="hero-move-pill razlo-glass-pill"><em>move</em></span>
              </span>
              <span className="hero-title-line">people.</span>
            </h1>

            <p className="hero-lede">
              Websites, brands and films made to move people.
            </p>

            <a
              className="hero-cta"
              href="/works"
              onPointerEnter={() => preloadRoute('/works')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/works');
              }}
            >
              View our work <span className="hero-cta-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="hero-grid">
            {HERO_TILES.map((tile) => (
              <button
                key={tile.id}
                type="button"
                className={`hb-tile ${tile.tileClass}`}
                onPointerEnter={() => tile.route && preloadRoute(tile.route)}
                onClick={() => handleTileClick(tile)}
                aria-label={`${tile.tag} — ${tile.lines.join(' ')}`}
              >
                <img
                  src={optimizeCloudinaryUrl(tile.image, 960)}
                  alt={tile.alt}
                  loading="eager"
                  decoding="async"
                />
                <span className="hb-scrim" />
                <span className="hb-tag">{tile.tag}</span>
                <div className="hb-caption">
                  <p className="hb-headline">
                    {tile.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </p>
                  <span className="hb-dash" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onPrev={() => selectedIndex > 0 && setSelectedProject(modalProjects[selectedIndex - 1])}
            onNext={() => selectedIndex < modalProjects.length - 1 && setSelectedProject(modalProjects[selectedIndex + 1])}
            hasPrev={selectedIndex > 0}
            hasNext={selectedIndex < modalProjects.length - 1}
          />
        )}
      </AnimatePresence>
    </>
  );
}
