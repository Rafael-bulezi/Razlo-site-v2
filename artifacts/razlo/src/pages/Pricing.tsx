import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/ui/razlo-button';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { cn } from '../lib/utils';

type PricingPeriod = 'one-time' | 'retainer';

interface PlanFeature {
  text: string;
  included: boolean;
}

interface Plan {
  name: string;
  price: string;
  priceNote: string;
  description: string;
  highlight?: boolean;
  features: PlanFeature[];
  cta: string;
  ctaHref?: string;
}

const ONE_TIME_PLANS: Plan[] = [
  {
    name: 'Starter',
    price: '$999',
    priceNote: 'one-time',
    description: 'Perfect for small businesses that need a clean, fast web presence.',
    features: [
      { text: '5-page responsive website', included: true },
      { text: 'Mobile-first design', included: true },
      { text: 'SEO foundations', included: true },
      { text: 'Contact form', included: true },
      { text: 'Custom animations', included: false },
      { text: 'CMS integration', included: false },
    ],
    cta: 'Get started',
  },
  {
    name: 'Studio',
    price: '$3,500',
    priceNote: 'one-time',
    description: 'Immersive digital experience for brands that want to stand out.',
    highlight: true,
    features: [
      { text: 'Up to 12-page website', included: true },
      { text: 'Custom animations (GSAP / Motion)', included: true },
      { text: 'On-page AI SEO', included: true },
      { text: 'CMS integration', included: true },
      { text: 'Performance optimization', included: true },
      { text: 'Video production (1 hero reel)', included: false },
    ],
    cta: 'Most popular',
  },
  {
    name: 'Signature',
    price: 'Custom',
    priceNote: 'let\'s talk',
    description: 'End-to-end digital identity — web, video, SEO, and brand strategy.',
    features: [
      { text: 'Full-scale web platform', included: true },
      { text: 'Custom motion & 3D design', included: true },
      { text: 'AI SEO strategy + execution', included: true },
      { text: 'Video production included', included: true },
      { text: 'Brand identity system', included: true },
      { text: 'Dedicated account manager', included: true },
    ],
    cta: 'Book a call',
  },
];

const RETAINER_PLANS: Plan[] = [
  {
    name: 'Maintenance',
    price: '$299',
    priceNote: '/month',
    description: 'Keep your existing site fast, secure, and up to date.',
    features: [
      { text: 'Monthly content updates', included: true },
      { text: 'Performance monitoring', included: true },
      { text: 'Security patches', included: true },
      { text: 'Priority support', included: false },
      { text: 'New feature development', included: false },
      { text: 'SEO reporting', included: false },
    ],
    cta: 'Get started',
  },
  {
    name: 'Growth',
    price: '$999',
    priceNote: '/month',
    description: 'Continuous SEO, content, and development to grow your digital presence.',
    highlight: true,
    features: [
      { text: 'AI SEO management', included: true },
      { text: 'Monthly blog content (4 posts)', included: true },
      { text: 'Development hours (10h/mo)', included: true },
      { text: 'Analytics reporting', included: true },
      { text: 'Priority support', included: true },
      { text: 'Video content', included: false },
    ],
    cta: 'Most popular',
  },
  {
    name: 'Partner',
    price: '$2,500',
    priceNote: '/month',
    description: 'Full-stack digital partnership — your growth is our KPI.',
    features: [
      { text: 'Full SEO suite', included: true },
      { text: 'Unlimited content updates', included: true },
      { text: 'Development hours (30h/mo)', included: true },
      { text: 'Monthly video content', included: true },
      { text: 'Dedicated team', included: true },
      { text: 'Weekly strategy calls', included: true },
    ],
    cta: 'Book a call',
  },
];

const PlanCard = ({ plan }: { plan: Plan }) => {
  return (
    <div
      className={cn(
        'relative flex flex-col rounded-2xl p-8 border transition-all duration-300',
        plan.highlight
          ? 'bg-[#0E0E0E] dark:bg-noir-lowest border-[#B15D2E] shadow-lg scale-[1.02]'
          : 'bg-[#F5F3EF] dark:bg-noir-surface border-[#0E0E0E]/10 dark:border-white/10 hover:border-[#0E0E0E]/25 dark:hover:border-white/25'
      )}
    >
      {plan.highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[0.65rem] font-semibold tracking-widest uppercase bg-gradient-to-r from-[#FFB692] to-[#B15D2E] text-white px-4 py-1 rounded-full">
          Popular
        </span>
      )}

      <div className="mb-6">
        <h3
          className={cn(
            'font-serif text-xl mb-1',
            plan.highlight ? 'text-white' : 'text-[#0E0E0E] dark:text-white'
          )}
        >
          {plan.name}
        </h3>
        <div className="flex items-baseline gap-1.5 my-3">
          <span
            className={cn(
              'text-4xl font-bold',
              plan.highlight ? 'text-white' : 'text-[#0E0E0E] dark:text-white'
            )}
          >
            {plan.price}
          </span>
          <span
            className={cn(
              'text-xs',
              plan.highlight ? 'text-white/50' : 'text-[#0E0E0E]/40 dark:text-white/40'
            )}
          >
            {plan.priceNote}
          </span>
        </div>
        <p className={cn('text-sm leading-relaxed', plan.highlight ? 'text-white/60' : 'text-[#0E0E0E]/55 dark:text-white/55')}>
          {plan.description}
        </p>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((f) => (
          <li key={f.text} className="flex items-center gap-3">
            <Check
              size={14}
              className={cn(
                f.included
                  ? plan.highlight
                    ? 'text-[#FFB692]'
                    : 'text-[#B15D2E] dark:text-[#FFB692]'
                  : 'text-[#0E0E0E]/15 dark:text-white/15'
              )}
            />
            <span
              className={cn(
                'text-sm',
                f.included
                  ? plan.highlight
                    ? 'text-white/85'
                    : 'text-[#0E0E0E]/75 dark:text-white/75'
                  : plan.highlight
                  ? 'text-white/25 line-through'
                  : 'text-[#0E0E0E]/25 dark:text-white/25 line-through'
              )}
            >
              {f.text}
            </span>
          </li>
        ))}
      </ul>

      <Button
        variant={plan.highlight ? 'copper' : 'secondary'}
        size="md"
        to="/contact"
        className="w-full justify-center"
        // Bug fix for Button.tsx: the onClick type now accepts (e?: React.MouseEvent) => void
        onClick={(e) => { e?.stopPropagation(); }}
      >
        {plan.cta} <ArrowRight size={14} />
      </Button>
    </div>
  );
};

const Pricing = () => {
  useDocumentMeta(
    'Pricing — Razlo Digital Studio',
    'Transparent pricing for web development, AI SEO, video production, and retainer packages.'
  );

  const [period, setPeriod] = useState<PricingPeriod>('one-time');
  const plans = period === 'one-time' ? ONE_TIME_PLANS : RETAINER_PLANS;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 px-5 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#B15D2E] dark:text-[#FFB692] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Pricing
          </p>
          <h1 className="font-serif text-5xl md:text-6xl text-[#0E0E0E] dark:text-white leading-tight mb-5">
            Transparent investment
          </h1>
          <p className="text-[#0E0E0E]/55 dark:text-white/55 text-base max-w-xl mx-auto mb-10">
            No surprises. Every project gets a fixed scope and price upfront.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#0E0E0E]/6 dark:bg-white/6">
            {(['one-time', 'retainer'] as PricingPeriod[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  'px-5 py-2 text-sm font-medium rounded-full transition-all capitalize',
                  period === p
                    ? 'bg-[#0E0E0E] dark:bg-white text-white dark:text-[#0E0E0E]'
                    : 'text-[#0E0E0E]/60 dark:text-white/60 hover:text-[#0E0E0E] dark:hover:text-white'
                )}
              >
                {p === 'one-time' ? 'One-time' : 'Retainer'}
              </button>
            ))}
          </div>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-[#0E0E0E]/40 dark:text-white/40 text-sm mb-5">
            Not sure which plan fits? Let's figure it out together.
          </p>
          <Button variant="secondary" size="lg" to="/contact">
            Book a free discovery call <ArrowRight size={14} />
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Pricing;
