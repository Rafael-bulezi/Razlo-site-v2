import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Values from '../components/Values';
import Projects from '../components/Projects';
import ProcessShowcase from '../components/ProcessShowcase';
import Footer from '../components/Footer';
import SectionCompartment from '../components/SectionCompartment';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const Home = () => {
  useDocumentMeta(
    'Razlo Digital Studio — AI SEO, Web & Video',
    'Razlo Digital Studio is a creative technology agency specializing in AI SEO, immersive web development, and cinematic video production. Based in Luanda.'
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
