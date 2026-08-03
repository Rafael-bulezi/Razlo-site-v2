import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/ui/razlo-button';
import SwipeStack, { SwipeStackItem } from '../components/SwipeStack';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const PHASES: SwipeStackItem[] = [
  { id: '01', eyebrow: 'Phase 01', title: 'Discovery Call', duration: '1–2 days', description: 'A focused conversation to understand your brand, goals, timeline, and competitive landscape. We listen before we talk.', details: ['Brand questionnaire', 'Goals alignment', 'Scope outline'] },
  { id: '02', eyebrow: 'Phase 02', title: 'Strategic Proposal', duration: '2–3 days', description: 'We craft a tailored proposal — not a template. Deliverables, timeline, investment, and the exact team working on your project.', details: ['Custom proposal', 'Timeline & milestones', 'Fixed pricing'] },
  { id: '03', eyebrow: 'Phase 03', title: 'Design & Architecture', duration: '1–2 weeks', description: 'Before a line of code is written, we design. Wireframes, visual direction, motion principles, and technical architecture.', details: ['Design mockups', 'Motion direction', 'Tech stack decision'] },
  { id: '04', eyebrow: 'Phase 04', title: 'Build & Iterate', duration: '2–6 weeks', description: 'Agile development with weekly check-ins. You see progress, give feedback, and watch the product come to life.', details: ['Weekly builds', 'Feedback cycles', 'QA & testing'] },
  { id: '05', eyebrow: 'Phase 05', title: 'Launch & Handoff', duration: '3–5 days', description: 'We deploy, monitor, and hand off with full documentation. You leave with everything you need to own and grow your digital presence.', details: ['Live deployment', 'Documentation', 'Training session'] },
];

export default function Protocol() {
  useDocumentMeta('Protocol — Razlo Digital Studio', 'Understand how Razlo Digital Studio works — our process, phases, and what you can expect.');
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#0E0E0E] dark:bg-noir-surface dark:text-white">
      <Navbar />
      <main>
        <section className="mx-auto max-w-7xl px-5 pb-12 pt-32 md:px-8 md:pb-20">
          <motion.p initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-[#B15D2E]">Razlo.digital / Process</motion.p>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="font-serif text-6xl leading-[0.86] tracking-tight md:text-8xl">The<br /><em className="text-[#B15D2E]">Protocol.</em></motion.h1>
            <Button variant="copper" size="lg" to="/contact">Start a Project <ArrowRight size={16} /></Button>
          </div>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-black/55 dark:text-white/50 md:text-base">Every great digital product starts with clarity. Our protocol eliminates guesswork, sets expectations, and creates the conditions for exceptional work.</p>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
          <div className="mb-7 flex items-center justify-between border-y border-black/10 py-4 text-[10px] uppercase tracking-[0.22em] text-black/35 dark:border-white/10 dark:text-white/30">
            <span>Five phases / one focused outcome</span>
            <span className="hidden sm:block">Grab the top card</span>
          </div>
          <SwipeStack items={PHASES} />
        </section>

        <section className="bg-[#0E0E0E] px-5 py-24 text-center dark:bg-noir-lowest md:px-8">
          <h2 className="font-serif text-4xl text-white md:text-5xl">Ready to start?</h2>
          <p className="mx-auto mb-9 mt-5 max-w-lg text-sm text-white/50">Tell us about your project. Discovery calls are always free.</p>
          <div className="flex flex-wrap justify-center gap-4"><Button variant="copper" size="lg" to="/contact">Book a Discovery Call <ArrowRight size={16} /></Button><Button variant="outline" size="lg" href="https://wa.me/244926183068">WhatsApp Us</Button></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}