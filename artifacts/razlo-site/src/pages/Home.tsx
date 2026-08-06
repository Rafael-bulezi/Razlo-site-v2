import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Expertise from '../components/Expertise';
import Projects from '../components/Projects';
import ProtocolShowcase from '../components/ProtocolShowcase';
import Footer from '../components/Footer';
import SeamReveal from '../components/SeamReveal';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const Home = () => {
  useDocumentMeta(
    'Razlo Digital Studio — AI SEO, Web & Video',
    'Razlo Digital Studio is a creative technology agency specializing in AI SEO, immersive web development, and cinematic video production. Based in Luanda.'
  );

  return (
    <>
      <Navbar />
      <SeamReveal from={<div className="dark"><Hero /></div>}>
        <Expertise />
      </SeamReveal>
      <div className="dark"><Projects /></div>
      <ProtocolShowcase />
      <Footer />
    </>
  );
};

export default Home;
