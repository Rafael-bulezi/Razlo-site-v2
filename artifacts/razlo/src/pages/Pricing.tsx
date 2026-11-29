import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ArrowUpRight, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/ui/razlo-button';
import { useCurtain } from '../components/Curtain';
import SwipeStack, { SwipeStackItem } from '../components/SwipeStack';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { cn } from '../lib/utils';
import './Pricing.css';

type Currency = 'USD' | 'AOA';
type PricingCategory = 'Web' | 'AI Media' | 'Video' | 'Graphic Design' | 'Partnership';

interface PricingPlan {
  name: string;
  priceUSD: number;
  features: string[];
  note: string;
  isFeatured?: boolean;
  badgeLabel?: string;
}

const EXCHANGE_RATE = 950;
const PRICING_DATA: Record<PricingCategory, PricingPlan[]> = {
  Web: [
    { name: 'Starter', priceUSD: 130, note: 'Hawkers, vendors, individual pros', features: ['1-page landing site', 'Mobile responsive', 'WhatsApp + contact button', 'Google Maps embed', '1 revision round'] },
    { name: 'Essential', priceUSD: 450, note: 'Small businesses, clinics, cafés', features: ['Up to 5 pages', 'CMS (self-editable)', 'Basic SEO setup', 'Contact form', '2 revision rounds'] },
    { name: 'Professional', priceUSD: 1100, note: 'Growing SMEs, restaurants, NGOs', isFeatured: true, badgeLabel: 'Most popular', features: ['Up to 15 pages', 'Motion / animations', 'Booking or catalog system', 'Full SEO + Analytics', '4 revision rounds'] },
    { name: 'Enterprise', priceUSD: 3000, note: 'Corporates, banks, large brands', features: ['Unlimited pages', 'E-commerce or dashboard', 'API integrations', 'Multilingual (PT/EN)', '3-month support'] },
  ],
  'AI Media': [
    { name: 'Spark', priceUSD: 200, note: 'Instagram / TikTok starters', features: ['5 AI short-form videos', 'AI voiceover (PT or EN)', 'Branded captions', '1 revision per video'] },
    { name: 'Social', priceUSD: 500, note: 'Active brand social channels', features: ['12 AI videos (mixed formats)', 'AI-generated imagery pack', 'Trend-aligned formats', '2 revision rounds'] },
    { name: 'Campaign', priceUSD: 1200, note: 'Product launches, activations', isFeatured: true, badgeLabel: 'Best value', features: ['30 mixed content pieces', '1 hero AI film (60–90s)', 'Content calendar + strategy', 'Platform formatting included', '3 revision rounds'] },
    { name: 'Production', priceUSD: 2800, note: 'Agencies, major brands', features: ['60+ pieces (full month)', '3 hero films up to 3 min', 'AI brand universe build', 'Full distribution strategy', 'Unlimited revisions'] },
  ],
  Video: [
    { name: 'Cut', priceUSD: 150, note: 'Raw footage that needs polish', features: ['Up to 3 min final cut', 'Color grading', 'Basic audio cleanup', '1 export format'] },
    { name: 'Edit', priceUSD: 400, note: 'Brand videos, event recaps', features: ['Up to 8 min final runtime', 'Pro color grading', 'Sound design', 'VFX cleanup (10 shots)', '2 export formats'] },
    { name: 'Shoot', priceUSD: 1500, note: 'Brand films, product films', isFeatured: true, badgeLabel: 'Most popular', features: ['1-day shoot in Luanda', 'Location scouting', 'Full post-production', 'BTS content pack', 'Delivery in 10 days'] },
    { name: 'Feature', priceUSD: 3500, note: 'Documentaries, corporate films', features: ['Multi-day production', 'Drone coverage', 'AI-enhanced VFX', 'Original / licensed score', 'Full rights transfer'] },
  ],
  'Graphic Design': [
    { name: 'Mark', priceUSD: 100, note: 'Startups needing something fast', features: ['1 logo concept', '2 color variants', 'PNG + SVG files', '1 revision round'] },
    { name: 'Identity', priceUSD: 250, note: 'New businesses, personal brands', features: ['Logo suite (3 variants)', 'Typography system', 'Color palette', 'Business card design', 'All source files'] },
    { name: 'System', priceUSD: 500, note: 'Scaling businesses, retail', isFeatured: true, badgeLabel: 'Most complete', features: ['Full brand guidelines PDF', 'Logo suite (5 variants)', 'Stationery set', 'Social template kit (12)', 'Brand voice guide', '3 revision rounds'] },
    { name: 'Rebrand', priceUSD: 700, note: 'Established brands needing a refresh', features: ['Brand audit + competitor analysis', 'Full identity overhaul', 'Digital + print asset library', 'Signage / environmental design', '3-month consistency support'] },
  ],
  Partnership: [],
};

const CATEGORIES = Object.keys(PRICING_DATA) as PricingCategory[];

function PricingCard({ item, currency, category, plans }: { item: SwipeStackItem; currency: Currency; category: PricingCategory; plans: PricingPlan[] }) {
  const plan = plans.find((p) => p.name === item.id)!;
  const { navigate } = useCurtain();
  const price = new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(
    currency === 'USD' ? plan.priceUSD : plan.priceUSD * EXCHANGE_RATE,
  );

  return (
    <div className="pr-card-inner">
      <div className="pr-card-head">
        <span className="pr-card-kicker">{category} · {item.eyebrow}</span>
        {plan.isFeatured && <span className="pr-card-pill razlo-glass-pill"><span>{plan.badgeLabel}</span></span>}
      </div>

      <div className="pr-card-title-row">
        <h2>{plan.name}</h2>
        <span className="pr-card-price">{price}</span>
      </div>

      <p className="pr-card-note">{plan.note}</p>
      <div className="pr-card-rule" />

      <ul className="pr-card-features">
        {plan.features.map((f) => (
          <li key={f}>
            <Check size={13} strokeWidth={2} />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <Button
        variant="copper"
        size="sm"
        className="pr-card-cta"
        onClick={() => navigate(`/contact?plan=${encodeURIComponent(plan.name)}&category=${encodeURIComponent(category)}`)}
      >
        Start with this plan <ArrowUpRight size={13} />
      </Button>
    </div>
  );
}

export default function Pricing() {
  useDocumentMeta('Pricing — Affordable Web Design & Branding in Angola | Razlo.digital', 'Transparent web design and branding pricing for businesses in Angola. Starting from $100 for brand identity and $130 for a landing page. No hidden fees.');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [category, setCategory] = useState<PricingCategory>('Web');
  const { navigate } = useCurtain();

  return (
    <div className="pr">
      <Navbar />

      <main className="pr-main">
        {/* ambient layer */}
        <div className="pr-ambient" />
        <div className="pr-bubble razlo-glass-orb pbb-1" />
        <div className="pr-bubble razlo-glass-orb pbb-2" />
        <div className="pr-bubble razlo-glass-orb pbb-3" />

        {/* ============ OPENING ============ */}
        <section className="pr-open">
          <div className="pr-open-left">
            <p className="pr-kicker">Razlo.digital / Investment</p>
            <h1 className="pr-h1">
              <span className="pr-mask"><span>Simple, <span className="pr-pill razlo-glass-pill"><span>transparent</span></span></span></span>
              <span className="pr-mask"><span>pricing.</span></span>
            </h1>
          </div>
          <div className="pr-open-right">
            <p className="pr-lede">
              Clear pricing built for growing brands — no hidden fees, no surprises. Plans start from $100 for brand identity and $130 for a professional landing page, and scale to full website and production packages.
            </p>
          </div>
        </section>

        {/* ============ CONTROLS ============ */}
        <div className="pr-controls">
          <div className="pr-cats">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={cn('pr-cat', category === item && 'pr-cat-on')}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="pr-currency">
            <span className={cn('pr-cur-label', currency === 'USD' && 'pr-cur-on')}>USD</span>
            <button
              type="button"
              onClick={() => setCurrency((v) => (v === 'USD' ? 'AOA' : 'USD'))}
              className="pr-toggle"
              aria-label="Toggle currency"
            >
              <span className="pr-toggle-knob" style={{ transform: currency === 'USD' ? 'translateX(0)' : 'translateX(20px)' }} />
            </button>
            <span className={cn('pr-cur-label', currency === 'AOA' && 'pr-cur-on')}>AOA</span>
          </div>
        </div>

        {/* ============ MAIN STACK / CONTENT ============ */}
        <AnimatePresence mode="wait">
          {category === 'Partnership' ? (
            <motion.div
              key="partnership"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="pr-partner"
            >
              <div className="pr-partner-main">
                <div className="pr-partner-rule" />
                <h2>Equity &amp; revenue-share partnerships.</h2>
                <p className="pr-partner-sub">For early-stage startups and high-growth brands</p>
                <p className="pr-partner-body">
                  We invest our design, engineering, and storytelling power in exchange for equity or shared upside. We only take 2–3 partner brands per cohort to ensure deep focus.
                </p>
                <Button variant="copper" size="lg" onClick={() => navigate('/contact?category=Partnership')}>
                  Apply for partnership <ArrowUpRight size={15} />
                </Button>
              </div>

              <div className="pr-partner-cards">
                <div className="pr-partner-card">
                  <h3>What we bring</h3>
                  <ul>
                    <li><span className="pr-partner-mark">✦</span> Full digital design &amp; branding</li>
                    <li><span className="pr-partner-mark">✦</span> Production-grade React/Next.js code</li>
                    <li><span className="pr-partner-mark">✦</span> AI content engine &amp; video strategy</li>
                    <li><span className="pr-partner-mark">✦</span> Ongoing optimization &amp; maintenance</li>
                  </ul>
                </div>
                <div className="pr-partner-card">
                  <h3>Who qualifies</h3>
                  <ul>
                    <li><span className="pr-partner-mark">✦</span> Clear market validation or initial traction</li>
                    <li><span className="pr-partner-mark">✦</span> Dedicated founding team in Angola or remote</li>
                    <li><span className="pr-partner-mark">✦</span> High-growth digital or consumer model</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="pr-stack-wrap"
            >
              <SwipeStack
                dark={false}
                size="pricing"
                items={PRICING_DATA[category].map((plan): SwipeStackItem => ({
                  id: plan.name,
                  eyebrow: plan.isFeatured ? plan.badgeLabel ?? 'Featured' : 'Plan',
                  title: plan.name,
                  description: plan.note,
                  details: plan.features,
                }))}
                renderCard={(item) => (
                  <PricingCard item={item} currency={currency} category={category} plans={PRICING_DATA[category]} />
                )}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============ NOT SURE STRIP ============ */}
        <section className="pr-unsure">
          <p className="pr-unsure-k">Not sure which tier?</p>
          <h2 className="pr-unsure-h">Let&apos;s talk it <em>through.</em></h2>
          <p className="pr-unsure-lede">
            Book a free 15-minute discovery call. We&apos;ll help you pick the right plan, or build a custom package around your goals.
          </p>
          <Button variant="copper" size="lg" onClick={() => navigate('/contact')}>
            Book a discovery call <ArrowRight size={15} />
          </Button>
        </section>
      </main>

      <Footer />
    </div>
  );
}
