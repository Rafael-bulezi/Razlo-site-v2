import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, MessageCircle, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/ui/razlo-button';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import './Contact.css';

const SERVICES = ['Web Development', 'AI SEO', 'Video Production', 'Brand Identity', 'AI Media', 'Other'];

const BUDGETS = [
  'Under $1,000',
  '$1,000 – $5,000',
  '$5,000 – $15,000',
  '$15,000+',
  "Let's discuss",
];

const CATEGORY_TO_SERVICE: Record<string, string> = {
  Web: 'Web Development',
  'AI Media': 'AI Media',
  Video: 'Video Production',
  'Graphic Design': 'Brand Identity',
  Partnership: 'Other',
};

function getPrefill(searchParams: URLSearchParams) {
  const plan = searchParams.get('plan') || '';
  const category = searchParams.get('category') || '';
  const service = CATEGORY_TO_SERVICE[category] || '';
  let message = '';
  if (plan && category) {
    message = `Hi! I'm interested in the ${plan} (${category}) plan.`;
  } else if (category === 'Partnership') {
    message = `Hi! I'd like to apply for an equity / revenue-share partnership.`;
  }
  return { service, message };
}

export default function Contact() {
  useDocumentMeta(
    'Contact — Razlo Digital Studio',
    'Get in touch with Razlo Digital Studio. Tell us about your project and we\'ll get back to you within 24 hours.'
  );

  const [searchParams] = useSearchParams();
  const initialPrefill = getPrefill(searchParams);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: initialPrefill.service,
    budget: '',
    message: initialPrefill.message,
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const prefill = getPrefill(searchParams);
    if (!prefill.service && !prefill.message) return;
    setFormData((prev) => ({
      ...prev,
      service: prefill.service || prev.service,
      message: prefill.message || prev.message,
    }));
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi! I'm ${formData.name} (${formData.email}). I'm interested in ${formData.service || 'your services'}. Budget: ${formData.budget || 'TBD'}. ${formData.message}`;
    window.open(`https://wa.me/244926183068?text=${encodeURIComponent(msg)}`, '_blank');
    setSubmitted(true);
  };

  const reset = () => {
    setFormData({ name: '', email: '', service: '', budget: '', message: '' });
    setSubmitted(false);
  };

  return (
    <div className="ct-page">
      <Navbar />

      <main>
        {/* ============ OPENING ============ */}
        <section className="ct-open">
          <div className="ct-ambient" />
          <div className="ct-bubble razlo-glass-orb cb-1" />
          <div className="ct-bubble razlo-glass-orb cb-2" />
          <div className="ct-bubble razlo-glass-orb cb-3" />

          <div className="ct-open-inner">
            <div className="ct-grid">
              {/* ---- editorial left ---- */}
              <div className="ct-editorial">
                <p className="ct-kicker">Razlo.digital / First contact</p>
                <h1 className="ct-h1">
                  <span className="ct-mask"><span>Let&apos;s start</span></span>
                  <span className="ct-mask"><span>something <span className="ct-pill razlo-glass-pill"><span>real.</span></span></span></span>
                </h1>
                <p className="ct-lede">
                  Tell us about your project. Discovery calls are always free, and we respond within 24 hours. Every engagement begins from{' '}
                  <span className="ct-pill-sm razlo-glass-pill"><span>first principles.</span></span>
                </p>

                <div className="ct-info">
                  <div className="ct-info-col">
                    <h3>Response time</h3>
                    <p>Within 24 hours</p>
                    <span>Monday – Friday</span>
                  </div>
                  <div className="ct-info-col">
                    <h3>Local time</h3>
                    <p>Luanda, Angola</p>
                    <span>Working globally</span>
                  </div>
                  <div className="ct-info-col">
                    <h3>Direct connect</h3>
                    <p>+244 926 183 068</p>
                    <span>WhatsApp available</span>
                  </div>
                </div>

                <div className="ct-hairline">
                  <span>Est. 2024</span>
                  <span>Luanda · Angola</span>
                  <span>Razlo.digital</span>
                </div>
              </div>

              {/* ---- glass form card ---- */}
              <div className="ct-card">
                <div className="ct-card-highlight" />
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="ct-form">
                    <div className="ct-row">
                      <div className="ct-field">
                        <label>Your name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="João Silva"
                          value={formData.name}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="ct-field">
                        <label>Email *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="joao@empresa.ao"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="ct-row">
                      <div className="ct-field">
                        <label>Service needed</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className={formData.service ? 'appearance-none ct-has-value' : 'appearance-none'}
                        >
                          <option value="">Select a service…</option>
                          {SERVICES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="ct-field">
                        <label>Budget range</label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className={formData.budget ? 'appearance-none ct-has-value' : 'appearance-none'}
                        >
                          <option value="">Select a range…</option>
                          {BUDGETS.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="ct-field">
                      <label>Tell us about your project *</label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="Describe your project, goals, timeline…"
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>

                    <Button type="submit" variant="copper" size="lg" className="ct-submit">
                      Transmit details <Send size={15} />
                    </Button>
                  </form>
                ) : (
                  <div className="ct-sent">
                    <div className="ct-sent-icon">
                      <MessageCircle size={26} />
                    </div>
                    <h2>
                      Message <span className="ct-pill razlo-glass-pill"><span>dispatched.</span></span>
                    </h2>
                    <p>
                      We&apos;ve opened a secure conversation on WhatsApp with your details. Our team will review the brief and respond within 24 hours.
                    </p>
                    <button type="button" onClick={reset} className="ct-reset">
                      Send another <ArrowUpRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ============ CLOSING STRIP ============ */}
        <a
          href="https://wa.me/244926183068"
          target="_blank"
          rel="noopener noreferrer"
          className="ct-strip"
        >
          <span className="ct-strip-k">Prefer a direct line?</span>
          <span className="ct-strip-num">+244 926 183 068 <ArrowUpRight size={13} /></span>
        </a>
      </main>

      <Footer />
    </div>
  );
}
