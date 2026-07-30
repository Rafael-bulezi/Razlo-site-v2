import { useCurtain } from './Curtain';

const LINKS = [
  { label: 'Works', path: '/works' },
  { label: 'About', path: '/about' },
  { label: 'Protocol', path: '/protocol' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
];

const Footer = () => {
  const { navigate } = useCurtain();

  return (
    <footer className="border-t border-[#0E0E0E]/10 dark:border-white/10 py-14 px-5 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
          {/* Brand */}
          <div>
            <button
              onClick={() => navigate('/')}
              className="font-bold text-2xl tracking-tight text-[#0E0E0E] dark:text-white mb-2 focus:outline-none"
            >
              razlo<span className="text-[#B15D2E] dark:text-[#FFB692]">.</span>
            </button>
            <p className="text-[#0E0E0E]/40 dark:text-white/40 text-xs max-w-xs leading-relaxed">
              Creative technology studio based in Luanda, Angola. We build things that matter.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {LINKS.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className="text-sm text-[#0E0E0E]/50 dark:text-white/50 hover:text-[#B15D2E] dark:hover:text-[#FFB692] transition-colors focus:outline-none"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Social / CTA */}
          <div className="flex gap-4">
            <a
              href="https://wa.me/244926183068"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-5 py-2.5 rounded-full bg-[#0E0E0E] dark:bg-white text-white dark:text-[#0E0E0E] hover:opacity-80 transition-opacity font-medium"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#0E0E0E]/5 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3 text-[#0E0E0E]/30 dark:text-white/30 text-xs">
          <span>© {new Date().getFullYear()} Razlo Digital Studio. All rights reserved.</span>
          <span>Luanda, Angola</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
