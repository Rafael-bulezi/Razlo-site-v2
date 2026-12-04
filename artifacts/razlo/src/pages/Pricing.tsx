import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/ui/razlo-button';
import { useCurtain } from '../components/Curtain';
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
    { name: 'Starter', priceUSD: 50, note: 'Hawkers, vendors, individual pros', features: ['1-page landing site', 'Mobile responsive', 'WhatsApp + contact button', 'Google Maps embed', '1 revision round'] },
    { name: 'Essential', priceUSD: 300, note: 'Small businesses, clinics, cafés', features: ['Up to 5 pages', 'CMS (self-editable)', 'Basic SEO setup', 'Contact form', '2 revision rounds'] },
    { name: 'Professional', priceUSD: 520, note: 'Growing SMEs, restaurants, NGOs', isFeatured: true, badgeLabel: 'Most popular', features: ['Up to 15 pages', 'Motion / animations', 'Booking or catalog system', 'Full SEO + Analytics', '4 revision rounds'] },
    { name: 'Enterprise', priceUSD: 750, note: 'Corporates, banks, large brands', features: ['Unlimited pages', 'E-commerce or dashboard', 'API integrations', 'Multilingual (PT/EN)', '3-month support'] },
  ],
  'AI Media': [
    { name: 'Spark', priceUSD: 50, note: 'Instagram / TikTok starters', features: ['5 AI short-form videos', 'AI voiceover (PT or EN)', 'Branded captions', '1 revision per video'] },
    { name: 'Social', priceUSD: 350, note: 'Active brand social channels', features: ['12 AI videos (mixed formats)', 'AI-generated imagery pack', 'Trend-aligned formats', '2 revision rounds'] },
    { name: 'Campaign', priceUSD: 520, note: 'Product launches, activations', isFeatured: true, badgeLabel: 'Best value', features: ['30 mixed content pieces', '1 hero AI film (60–90s)', 'Content calendar + strategy', 'Platform formatting included', '3 revision rounds'] },
    { name: 'Production', priceUSD: 700, note: 'Agencies, major brands', features: ['60+ pieces (full month)', '3 hero films up to 3 min', 'AI brand universe build', 'Full distribution strategy', 'Unlimited revisions'] },
  ],
  Video: [
    { name: 'Cut', priceUSD: 50, note: 'Raw footage that needs polish', features: ['Up to 3 min final cut', 'Color grading', 'Basic audio cleanup', '1 export format'] },
    { name: 'Edit', priceUSD: 250, note: 'Brand videos, event recaps', features: ['Up to 8 min final runtime', 'Pro color grading', 'Sound design', 'VFX cleanup (10 shots)', '2 export formats'] },
    { name: 'Shoot', priceUSD: 550, note: 'Brand films, product films', isFeatured: true, badgeLabel: 'Most popular', features: ['1-day shoot in Luanda', 'Location scouting', 'Full post-production', 'BTS content pack', 'Delivery in 10 days'] },
    { name: 'Feature', priceUSD: 875, note: 'Documentaries, corporate films', features: ['Multi-day production', 'Drone coverage', 'AI-enhanced VFX', 'Original / licensed score', 'Full rights transfer'] },
  ],
  'Graphic Design': [
    { name: 'Mark', priceUSD: 50, note: 'Startups needing something fast', features: ['1 logo concept', '2 color variants', 'PNG + SVG files', '1 revision round'] },
    { name: 'Identity', priceUSD: 100, note: 'New businesses, personal brands', features: ['Logo suite (3 variants)', 'Typography system', 'Color palette', 'Business card design', 'All source files'] },
    { name: 'System', priceUSD: 140, note: 'Scaling businesses, retail', isFeatured: true, badgeLabel: 'Most complete', features: ['Full brand guidelines PDF', 'Logo suite (5 variants)', 'Stationery set', 'Social template kit (12)', 'Brand voice guide', '3 revision rounds'] },
    { name: 'Rebrand', priceUSD: 175, note: 'Established brands needing a refresh', features: ['Brand audit + competitor analysis', 'Full identity overhaul', 'Digital + print asset library', 'Signage / environmental design', '3-month consistency support'] },
  ],
  Partnership: [],
};

const CATEGORIES = Object.keys(PRICING_DATA) as PricingCategory[];

function formatPrice(priceUSD: number, currency: Currency) {
  const amount = currency === 'USD' ? priceUSD : priceUSD * EXCHANGE_RATE;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Pricing() {
  useDocumentMeta(
    'Pricing — Affordable Web Design & Branding in Angola | Razlo.digital',
    'Transparent web design, video, AI media, and branding pricing in Angola. Plans starting from $50 with no hidden fees.'
  );

  const uid = useId().replace(/:/g, '');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [category, setCategory] = useState<PricingCategory>('Web');
  const { navigate } = useCurtain();

  const orbGradId = `pr-orb-${uid}`;
  const orbRimId = `pr-rim-${uid}`;

  return (
    <div className="pr">
      <Navbar />

      <svg className="pr-svg-defs" aria-hidden="true">
        <defs>
          <radialGradient id={orbGradId} cx="32%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="46%" stopColor="#FCEAE0" stopOpacity="0.72" />
            <stop offset="82%" stopColor="#EDC3A6" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#D69468" stopOpacity="0.62" />
          </radialGradient>
          <linearGradient id={orbRimId} x1="12" y1="10" x2="88" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#D48452" stopOpacity="0.45" />
          </linearGradient>
        </defs>
      </svg>

      <main className="pr-main">
        {/* Soft Floating Porcelain Orbs */}
        <div className="pr-orb pr-orb--hero" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill={`url(#${orbGradId})`} stroke={`url(#${orbRimId})`} strokeWidth="1.5" />
            <ellipse cx="33" cy="27" rx="13" ry="7.5" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
          </svg>
        </div>

        {/* ============ CENTERED EDITORIAL OPENING ============ */}
        <header className="pr-header">
          <p className="pr-kicker">
            <span className="pr-kicker-dot" aria-hidden="true" />
            <span>Razlo.digital / Investment</span>
          </p>

          <h1 className="pr-h1">
            Simple,{' '}
            <span className="pr-pill">
              <em>transparent</em>
            </span>{' '}
            pricing.
          </h1>

          <p className="pr-lede">
            Clear pricing built for growing brands. Choose a starting point, then shape the details around your goals.
          </p>
        </header>

        {/* ============ CONTROLS BAR ============ */}
        <div className="pr-controls">
          <div className="pr-cats" role="tablist" aria-label="Pricing categories">
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  className={cn('pr-cat', active && 'pr-cat-on')}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="pr-currency" role="group" aria-label="Currency selector">
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={cn('pr-cur-btn', currency === 'USD' && 'is-active')}
              aria-pressed={currency === 'USD'}
            >
              USD
            </button>
            <button
              type="button"
              onClick={() => setCurrency('AOA')}
              className={cn('pr-cur-btn', currency === 'AOA' && 'is-active')}
              aria-pressed={currency === 'AOA'}
            >
              AOA
            </button>
            <span className="pr-cur-tag">currency</span>
          </div>
        </div>

        {/* ============ 4-COLUMN TIER GRID OR PARTNERSHIP ============ */}
        <AnimatePresence mode="wait">
          {category === 'Partnership' ? (
            <motion.section
              key="partnership"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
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
            </motion.section>
          ) : (
            <motion.section
              key={category}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pr-grid"
              aria-label={`${category} pricing plans`}
            >
              {PRICING_DATA[category].map((plan) => {
                const featured = Boolean(plan.isFeatured);
                const formattedPrice = formatPrice(plan.priceUSD, currency);
                return (
                  <article
                    key={plan.name}
                    className={cn('pr-card', featured && 'is-featured')}
                  >
                    <div className="pr-card-top">
                      <div className="pr-card-head">
                        <span className="pr-card-kicker">{category} · Plan</span>
                        {featured && plan.badgeLabel && (
                          <span className="pr-card-badge">{plan.badgeLabel}</span>
                        )}
                      </div>

                      <h2 className="pr-card-title">{plan.name}</h2>
                      <p className="pr-card-price">{formattedPrice}</p>
                      <p className="pr-card-note">{plan.note}</p>

                      <div className="pr-card-rule" />

                      <ul className="pr-card-features">
                        {plan.features.map((feature) => (
                          <li key={feature}>
                            <Check size={13} strokeWidth={2.2} aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      className={cn('pr-card-cta', featured && 'is-featured')}
                      onClick={() =>
                        navigate(
                          `/contact?plan=${encodeURIComponent(plan.name)}&category=${encodeURIComponent(category)}`
                        )
                      }
                    >
                      <span>Start with this plan</span>
                      <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </motion.section>
          )}
        </AnimatePresence>

        {/* ============ BOTTOM CONSULTATION BAND ============ */}
        <section className="pr-unsure">
          <div className="pr-unsure-orb" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill={`url(#${orbGradId})`} stroke={`url(#${orbRimId})`} strokeWidth="1.5" />
            </svg>
          </div>

          <div className="pr-unsure-copy">
            <p className="pr-unsure-k">Not sure which tier?</p>
            <h2 className="pr-unsure-h">
              Let&apos;s talk it <em>through.</em>
            </h2>
            <p className="pr-unsure-lede">
              Book a free 15-minute discovery call. We&apos;ll help you pick the right plan.
            </p>
          </div>

          <button
            type="button"
            className="pr-unsure-cta"
            onClick={() => navigate('/contact')}
          >
            <span>Book a discovery call</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
}
