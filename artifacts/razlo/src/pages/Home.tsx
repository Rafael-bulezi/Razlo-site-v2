import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Expertise from '../components/Expertise';
import Projects from '../components/Projects';
import ProtocolShowcase from '../components/ProtocolShowcase';
import Footer from '../components/Footer';
import PillSectionSequence from '../components/PillSectionSequence';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const Home = () => {
  useDocumentMeta(
    'Razlo Digital Studio — AI SEO, Web & Video',
    'Razlo Digital Studio is a creative technology agency specializing in AI SEO, immersive web development, and cinematic video production. Based in Luanda.'
  );

  return (
    <>
      <Navbar />
      <PillSectionSequence
        sections={[
          { id: 'hero', mode: 'dark', children: <Hero /> },
          { id: 'expertise', mode: 'light', children: <Expertise /> },
          { id: 'projects', mode: 'dark', children: <Projects /> },
          { id: 'protocol', mode: 'light', children: <ProtocolShowcase /> },
          { id: 'footer', mode: 'light', children: <Footer /> },
        ]}
      />
    </>
  );
};

export default Home;
