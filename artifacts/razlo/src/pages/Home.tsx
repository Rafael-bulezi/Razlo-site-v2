import { lazy, Suspense } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import SectionCompartment from '../components/SectionCompartment';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

const Values = lazy(() => import('../components/Values'));
const Projects = lazy(() => import('../components/Projects'));
const ProcessShowcase = lazy(() => import('../components/ProcessShowcase'));
const Footer = lazy(() => import('../components/Footer'));

const Home = () => {
  const { t } = useLanguage();

  useDocumentMeta(
    t(
      'Web Development & SEO Agency in Luanda, Angola | Razlo Digital Studio',
      'Criação de Sites em Luanda | Agência Digital & SEO Angola | Razlo'
    ),
    t(
      'Razlo Digital Studio is a web development and SEO agency in Luanda, Angola. We build fast bilingual websites, brand identities and cinematic video for growing companies.',
      'A Razlo Digital Studio é uma agência digital em Luanda especializada em criação de sites, desenvolvimento web e SEO em Angola. Sites rápidos, marcas fortes e vídeo cinematográfico.'
    ),
    '/'
  );

  return (
    <div className="razlo-home-canvas">
      <Navbar />
      <SectionCompartment id="hero" initialInView>
        <Hero />
      </SectionCompartment>
      <SectionCompartment id="values">
        <Suspense fallback={<div style={{ minHeight: '85vh' }} aria-hidden="true" />}>
          <Values />
        </Suspense>
      </SectionCompartment>
      <SectionCompartment id="projects">
        <Suspense fallback={<div style={{ minHeight: '85vh' }} aria-hidden="true" />}>
          <Projects />
        </Suspense>
      </SectionCompartment>
      <SectionCompartment id="process">
        <Suspense fallback={<div style={{ minHeight: '80vh' }} aria-hidden="true" />}>
          <ProcessShowcase />
        </Suspense>
      </SectionCompartment>
      <SectionCompartment id="footer">
        <Suspense fallback={<div style={{ minHeight: '360px' }} aria-hidden="true" />}>
          <Footer />
        </Suspense>
      </SectionCompartment>
    </div>
  );
};

export default Home;
