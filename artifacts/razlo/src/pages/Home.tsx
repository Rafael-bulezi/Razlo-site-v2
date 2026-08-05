import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Expertise from '../components/Expertise';
import Projects from '../components/Projects';
import ProtocolShowcase from '../components/ProtocolShowcase';
import Footer from '../components/Footer';
import BlobReveal from '../components/BlobReveal';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const Home = () => {
  useDocumentMeta(
    'Razlo Digital Studio — AI SEO, Web & Video',
    'Razlo Digital Studio is a creative technology agency specializing in AI SEO, immersive web development, and cinematic video production. Based in Luanda.'
  );

  return (
    <>
      <Navbar />
      <div className="dark">
        <Hero />
      </div>
      <BlobReveal>
        <Expertise />
      </BlobReveal>
      <BlobReveal className="dark" delay={0.05}>
        <Projects />
      </BlobReveal>
      <BlobReveal delay={0.05}>
        <ProtocolShowcase />
      </BlobReveal>
      <BlobReveal>
        <Footer />
      </BlobReveal>
    </>
  );
};

export default Home;
