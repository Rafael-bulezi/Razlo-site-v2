import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SmoothImage from '../components/SmoothImage';
import Button from '../components/ui/razlo-button';
import { useCurtain } from '../components/Curtain';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import './About.css';

const FOUNDER_IMAGE = 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1775924519/keep_the_image_202604111713_jkcq2i.jpg';
const INSPIRATION_IMAGE = 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1775924514/A_high-end_editorial_202604111718_rfhgga.jpg';

const PRINCIPLES = [
  { number: '01', title: 'Make it <em>unmistakable.</em>', copy: 'A brand should be recognizable before its logo comes into view.' },
  { number: '02', title: 'Build for the <em>real world.</em>', copy: 'The work needs to feel sharp, move smoothly, and earn its place in a customer\'s day.' },
  { number: '03', title: 'Use tools with <em>intent.</em>', copy: 'AI expands the studio. It never replaces taste, direction, or accountability.' },
];

export default function About() {
  useDocumentMeta(
    'About Razlo.digital — Rafael Bulezi, Luanda',
    'Razlo is an independent creative technology studio led by Rafael Bulezi in Luanda, Angola.'
  );
  const { navigate } = useCurtain();

  return (
    <div className="ab">
      <Navbar />

      <main className="ab-main">
        <div className="ab-ambient" />
        <div className="ab-bubble razlo-glass-orb abb-1" />
        <div className="ab-bubble razlo-glass-orb abb-2" />
        <div className="ab-bubble razlo-glass-orb abb-3" />

        {/* ============ OPENING ============ */}
        <section className="ab-open">
          <div className="ab-open-grid">
            <div>
              <p className="ab-kicker">Razlo.digital / The studio</p>
              <h1 className="ab-h1">
                <span className="ab-mask"><span>A small studio</span></span>
                <span className="ab-mask"><span>with a <span className="ab-pill razlo-glass-pill"><span>wide</span></span> lens.</span></span>
              </h1>
            </div>
            <div className="ab-open-side">
              <p className="ab-lede">
                Razlo is an independent creative technology studio built in Luanda. We bring brand thinking, digital craft, and moving image into the same conversation.
              </p>
              <div className="ab-hairline">
                <span>Est. 2024</span>
                <span>Luanda, Angola</span>
                <span>Independent</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============ FOUNDER ============ */}
        <section className="ab-founder">
          <div className="ab-founder-img">
            <SmoothImage
              src={FOUNDER_IMAGE}
              alt="Rafael Bulezi, founder of Razlo"
              className="h-full w-full object-cover object-top"
              containerClassName="absolute inset-0 h-full w-full"
              loading="eager"
            />
            <div className="ab-founder-fade" />
          </div>
          <div className="ab-founder-card">
            <div className="ab-founder-highlight" />
            <p className="ab-kicker">Founder / creative director</p>
            <h2 className="ab-founder-name">Rafael Bulezi</h2>
            <p className="ab-founder-quote">
              Technology is only interesting when it gives an idea more <em>presence.</em>
            </p>
            <p className="ab-founder-body">
              Rafael is a web developer and AI creative director. His practice bridges modern interface design with image-making, building work that is as usable as it is memorable.
            </p>
            <div className="ab-founder-foot">
              <span>Web · Identity · AI Media</span>
              <Button variant="copper" size="sm" to="/contact">
                Work with us <ArrowUpRight size={13} />
              </Button>
            </div>
          </div>
        </section>

        {/* ============ PRINCIPLES ============ */}
        <section className="ab-principles">
          <div className="ab-principles-head">
            <div>
              <p className="ab-kicker">Our point of view</p>
              <h2 className="ab-principles-h2">
                Less noise.<br />
                <em>More signal.</em>
              </h2>
            </div>
            <p className="ab-principles-lede">
              We do not chase a style of the week. Every engagement is an exercise in choosing the right tension, then carrying it through every detail.
            </p>
          </div>

          <ul className="ab-principles-list">
            {PRINCIPLES.map(({ number, title, copy }, i) => (
              <motion.li
                key={number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="ab-principles-row">
                  <span className="ab-principles-num">{number}</span>
                  <div className="ab-principles-body">
                    <h3 dangerouslySetInnerHTML={{ __html: title }} />
                    <p>{copy}</p>
                  </div>
                  <span className="ab-principles-pill razlo-glass-pill"><span>Principle {number}</span></span>
                </div>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* ============ LUANDA ============ */}
        <section className="ab-luanda">
          <div className="ab-luanda-img">
            <SmoothImage
              src={INSPIRATION_IMAGE}
              alt="Razlo studio visual inspiration"
              className="h-full w-full object-cover"
              containerClassName="absolute inset-0 h-full w-full"
            />
            <div className="ab-luanda-fade" />
          </div>
          <div className="ab-luanda-copy">
            <p className="ab-kicker">From Luanda, outward</p>
            <h2>
              We believe local perspective creates global <em>edge.</em>
            </h2>
            <p>
              The next generation of African brands should not need to imitate anyone to look world-class. They need a visual language that is precise, confident, and their own.
            </p>
            <div className="ab-luanda-meta">
              <span className="ab-pill-sm razlo-glass-pill"><span>Local craft.</span></span>
              <span className="ab-pill-sm razlo-glass-pill"><span>Global standards.</span></span>
            </div>
          </div>
        </section>

        {/* ============ CLOSING STRIP ============ */}
        <a
          href="/contact"
          className="ab-strip"
          onClick={(e) => {
            e.preventDefault();
            navigate('/contact');
          }}
        >
          <span className="ab-strip-k">Start a conversation</span>
          <span className="ab-strip-cta">Book a discovery call <ArrowUpRight size={13} /></span>
        </a>
      </main>

      <Footer />
    </div>
  );
}
