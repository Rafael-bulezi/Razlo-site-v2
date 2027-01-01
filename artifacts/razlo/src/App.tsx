import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CurtainProvider, useCurtain } from './components/Curtain';
import { LanguageProvider, isPtPathname, useLanguage } from './i18n/LanguageContext';
import RazloLogo from './components/RazloLogo';
import Home from './pages/Home';

const Works = lazy(() => import('./pages/Works'));
const Videos = lazy(() => import('./pages/Videos'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Legal = lazy(() => import('./pages/Legal'));

function LanguageRouteSync() {
  const location = useLocation();
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const queryLang = new URLSearchParams(location.search).get('lang');
    if (isPtPathname(location.pathname) || queryLang === 'pt') {
      if (lang !== 'pt') setLang('pt');
    } else if (queryLang === 'en' && lang !== 'en') {
      setLang('en');
    }
  }, [location.pathname, location.search, lang, setLang]);

  return null;
}

function NotFoundPage() {
  const { navigate } = useCurtain();
  const { t } = useLanguage();
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-[#F5F3EF] dark:bg-[#0E0E0E] px-6 text-center text-[#0E0E0E] dark:text-white">
      <RazloLogo size={56} mode="shutter" framed className="mb-6" />
      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B15D2E] dark:text-[#FFB692]">
        {t('404 · Page not found', '404 · Página não encontrada')}
      </p>
      <h1 className="mt-4 font-serif text-4xl sm:text-5xl tracking-tight">
        {t('Nothing lives at this address.', 'Não existe nada neste endereço.')}
      </h1>
      <p className="mt-4 max-w-md text-sm text-black/60 dark:text-white/60">
        {t('The page you requested has moved or does not exist.', 'A página que procura foi movida ou não existe.')}
      </p>
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          navigate('/');
        }}
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#B15D2E]/40 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B15D2E] dark:text-[#FFB692] hover:bg-[#B15D2E] hover:text-white transition-colors"
      >
        {t('Back to Home →', 'Voltar ao Início →')}
      </a>
    </section>
  );
}

function BootDismiss() {
  useEffect(() => {
    const boot = document.getElementById('rz-boot');
    if (!boot) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      boot.remove();
      return;
    }
    boot.classList.add('is-done');
    const timer = window.setTimeout(() => boot.remove(), 360);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}

function AppContent() {
  return (
    <main className="relative w-full transition-colors duration-500">
      <LanguageRouteSync />
      {/* CurtainProvider lives here so it has access to useNavigate */}
      <CurtainProvider>
        <Suspense fallback={null}>
          <BootDismiss />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/works" element={<Works />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/privacy" element={<Legal mode="privacy" />} />
            <Route path="/terms" element={<Legal mode="terms" />} />
            <Route path="/pt" element={<Home />} />
            <Route path="/pt/works" element={<Works />} />
            <Route path="/pt/videos" element={<Videos />} />
            <Route path="/pt/about" element={<About />} />
            <Route path="/pt/contact" element={<Contact />} />
            <Route path="/pt/pricing" element={<Pricing />} />
            <Route path="/pt/privacy" element={<Legal mode="privacy" />} />
            <Route path="/pt/terms" element={<Legal mode="terms" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </CurtainProvider>
    </main>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}
