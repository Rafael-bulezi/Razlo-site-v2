import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FilterBar from '../components/Works/FilterBar';
import ProjectCard from '../components/Works/ProjectCard';
import VideoCard from '../components/Works/VideoCard';
import ProjectDetail from '../components/Works/ProjectDetail';
import { PROJECTS } from '../data/projects';
import { Category, Project } from '../types/project';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const Works = () => {
  useDocumentMeta(
    'Works — Razlo Digital Studio',
    'Browse our portfolio of web development, video production, brand identity, and AI media projects.'
  );

  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  const selectedIndex = selectedProject ? filtered.indexOf(selectedProject) : -1;

  const handlePrev = () => {
    if (selectedIndex > 0) setSelectedProject(filtered[selectedIndex - 1]);
  };
  const handleNext = () => {
    if (selectedIndex < filtered.length - 1) setSelectedProject(filtered[selectedIndex + 1]);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 px-5 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
        {/* Page header */}
        <div className="mb-12">
          <p className="text-[#B15D2E] dark:text-[#FFB692] text-xs font-medium tracking-[0.2em] uppercase mb-3">
            Portfolio
          </p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#0E0E0E] dark:text-white leading-tight mb-8">
            Our works
          </h1>
          <FilterBar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        </div>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project, i) =>
              project.videoUrl ? (
                <VideoCard
                  key={project.id}
                  project={project}
                  index={i}
                  onClick={() => setSelectedProject(project)}
                />
              ) : (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onClick={() => setSelectedProject(project)}
                />
              )
            )}
          </div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-[#0E0E0E]/40 dark:text-white/40">
            No projects in this category yet.
          </div>
        )}
      </main>

      <Footer />

      {/* Project detail modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onPrev={handlePrev}
            onNext={handleNext}
            hasPrev={selectedIndex > 0}
            hasNext={selectedIndex < filtered.length - 1}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Works;
