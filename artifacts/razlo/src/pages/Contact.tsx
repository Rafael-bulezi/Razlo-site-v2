import { useEffect, useId, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronDown, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import './Contact.css';

interface SelectOption {
  value: string;
  labelEn: string;
  labelPt: string;
}

const SERVICES: SelectOption[] = [
  { value: 'Web Development', labelEn: 'Web Development', labelPt: 'Desenvolvimento Web' },
  { value: 'AI SEO', labelEn: 'AI SEO', labelPt: 'AI SEO' },
  { value: 'Video Production', labelEn: 'Video Production', labelPt: 'Produção de Vídeo' },
  { value: 'Brand Identity', labelEn: 'Brand Identity', labelPt: 'Identidade de Marca' },
  { value: 'AI Media', labelEn: 'AI Media', labelPt: 'Média com IA' },
  { value: 'Other', labelEn: 'Other', labelPt: 'Outro' },
];

const BUDGETS: SelectOption[] = [
  { value: 'Under $200', labelEn: 'Under $200', labelPt: 'Abaixo de $200' },
  { value: '$200 – $500', labelEn: '$200 – $500', labelPt: '$200 – $500' },
  { value: '$500 – $900', labelEn: '$500 – $900', labelPt: '$500 – $900' },
  { value: '$900+', labelEn: '$900+', labelPt: '$900+' },
  { value: "Let's discuss", labelEn: "Let's discuss", labelPt: 'Vamos conversar' },
];

interface GlassSelectProps {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  options: SelectOption[];
  lang: Language;
  onChange: (value: string) => void;
}

function GlassSelect({ id, label, value, placeholder, options, lang, onChange }: GlassSelectProps) {
  const [open, setOpen] = useState(false);
  const [focusIdx, setFocusIdx] = useState<number>(() =>
    Math.max(0, options.findIndex((o) => o.value === value))
  );
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listboxId = `${id}-listbox`;
  const getLabel = (opt: SelectOption) => (lang === 'pt' ? opt.labelPt : opt.labelEn);
  const selectedOpt = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setFocusIdx(Math.max(0, options.findIndex((o) => o.value === value)));
      } else {
        setFocusIdx((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setFocusIdx(Math.max(0, options.findIndex((o) => o.value === value)));
      } else {
        setFocusIdx((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (open) {
        e.preventDefault();
        const picked = options[focusIdx];
        if (picked) onChange(picked.value);
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
  };

  return (
    <div ref={wrapRef} className={`ct-select-wrap${open ? ' is-open' : ''}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => {
          setFocusIdx(Math.max(0, options.findIndex((o) => o.value === value)));
          setOpen((v) => !v);
        }}
        onKeyDown={handleKeyDown}
        className={`ct-select-trigger${value ? ' ct-has-value' : ''}`}
      >
        <span className="ct-select-value">{selectedOpt ? getLabel(selectedOpt) : placeholder}</span>
        <ChevronDown className="ct-select-chevron" size={14} strokeWidth={2} aria-hidden="true" />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="ct-select-menu"
          onKeyDown={handleKeyDown}
        >
          {options.map((opt, idx) => {
            const selected = opt.value === value;
            const focused = idx === focusIdx;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={selected}
                className={`ct-select-option${selected ? ' is-selected' : ''}${focused ? ' is-focused' : ''}`}
                onMouseEnter={() => setFocusIdx(idx)}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
              >
                <span>{getLabel(opt)}</span>
                {selected && <Check size={13} strokeWidth={2.2} className="ct-select-check" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const CATEGORY_TO_SERVICE: Record<string, string> = {
  Web: 'Web Development',
  'AI Media': 'AI Media',
  Video: 'Video Production',
  'Graphic Design': 'Brand Identity',
  Partnership: 'Other',
};

function getPrefill(searchParams: URLSearchParams, lang: Language) {
  const plan = searchParams.get('plan') || '';
  const category = searchParams.get('category') || '';
  const service = CATEGORY_TO_SERVICE[category] || '';
  let message = '';
  if (plan && category) {
    message =
      lang === 'pt'
        ? `Olá! Tenho interesse no plano ${plan} (${category}).`
        : `Hi! I'm interested in the ${plan} (${category}) plan.`;
  } else if (category === 'Partnership') {
    message =
      lang === 'pt'
        ? 'Olá! Gostaria de me candidatar a uma parceria por participação ou partilha de receita.'
        : "Hi! I'd like to apply for an equity / revenue-share partnership.";
  }
  return { service, message };
}

export default function Contact() {
  const { lang, t } = useLanguage();

  useDocumentMeta(
    t('Contact — Razlo Digital Studio', 'Contacto — Razlo Digital Studio'),
    t(
      "Get in touch with Razlo Digital Studio. Tell us about your project and we'll get back to you within 24 hours.",
      'Entre em contacto com a Razlo Digital Studio. Conte-nos sobre o seu projeto e responderemos em menos de 24 horas.'
    ),
    '/contact'
  );

  const uid = useId().replace(/:/g, '');
  const [searchParams] = useSearchParams();
  const initialPrefill = getPrefill(searchParams, lang);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: initialPrefill.service,
    budget: '',
    message: initialPrefill.message,
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const prefill = getPrefill(searchParams, lang);
    if (!prefill.service && !prefill.message) return;
    setFormData((prev) => ({
      ...prev,
      service: prefill.service || prev.service,
      message: prefill.message || prev.message,
    }));
  }, [searchParams, lang]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceObj = SERVICES.find((s) => s.value === formData.service);
    const serviceDisplay = serviceObj ? (lang === 'pt' ? serviceObj.labelPt : serviceObj.labelEn) : '';
    const budgetObj = BUDGETS.find((b) => b.value === formData.budget);
    const budgetDisplay = budgetObj ? (lang === 'pt' ? budgetObj.labelPt : budgetObj.labelEn) : '';
    const msg =
      lang === 'pt'
        ? `Olá! Sou ${formData.name} (${formData.email}). Tenho interesse em ${serviceDisplay || 'os vossos serviços'}. Orçamento: ${budgetDisplay || 'A definir'}. ${formData.message}`
        : `Hi! I'm ${formData.name} (${formData.email}). I'm interested in ${serviceDisplay || 'your services'}. Budget: ${budgetDisplay || 'TBD'}. ${formData.message}`;
    window.open(`https://wa.me/244926183068?text=${encodeURIComponent(msg)}`, '_blank');
    setSubmitted(true);
  };

  const reset = () => {
    setFormData({ name: '', email: '', service: '', budget: '', message: '' });
    setSubmitted(false);
  };

  const idOrbLg = `ct-olg-${uid}`;
  const idOrbBd = `ct-obd-${uid}`;
  const idRimWarm = `ct-rw-${uid}`;
  const idRimBr = `ct-rbr-${uid}`;

  return (
    <div className="ct-page">
      <Navbar />

      <svg className="ct-svg-defs" aria-hidden="true">
        <defs>
          <radialGradient id={idOrbLg} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.64" />
            <stop offset="56%" stopColor="#F6DBC4" stopOpacity="0.36" />
            <stop offset="86%" stopColor="#ECA978" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#D47634" stopOpacity="0.62" />
          </radialGradient>
          <radialGradient id={idOrbBd} cx="32%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="30%" stopColor="#FCECE0" stopOpacity="0.48" />
            <stop offset="70%" stopColor="#EFA976" stopOpacity="0.54" />
            <stop offset="92%" stopColor="#DA7E3E" stopOpacity="0.70" />
            <stop offset="100%" stopColor="#FFF2E2" stopOpacity="0.88" />
          </radialGradient>
          <linearGradient id={idRimWarm} x1="12%" y1="12%" x2="88%" y2="88%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="52%" stopColor="#F0A874" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#C86322" stopOpacity="0.90" />
          </linearGradient>
          <linearGradient id={idRimBr} x1="12%" y1="12%" x2="88%" y2="88%">
            <stop offset="0%" stopColor="#C86322" stopOpacity="0.90" />
            <stop offset="48%" stopColor="#F0A874" stopOpacity="0.74" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
          </linearGradient>
        </defs>
      </svg>

      {/* Ambient Waves */}
      <svg className="ct-waves" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 920 0 C 1060 110, 1260 155, 1600 140" fill="none" stroke="rgba(214, 126, 68, 0.42)" strokeWidth="1.25" />
        <path d="M 0 760 C 260 800, 480 875, 760 885 C 1060 895, 1280 790, 1600 810" fill="none" stroke="rgba(218, 138, 82, 0.34)" strokeWidth="1.2" />
      </svg>

      {/* Peripheral Translucent 3D Glass Orbs */}
      <div className="ct-orbs" aria-hidden="true">
        <div className="ct-orb ct-orb--tr">
          <svg viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="196" fill={`url(#${idOrbLg})`} stroke={`url(#${idRimWarm})`} strokeWidth="2.1" />
            <path d="M 28 242 A 178 178 0 0 0 245 376" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
          </svg>
        </div>
        <div className="ct-orb ct-orb--tr-bead">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill={`url(#${idOrbBd})`} stroke={`url(#${idRimWarm})`} strokeWidth="1.5" />
            <ellipse cx="33" cy="27" rx="14" ry="8" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.94" />
          </svg>
        </div>
        <div className="ct-orb ct-orb--ml">
          <svg viewBox="0 0 260 260">
            <circle cx="130" cy="130" r="126" fill={`url(#${idOrbLg})`} stroke={`url(#${idRimWarm})`} strokeWidth="2" />
            <path d="M 164 236 A 112 112 0 0 0 236 164" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.94" />
          </svg>
        </div>
        <div className="ct-orb ct-orb--mid-bead">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill={`url(#${idOrbBd})`} stroke={`url(#${idRimWarm})`} strokeWidth="1.5" />
            <ellipse cx="33" cy="27" rx="13" ry="7.5" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
          </svg>
        </div>
        <div className="ct-orb ct-orb--bl-bead">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill={`url(#${idOrbBd})`} stroke={`url(#${idRimWarm})`} strokeWidth="1.5" />
            <ellipse cx="33" cy="27" rx="13" ry="7.5" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
          </svg>
        </div>
        <div className="ct-orb ct-orb--br">
          <svg viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="196" fill={`url(#${idOrbLg})`} stroke={`url(#${idRimBr})`} strokeWidth="2.2" />
            <path d="M 24 155 A 178 178 0 0 1 155 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.95" />
          </svg>
        </div>
      </div>

      <main className="ct-main">
        <div className="ct-grid">
          {/* Editorial Left Column */}
          <div className="ct-editorial">
            <span className="ct-eyebrow">
              <span className="ct-eyebrow-dot" aria-hidden="true" />
              <span>{t('Contact us', 'Fale connosco')}</span>
            </span>

            <div className="ct-headline-block">
              <h1 className="ct-h1">
                {lang === 'pt' ? (
                  <>
                    Vamos começar
                    <br />
                    algo
                    <em>real.</em>
                  </>
                ) : (
                  <>
                    Let&apos;s start
                    <br />
                    something
                    <em>real.</em>
                  </>
                )}
              </h1>

              <p className="ct-lede">
                {t(
                  "Have a project in mind? Reach out to us. We'd love to hear about your ideas and help bring them to life.",
                  'Tem um projeto em mente? Fale connosco. Queremos ouvir as suas ideias e ajudar a torná-las realidade.'
                )}
              </p>
            </div>

            <div className="ct-info-bar">
              <div className="ct-info-item">
                <span className="ct-info-orb" aria-hidden="true">
                  <MapPin size={16} />
                </span>
                <div>
                  <p className="ct-info-title">Luanda, Angola</p>
                  <p className="ct-info-sub">{t('Our studio', 'O nosso estúdio')}</p>
                </div>
              </div>

              <a href="mailto:contact@razlo.digital" className="ct-info-item">
                <span className="ct-info-orb" aria-hidden="true">
                  <Mail size={16} />
                </span>
                <div>
                  <p className="ct-info-title">contact@razlo.digital</p>
                  <p className="ct-info-sub">{t('Drop us a line', 'Envie um e-mail')}</p>
                </div>
              </a>

              <a
                href="https://wa.me/244926183068"
                target="_blank"
                rel="noopener noreferrer"
                className="ct-info-item"
              >
                <span className="ct-info-orb" aria-hidden="true">
                  <Clock size={16} />
                </span>
                <div>
                  <p className="ct-info-title">{t('Mon – Sat, 9AM – 6PM', 'Seg – Sáb, 9h – 18h')}</p>
                  <p className="ct-info-sub">{t('WhatsApp direct', 'WhatsApp direto')}</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Porcelain Liquid-Glass Form Card */}
          <div className="ct-card">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="ct-form">
                <div className="ct-row">
                  <div className="ct-field">
                    <label htmlFor={`ct-name-${uid}`}>
                      {t('Your name', 'O seu nome')} <span className="ct-req">*</span>
                    </label>
                    <input
                      id={`ct-name-${uid}`}
                      type="text"
                      name="name"
                      required
                      placeholder="João Silva"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="ct-field">
                    <label htmlFor={`ct-email-${uid}`}>
                      {t('Your email', 'O seu e-mail')} <span className="ct-req">*</span>
                    </label>
                    <input
                      id={`ct-email-${uid}`}
                      type="email"
                      name="email"
                      required
                      placeholder={t('you@domain.com', 'voce@dominio.com')}
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="ct-row">
                  <div className="ct-field ct-field--select">
                    <label htmlFor={`ct-service-${uid}`}>{t('Service needed', 'Serviço pretendido')}</label>
                    <GlassSelect
                      id={`ct-service-${uid}`}
                      label={t('Service needed', 'Serviço pretendido')}
                      value={formData.service}
                      placeholder={t('Select a service…', 'Escolha um serviço…')}
                      options={SERVICES}
                      lang={lang}
                      onChange={(service) => setFormData((prev) => ({ ...prev, service }))}
                    />
                  </div>

                  <div className="ct-field ct-field--select">
                    <label htmlFor={`ct-budget-${uid}`}>{t('Budget range', 'Orçamento estimado')}</label>
                    <GlassSelect
                      id={`ct-budget-${uid}`}
                      label={t('Budget range', 'Orçamento estimado')}
                      value={formData.budget}
                      placeholder={t('Select a range…', 'Escolha um intervalo…')}
                      options={BUDGETS}
                      lang={lang}
                      onChange={(budget) => setFormData((prev) => ({ ...prev, budget }))}
                    />
                  </div>
                </div>

                <div className="ct-field">
                  <label htmlFor={`ct-msg-${uid}`}>
                    {t('Tell us about your project', 'Conte-nos sobre o seu projeto')} <span className="ct-req">*</span>
                  </label>
                  <textarea
                    id={`ct-msg-${uid}`}
                    name="message"
                    required
                    rows={3}
                    placeholder={t(
                      'Describe your project, goals, timeline…',
                      'Descreva o seu projeto, objetivos, prazos…'
                    )}
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="ct-submit-btn">
                  <span>{t('Send Message', 'Enviar Mensagem')}</span>
                  <ArrowUpRight size={16} />
                </button>
              </form>
            ) : (
              <div className="ct-sent">
                <div className="ct-sent-icon">
                  <MessageCircle size={24} />
                </div>
                <h2>
                  {lang === 'pt' ? (
                    <>
                      Mensagem <em>enviada.</em>
                    </>
                  ) : (
                    <>
                      Message <em>dispatched.</em>
                    </>
                  )}
                </h2>
                <p>
                  {t(
                    "We've opened a conversation on WhatsApp with your details. Our team will review your brief and respond within 24 hours.",
                    'Abrimos uma conversa no WhatsApp com os seus dados. A nossa equipa analisará o briefing e responderá em 24 horas.'
                  )}
                </p>
                <button type="button" onClick={reset} className="ct-reset">
                  <span>{t('Send another', 'Enviar outra')}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Bottom Copyright & Social Strip (Facebook, Instagram, YouTube) */}
      <footer className="ct-bottom-bar">
        <p className="ct-copyright">
          &copy; {new Date().getFullYear()} Razlo Digital.{' '}
          {t('All rights reserved.', 'Todos os direitos reservados.')}
        </p>
        <div className="ct-follow">
          <span className="ct-follow-label">{t('Follow us', 'Siga-nos')}</span>
          <span className="ct-follow-rule" aria-hidden="true" />
          <div className="ct-social-row" aria-label={t('Social media', 'Redes sociais')}>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ct-social-orb"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ct-social-orb"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ct-social-orb"
              aria-label="YouTube"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
