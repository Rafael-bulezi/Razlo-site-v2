import { memo, useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useCurtain } from './Curtain';
import { useLanguage } from '../i18n/LanguageContext';
import { preloadRoute } from '../lib/routePrefetch';
import RazloLogo from './RazloLogo';
import './Footer.css';

const LINKS = [
  { label: 'Home', labelPt: 'Início', path: '/' },
  { label: 'Works', labelPt: 'Trabalhos', path: '/works' },
  { label: 'Videos', labelPt: 'Vídeos', path: '/videos' },
  { label: 'About', labelPt: 'Sobre', path: '/about' },
  { label: 'Pricing', labelPt: 'Preços', path: '/pricing' },
  { label: 'Contact', labelPt: 'Contacto', path: '/contact' },
];

const ICON_INSTAGRAM = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const ICON_FACEBOOK = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

const ICON_WHATSAPP = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.86L2 22l5.3-1.39A9.92 9.92 0 1 0 12.04 2zm0 18.14a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.26 8.26 0 1 1 7 3.88zm4.53-6.18c-.25-.12-1.47-.73-1.7-.81s-.4-.12-.56.12-.64.81-.79.98-.29.19-.54.06a6.77 6.77 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.5s.25-.29.37-.43.17-.25.25-.41.04-.31-.02-.43-.56-1.36-.77-1.86c-.2-.49-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31 2.79 2.79 0 0 0-.87 2.08 4.86 4.86 0 0 0 1.02 2.58 11.12 11.12 0 0 0 4.26 3.77c.6.26 1.06.41 1.42.53a3.43 3.43 0 0 0 1.57.1 2.57 2.57 0 0 0 1.68-1.18 2.08 2.08 0 0 0 .14-1.18c-.06-.11-.23-.17-.48-.3z" />
  </svg>
);

const ICON_EXPLORE_ARROW = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" />
  </svg>
);

const ICON_MAIL = (
  <svg className="ft-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </svg>
);

const ICON_SUBMIT_ARROW = (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 10h12M11 5l5 5-5 5" />
  </svg>
);

const ICON_CENTER_STAR = (
  <svg className="ft-center-star" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 0.5 L9.8 6.2 L15.5 8 L9.8 9.8 L8 15.5 L6.2 9.8 L0.5 8 L6.2 6.2 Z" />
  </svg>
);

const ICON_LOCATION_PIN = (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 1.2a4.6 4.6 0 0 0-4.6 4.6c0 3.3 4.6 8.8 4.6 8.8s4.6-5.5 4.6-8.8A4.6 4.6 0 0 0 8 1.2zm0 6.3a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4z" />
  </svg>
);

const FooterLogo = memo(function FooterLogo() {
  return <RazloLogo size={54} mode="interactive" framed />;
});

const FooterBackdrop = memo(function FooterBackdrop({ uid }: { uid: string }) {
  const idOrbLg = `ft-olg-${uid}`;
  const idOrbBd = `ft-obd-${uid}`;
  const idRimWarm = `ft-rw-${uid}`;
  const idRimBr = `ft-rbr-${uid}`;

  return (
    <>
      <svg className="ft-svg-defs" aria-hidden="true">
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
      <svg className="ft-waves" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 990 0 C 1080 180, 1220 270, 1600 280 L 1600 0 Z" fill="rgba(241, 210, 184, 0.28)" />
        <path d="M 1210 245 C 1340 190, 1440 70, 1600 48" fill="none" stroke="rgba(214, 126, 68, 0.50)" strokeWidth="1.35" />
        <path d="M 120 900 C 380 780, 560 880, 790 890 C 1020 900, 1140 740, 1420 755" fill="none" stroke="rgba(218, 138, 82, 0.34)" strokeWidth="1.2" />
      </svg>

      {/* Peripheral 3D Translucent Glass Orbs */}
      <div className="ft-orbs" aria-hidden="true">
        <div className="ft-orb ft-orb--ml">
          <svg viewBox="0 0 260 260">
            <circle cx="130" cy="130" r="126" fill={`url(#${idOrbLg})`} stroke={`url(#${idRimWarm})`} strokeWidth="2" />
            <path d="M 140 244 A 116 116 0 0 0 244 140" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.64" />
            <path d="M 164 236 A 112 112 0 0 0 236 164" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.96" />
          </svg>
        </div>
        <div className="ft-orb ft-orb--mr">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill={`url(#${idOrbBd})`} stroke={`url(#${idRimWarm})`} strokeWidth="1.5" />
            <ellipse cx="33" cy="27" rx="14" ry="8" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.94" />
            <path d="M 38 88 A 40 40 0 0 0 86 58" fill="none" stroke="#FFF4E6" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
          </svg>
        </div>
        <div className="ft-orb ft-orb--bl">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill={`url(#${idOrbBd})`} stroke={`url(#${idRimWarm})`} strokeWidth="1.5" />
            <ellipse cx="33" cy="27" rx="13" ry="7.5" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
            <path d="M 38 88 A 40 40 0 0 0 86 58" fill="none" stroke="#FFF4E6" strokeWidth="3" strokeLinecap="round" opacity="0.80" />
          </svg>
        </div>
        <div className="ft-orb ft-orb--bc">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill={`url(#${idOrbBd})`} stroke={`url(#${idRimWarm})`} strokeWidth="2" />
            <ellipse cx="34" cy="28" rx="14" ry="8" transform="rotate(-30 34 28)" fill="#FFFFFF" opacity="0.92" />
          </svg>
        </div>
        <div className="ft-orb ft-orb--br">
          <svg viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="196" fill={`url(#${idOrbLg})`} stroke={`url(#${idRimBr})`} strokeWidth="2.2" />
            <path d="M 16 185 A 184 184 0 0 1 185 16" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.66" />
            <path d="M 24 155 A 178 178 0 0 1 155 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.96" />
          </svg>
        </div>
      </div>
    </>
  );
});

const Footer = () => {
  const { navigate } = useCurtain();
  const { lang, t } = useLanguage();
  const location = useLocation();
  const uid = useId().replace(/:/g, '');
  const [email, setEmail] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const timerRef = useRef<number | null>(null);
  const isPtRoute = location.pathname === '/pt' || location.pathname.startsWith('/pt/');
  const resolvePath = (p: string) => (isPtRoute ? (p === '/' ? '/pt' : `/pt${p}`) : p);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToastVisible(false), 2600);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const val = email.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      showToast(t('Please enter a valid email address.', 'Introduza um endereço de e-mail válido.'));
      return;
    }
    showToast(t(`You're in the loop — subscribed ${val}`, `Subscrito com sucesso — ${val}`));
    setEmail('');
  };

  return (
    <div className="rz-footer-wrap">
      <FooterBackdrop uid={uid} />

      <footer className="ft-shell" role="contentinfo">
        <div className="ft-columns">
          {/* Column 1: Brand & Socials */}
          <div className="ft-brand-col">
            <a
              href={resolvePath('/')}
              className="ft-brand-lockup"
              onPointerEnter={() => preloadRoute('/')}
              onClick={(e) => {
                e.preventDefault();
                navigate(resolvePath('/'));
              }}
            >
              <FooterLogo />
              <span className="ft-brand-text">
                <span className="ft-brand-name">Razlo</span>
                <span className="ft-brand-sub">DIGITAL STUDIO</span>
              </span>
            </a>

            <div className="ft-brand-copy">
              <p>{t('Ideas. Design. Impact.', 'Ideias. Design. Impacto.')}</p>
              <p>
                {t('Building digital experiences', 'Criando experiências digitais')}
                <br />
                {t('that move.', 'que marcam.')}
              </p>
            </div>

            <div className="ft-social-row" aria-label="Social media links">
              <a
                href="https://www.instagram.com/razlo.digital/"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-orb"
                aria-label="Instagram"
              >
                {ICON_INSTAGRAM}
              </a>
              <a
                href="https://web.facebook.com/profile.php?id=61586714334907"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-orb"
                aria-label="Facebook"
              >
                {ICON_FACEBOOK}
              </a>
              <a
                href="https://wa.me/244974446093"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-orb"
                aria-label="WhatsApp"
              >
                {ICON_WHATSAPP}
              </a>
            </div>
          </div>

          <div className="ft-divider" aria-hidden="true" />

          {/* Column 2: Explore */}
          <nav aria-label="Footer navigation">
            <div className="ft-eyebrow">{t('EXPLORE', 'EXPLORAR')}</div>
            <ul className="ft-explore-list">
              {LINKS.map((link) => {
                const targetPath = resolvePath(link.path);
                return (
                  <li key={link.path}>
                    <a
                      href={targetPath}
                      className="ft-explore-link"
                      onPointerEnter={() => preloadRoute(link.path)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(targetPath);
                      }}
                    >
                      <span>{lang === 'pt' ? link.labelPt : link.label}</span>
                      {ICON_EXPLORE_ARROW}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ft-divider" aria-hidden="true" />

          {/* Column 3: Stay In The Loop */}
          <div className="ft-loop-col">
            <div className="ft-eyebrow">{t('STAY IN THE LOOP', 'FIQUE A PAR')}</div>
            <h2 className="ft-loop-heading">
              {t('Get the latest updates,', 'Receba as últimas novidades,')}
              <br />
              {t('projects and ', 'projetos e ')}
              <em>{t('ideas', 'ideias')}</em>.
            </h2>
            <form className="ft-glass-form" onSubmit={handleSubmit} noValidate>
              {ICON_MAIL}
              <input
                type="email"
                className="ft-glass-input"
                placeholder={t('Your email address', 'O seu e-mail')}
                aria-label={t('Your email address', 'O seu e-mail')}
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="ft-submit-orb" aria-label={t('Subscribe to newsletter', 'Subscrever newsletter')}>
                {ICON_SUBMIT_ARROW}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Frosted Liquid-Glass Copyright Capsule */}
        <div className="ft-capsule">
          <div className="ft-capsule-left">
            &copy; {new Date().getFullYear()} Razlo Digital. {t('All rights reserved.', 'Todos os direitos reservados.')}
          </div>
          <div className="ft-capsule-center" aria-hidden="true">
            <span className="ft-center-rule" />
            {ICON_CENTER_STAR}
            <span className="ft-center-rule" />
          </div>
          <div className="ft-capsule-right">
            <a
              href={resolvePath('/privacy')}
              className="ft-legal-link"
              onClick={(e) => {
                e.preventDefault();
                navigate(resolvePath('/privacy'));
              }}
            >
              {t('Privacy', 'Privacidade')}
            </a>
            <span className="ft-loc-divider" aria-hidden="true" />
            <a
              href={resolvePath('/terms')}
              className="ft-legal-link"
              onClick={(e) => {
                e.preventDefault();
                navigate(resolvePath('/terms'));
              }}
            >
              {t('Terms', 'Termos')}
            </a>
            <span className="ft-loc-divider" aria-hidden="true" />
            <span className="ft-loc-item">
              {ICON_LOCATION_PIN}
              <span>Luanda, Angola</span>
            </span>
          </div>
        </div>
      </footer>

      <div className={`ft-toast${toastVisible ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </div>
  );
};

export default memo(Footer);
