import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Values from '../components/Values';
import Projects from '../components/Projects';
import ProcessShowcase from '../components/ProcessShowcase';
import Footer from '../components/Footer';
import SectionCompartment from '../components/SectionCompartment';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

const Home = () => {
  const { t } = useLanguage();

  useDocumentMeta(
    t(
      'Razlo Digital Studio — AI SEO, Web Development & Video Production',
      'Razlo Digital Studio — Agência Digital, Criação de Sites & Vídeo | Luanda'
    ),
    t(
      'Razlo Digital Studio is a bilingual creative technology studio in Luanda, Angola specializing in web development, brand identity, AI SEO, AI media, and cinematic video production.',
      'A Razlo Digital Studio é uma agência digital em Luanda, Angola, especializada em criação de sites, AI SEO, identidade visual e produção cinematográfica.'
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
        <Values />
      </SectionCompartment>
      <SectionCompartment id="projects">
        <Projects />
      </SectionCompartment>
      <SectionCompartment id="process">
        <ProcessShowcase />
      </SectionCompartment>
      <SectionCompartment id="footer">
        <Footer />
      </SectionCompartment>
    </div>
  );
};

export default Home;
