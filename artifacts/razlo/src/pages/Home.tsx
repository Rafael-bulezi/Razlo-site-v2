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
