import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/ui/razlo-button';
import { ArrowRight } from 'lucide-react';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const PHASES = [
  {
    number: '01',
    title: 'Discovery Call',
    duration: '1–2 days',
    description:
      'A focused conversation to understand your brand, goals, timeline, and competitive landscape. We listen before we talk.',
    deliverables: ['Brand questionnaire', 'Goals alignment', 'Scope outline'],
  },
  {
    number: '02',
    title: 'Strategic Proposal',
    duration: '2–3 days',
    description:
      'We craft a tailored proposal — not a template. Deliverables, timeline, investment, and the exact team working on your project.',
    deliverables: ['Custom proposal', 'Timeline & milestones', 'Fixed pricing'],
  },
  {
    number: '03',
    title: 'Design & Architecture',
    duration: '1–2 weeks',
    description:
      'Before a line of code is written, we design. Wireframes, visual direction, motion principles, and technical architecture.',
    deliverables: ['Design mockups', 'Motion direction', 'Tech stack decision'],
  },
  {
    number: '04',
    title: 'Build & Iterate',
    duration: '2–6 weeks',
    description:
      'Agile development with weekly check-ins. You see progress, give feedback, and watch the product come to life.',
    deliverables: ['Weekly builds', 'Feedback cycles', 'QA & testing'],
  },
  {
    number: '05',
    title: 'Launch & Handoff',
    duration: '3–5 days',
    description:
      'We deploy, monitor, and hand off with full documentation. You leave with everything you need to own and grow your digital presence.',
    deliverables: ['Live deployment', 'Documentation', 'Training session'],
  },
];

const Protocol = () => {
  useDocumentMeta(
    'Protocol — Razlo Digital Studio',
    'Understand how Razlo Digital Studio works — our process, phases, and what you can expect.'
  );

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-28 pb-16 px-5 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
          <p className="text-[#B15D2E] dark:text-[#FFB692] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Process
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#0E0E0E] dark:text-white leading-tight">
              The protocol
            </h1>
            {/* Bug fix: was href="/contact" causing full reload, now uses `to` for SPA routing */}
            <Button variant="copper" size="lg" to="/contact">
              Start a Project <ArrowRight size={16} />
            </Button>
          </div>
          <p className="text-[#0E0E0E]/55 dark:text-white/55 text-base md:text-lg max-w-2xl mt-8 leading-relaxed">
            Every great digital product starts with clarity. Our protocol eliminates
            guesswork, sets expectations, and creates the conditions for exceptional work.
          </p>
        </section>

        {/* Phases */}
        <section className="py-16 px-5 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
          <div className="space-y-px bg-[#0E0E0E]/8 dark:bg-white/8 rounded-2xl overflow-hidden">
            {PHASES.map((phase) => (
              <div
                key={phase.number}
                className="bg-[#F5F3EF] dark:bg-noir-surface p-8 md:p-10 grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-8 group hover:bg-[#0E0E0E]/5 dark:hover:bg-white/3 transition-colors"
              >
                {/* Left */}
                <div>
                  <span className="text-[0.65rem] font-medium tracking-widest text-[#0E0E0E]/30 dark:text-white/30 mb-3 block">
                    {phase.number}
                  </span>
                  <h2 className="font-serif text-2xl md:text-3xl text-[#0E0E0E] dark:text-white">
                    {phase.title}
                  </h2>
                  <span className="text-xs text-[#B15D2E] dark:text-[#FFB692] mt-2 block">
                    {phase.duration}
                  </span>
                </div>

                {/* Center */}
                <p className="text-[#0E0E0E]/60 dark:text-white/60 text-sm md:text-base leading-relaxed self-center">
                  {phase.description}
                </p>

                {/* Right — deliverables */}
                <div className="self-center">
                  <p className="text-[0.65rem] font-semibold tracking-widest uppercase text-[#0E0E0E]/30 dark:text-white/30 mb-3">
                    Deliverables
                  </p>
                  <ul className="space-y-1.5">
                    {phase.deliverables.map((d) => (
                      <li key={d} className="text-xs text-[#0E0E0E]/55 dark:text-white/55 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#B15D2E] dark:bg-[#FFB692] flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-5 md:px-12 lg:px-20 bg-[#0E0E0E] dark:bg-noir-lowest">
          <div className="max-w-[1400px] mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
              Ready to start?
            </h2>
            <p className="text-white/50 text-base max-w-lg mx-auto mb-10">
              Tell us about your project. Discovery calls are always free.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              {/* Bug fix: was href="/contact" (full reload) → to="/contact" (SPA routing) */}
              <Button variant="copper" size="lg" to="/contact">
                Book a Discovery Call <ArrowRight size={16} />
              </Button>
              <Button variant="outline" size="lg" href="https://wa.me/244926183068">
                WhatsApp Us
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Protocol;
