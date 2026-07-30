import { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { useCurtain } from './Curtain';
import { useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

const NAV_LINKS = [
  { label: 'Works', path: '/works' },
  { label: 'About', path: '/about' },
  { label: 'Protocol', path: '/protocol' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { navigate } = useCurtain();
  const location = useLocation();
  // Bug fix: use lazy initializer to safely access window during SSR/hydration
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNav = (path: string) => {
    setMenuOpen(false);
    if (location.pathname !== path) navigate(path);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-[900] transition-all duration-500 navbar-blur',
        scrolled
          ? 'bg-[#F5F3EF]/80 dark:bg-noir-surface/80 border-b border-black/5 dark:border-white/5 py-3'
          : 'bg-transparent py-5'
      )}
    >
      <nav className="max-w-[1400px] mx-auto px-5 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav('/')}
          className="flex items-center gap-2 group focus:outline-none"
          aria-label="Razlo home"
        >
          <span className="text-lg font-bold tracking-tight text-[#0E0E0E] dark:text-white transition-colors">
            razlo
            <span className="text-[#B15D2E] dark:text-[#FFB692]">.</span>
          </span>
        </button>

        {/* Desktop Nav */}
        {!isMobile && (
          <div className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleNav(link.path)}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-full transition-all duration-200',
                    isActive
                      ? 'bg-[#0E0E0E] dark:bg-white text-white dark:text-[#0E0E0E]'
                      : 'text-[#0E0E0E]/70 dark:text-white/70 hover:text-[#0E0E0E] dark:hover:text-white hover:bg-[#0E0E0E]/5 dark:hover:bg-white/5'
                  )}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#0E0E0E]/70 dark:text-white/70 hover:text-[#0E0E0E] dark:hover:text-white hover:bg-[#0E0E0E]/5 dark:hover:bg-white/5 transition-all"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {isMobile && (
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#0E0E0E] dark:text-white hover:bg-[#0E0E0E]/5 dark:hover:bg-white/5 transition-all"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && isMobile && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-[#F5F3EF]/95 dark:bg-noir-surface/95 backdrop-blur-md border-b border-black/5 dark:border-white/5 px-5 py-6 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleNav(link.path)}
                  className={cn(
                    'w-full text-left px-4 py-3 text-base font-medium rounded-xl transition-all',
                    isActive
                      ? 'bg-[#0E0E0E] dark:bg-white text-white dark:text-[#0E0E0E]'
                      : 'text-[#0E0E0E]/80 dark:text-white/80 hover:bg-[#0E0E0E]/5 dark:hover:bg-white/5'
                  )}
                >
                  {link.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
