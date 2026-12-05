import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const BASE_ORIGIN = 'https://www.razlo.digital';
const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist', 'public');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');
const PROJECTS_TS_PATH = path.resolve(import.meta.dirname, '..', 'src', 'data', 'projects.ts');
const LANG_TS_PATH = path.resolve(import.meta.dirname, '..', 'src', 'i18n', 'LanguageContext.tsx');

const PHONE_DISPLAY = '+244 974 446 093';
const FEATURED_HOME_IDS = ['25', '23', '18', '24', '19', '05', '17', '15'];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadProjectsSummary() {
  try {
    const src = fs.readFileSync(PROJECTS_TS_PATH, 'utf8');
    const start = src.indexOf('export const PROJECTS');
    const end = src.indexOf('];', start);
    if (start === -1 || end === -1) return [];
    const arrayExpr = src.slice(src.indexOf('['), end + 1);
    return vm.runInNewContext(arrayExpr, Object.create(null), { timeout: 1000 });
  } catch {
    return [];
  }
}

function loadProjectPtTranslations() {
  try {
    const src = fs.readFileSync(LANG_TS_PATH, 'utf8');
    const start = src.indexOf('const PROJECT_PT');
    const end = src.indexOf('};', start);
    if (start === -1 || end === -1) return {};
    const objExpr = '(' + src.slice(src.indexOf('{', start), end + 1) + ')';
    return vm.runInNewContext(objExpr, Object.create(null), { timeout: 1000 });
  } catch {
    return {};
  }
}

function replaceMetaTag(html, attr, key, content) {
  const escaped = escapeHtml(content);
  const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`, 'i');
  if (re.test(html)) {
    return html.replace(re, `<meta ${attr}="${key}" content="${escaped}" />`);
  }
  return html.replace('</head>', `  <meta ${attr}="${key}" content="${escaped}" />\n</head>`);
}

function replaceCanonicalAndHreflang(html, canonicalUrl, enUrl, ptUrl) {
  let out = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  out = out.replace(
    /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="en" href="${enUrl}" />`
  );
  out = out.replace(
    /<link\s+rel="alternate"\s+hreflang="pt"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="pt" href="${ptUrl}" />`
  );
  out = out.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="x-default" href="${enUrl}" />`
  );
  return out;
}

function sharedNavHtml(lang) {
  if (lang === 'pt') {
    return `
  <header>
    <nav aria-label="Navegação principal">
      <a href="/pt">Razlo Digital Studio</a> ·
      <a href="/pt/works">Trabalhos</a> ·
      <a href="/pt/about">Sobre</a> ·
      <a href="/pt/pricing">Preços</a> ·
      <a href="/pt/contact">Contacto</a>
    </nav>
  </header>
`;
  }
  return `
  <header>
    <nav aria-label="Primary navigation">
      <a href="/">Razlo Digital Studio</a> ·
      <a href="/works">Works</a> ·
      <a href="/about">About</a> ·
      <a href="/pricing">Pricing</a> ·
      <a href="/contact">Contact</a>
    </nav>
  </header>
`;
}

function sharedFooterHtml(lang) {
  if (lang === 'pt') {
    return `
  <footer>
    <p>Razlo Digital Studio — Agência digital de criação de sites, AI SEO e cinema em Luanda, Angola, liderada por Rafael Bulezi.</p>
    <p>E-mail: <a href="mailto:contact@razlo.digital">contact@razlo.digital</a> · WhatsApp: ${PHONE_DISPLAY} · <a href="/pt/privacy">Privacidade</a> · <a href="/pt/terms">Termos</a></p>
  </footer>
`;
  }
  return `
  <footer>
    <p>Razlo Digital Studio — Creative technology studio in Luanda, Angola led by Rafael Bulezi. English &amp; Português.</p>
    <p>Email: <a href="mailto:contact@razlo.digital">contact@razlo.digital</a> · WhatsApp: ${PHONE_DISPLAY} · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></p>
  </footer>
`;
}

function shellWrap(lang, innerHtml) {
  return `
    <div class="razlo-ssr-shell" style="position:relative;z-index:1;background:#FAF0E6;color:#161210;font-family:sans-serif;padding:40px 24px;max-width:1100px;margin:0 auto;">
      ${sharedNavHtml(lang)}
      <main>
        ${innerHtml}
      </main>
      ${sharedFooterHtml(lang)}
    </div>
  `;
}

function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing built index.html at ${TEMPLATE_PATH}`);
  }
  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  const projects = loadProjectsSummary();
  const projectPt = loadProjectPtTranslations();

  const localizePt = (p) => {
    const tr = projectPt[p.id];
    if (!tr) return p;
    return {
      ...p,
      title: tr.title ?? p.title,
      description: tr.description ?? p.description,
    };
  };

  const featuredEn = FEATURED_HOME_IDS
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);
  const featuredPt = featuredEn.map(localizePt);

  const worksListEnHtml = projects
    .map(
      (p) =>
        `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.category)} (${escapeHtml(p.year)}) — ${escapeHtml(p.description)}</p></article>`
    )
    .join('\n      ');

  const worksListPtHtml = projects
    .map(localizePt)
    .map(
      (p) =>
        `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.category)} (${escapeHtml(p.year)}) — ${escapeHtml(p.description)}</p></article>`
    )
    .join('\n      ');

  const routeConfigs = [
    {
      lang: 'en',
      routePath: '/',
      enPath: '/',
      ptPath: '/pt',
      outFile: path.join(DIST_DIR, 'index.html'),
      title: 'Razlo Digital Studio — AI SEO, Web Development & Video Production',
      description:
        'Razlo Digital Studio is a bilingual creative technology studio in Luanda, Angola specializing in web development, brand identity, AI SEO, AI media, and cinematic video production.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${BASE_ORIGIN}/#webpage`,
        url: `${BASE_ORIGIN}/`,
        name: 'Razlo Digital Studio — AI SEO, Web Development & Video Production',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        about: { '@id': `${BASE_ORIGIN}/#organization` },
        inLanguage: 'en',
      },
      bodyHtml: shellWrap(
        'en',
        `
        <p>Based in Luanda, Angola</p>
        <h1>Digital experiences that move people.</h1>
        <p>Websites, brands, AI SEO, WebGL interactive applications, and films made to move people — crafted by Razlo Digital Studio in English and Portuguese.</p>
        <section>
          <h2>Our Values — Craft, Care &amp; Connection</h2>
          <p>We approach every project with clarity — honest and open. We obsess over craft in every detail, build with care for the humans behind the screen, and foster connection across every touchpoint.</p>
        </section>
        <section>
          <h2>Our Best Work</h2>
          ${featuredEn
            .map((p) => `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description)}</p></article>`)
            .join('\n          ')}
        </section>
        <section>
          <h2>How the work moves — Five-Stage Studio Process</h2>
          <ol>
            <li>01 Discovery Call — Brand, goals, and competitive clarity.</li>
            <li>02 Strategic Proposal — Custom scope, timeline, and fixed pricing.</li>
            <li>03 Design &amp; Architecture — Visual direction and technical architecture.</li>
            <li>04 Build &amp; Iterate — Weekly builds, QA, and performance tuning.</li>
            <li>05 Launch &amp; Handoff — Production deployment, SEO verification, and training.</li>
          </ol>
        </section>
      `
      ),
    },
    {
      lang: 'pt',
      routePath: '/pt',
      enPath: '/',
      ptPath: '/pt',
      outFile: path.join(DIST_DIR, 'pt', 'index.html'),
      title: 'Razlo Digital Studio — Agência Digital, Criação de Sites & Vídeo | Luanda',
      description:
        'A Razlo Digital Studio é uma agência digital em Luanda, Angola, especializada em criação de sites, AI SEO, identidade visual e produção cinematográfica.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${BASE_ORIGIN}/pt#webpage`,
        url: `${BASE_ORIGIN}/pt`,
        name: 'Razlo Digital Studio — Agência Digital, Criação de Sites & Vídeo | Luanda',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        about: { '@id': `${BASE_ORIGIN}/#organization` },
        inLanguage: 'pt',
      },
      bodyHtml: shellWrap(
        'pt',
        `
        <p>Com sede em Luanda, Angola · Agência Digital</p>
        <h1>Experiências digitais que movem pessoas.</h1>
        <p>Agência digital em Luanda dedicada à criação de sites, marcas, AI SEO, aplicações WebGL interativas e filmes feitos para mover pessoas em português e inglês.</p>
        <section>
          <h2>Nossos Valores — Rigor, Cuidado e Conexão</h2>
          <p>Abordamos cada projeto com clareza — honesta e transparente. Cuidamos do rigor em cada detalhe, criamos com cuidado pelas pessoas por trás do ecrã e geramos conexão em cada ponto de contacto.</p>
        </section>
        <section>
          <h2>O Nosso Melhor Trabalho</h2>
          ${featuredPt
            .map((p) => `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description)}</p></article>`)
            .join('\n          ')}
        </section>
        <section>
          <h2>Como o trabalho avança — Processo em Cinco Fases</h2>
          <ol>
            <li>01 Chamada de Descoberta — Clareza sobre marca, metas e posicionamento.</li>
            <li>02 Proposta Estratégica — Âmbito, prazos e orçamento transparente para criação de sites e média.</li>
            <li>03 Design e Arquitetura — Direção visual e arquitetura técnica.</li>
            <li>04 Construção e Iteração — Entregas semanais, testes e otimização de velocidade.</li>
            <li>05 Lançamento e Entrega — Publicação em produção, verificação SEO e formação da equipa.</li>
          </ol>
        </section>
      `
      ),
    },
    {
      lang: 'en',
      routePath: '/works',
      enPath: '/works',
      ptPath: '/pt/works',
      outFile: path.join(DIST_DIR, 'works', 'index.html'),
      title: 'Our Work — Web Design & Branding Projects | Razlo.digital Luanda',
      description:
        "Browse Razlo.digital's portfolio of websites, brand identities, AI media, and video projects built for clients in Angola and across Africa.",
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${BASE_ORIGIN}/works`,
        name: 'Our Work — Razlo Digital Studio Portfolio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'en',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: projects.length,
          itemListElement: projects.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.title,
            description: p.description,
          })),
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Works', item: `${BASE_ORIGIN}/works` },
          ],
        },
      },
      bodyHtml: shellWrap(
        'en',
        `
        <h1>Real projects, real impact.</h1>
        <p>Websites, interactive WebGL web apps, commercial video edits, and brand design crafted by Razlo Digital Studio in Luanda, Angola.</p>
        ${worksListEnHtml}
      `
      ),
    },
    {
      lang: 'pt',
      routePath: '/pt/works',
      enPath: '/works',
      ptPath: '/pt/works',
      outFile: path.join(DIST_DIR, 'pt', 'works', 'index.html'),
      title: 'Nosso Trabalho — Web Design & Branding | Razlo.digital Luanda',
      description:
        'Explore o portfólio da Razlo.digital com websites, identidades visuais, média com IA e filmes criados em Angola e para toda a África.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${BASE_ORIGIN}/pt/works`,
        name: 'Nosso Trabalho — Portfólio da Agência Digital Razlo',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'pt',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: projects.length,
          itemListElement: projects.map(localizePt).map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.title,
            description: p.description,
          })),
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_ORIGIN}/pt` },
            { '@type': 'ListItem', position: 2, name: 'Trabalhos', item: `${BASE_ORIGIN}/pt/works` },
          ],
        },
      },
      bodyHtml: shellWrap(
        'pt',
        `
        <h1>Projetos reais, impacto real.</h1>
        <p>Portfólio da nossa agência digital em Luanda: criação de sites, aplicações interativas WebGL, produção de vídeo e design de marca em Angola.</p>
        ${worksListPtHtml}
      `
      ),
    },
    {
      lang: 'en',
      routePath: '/pricing',
      enPath: '/pricing',
      ptPath: '/pt/pricing',
      outFile: path.join(DIST_DIR, 'pricing', 'index.html'),
      title: 'Pricing — Affordable Web Design & Branding in Angola | Razlo.digital',
      description:
        'Transparent web design, video, AI media, and branding pricing in Angola. Plans starting from $50 with no hidden fees.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: `${BASE_ORIGIN}/pricing`,
        name: 'Pricing — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'en',
        mainEntity: {
          '@type': 'OfferCatalog',
          name: 'Razlo Digital Studio Service Plans (USD / AOA)',
          itemListElement: [
            { '@type': 'Offer', name: 'Web Starter', price: '50', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Web Essential', price: '300', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Web Professional', price: '520', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Web Enterprise', price: '750', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'AI Media Campaign', price: '520', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Video Production Shoot', price: '550', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Brand Identity System', price: '140', priceCurrency: 'USD' },
          ],
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Pricing', item: `${BASE_ORIGIN}/pricing` },
          ],
        },
      },
      bodyHtml: shellWrap(
        'en',
        `
        <h1>Simple, transparent pricing.</h1>
        <p>Web Development from $50 to $750, AI Media &amp; AI SEO from $50 to $700, Video Production from $50 to $875, Graphic Design from $50 to $175, plus Equity Partnerships.</p>
      `
      ),
    },
    {
      lang: 'pt',
      routePath: '/pt/pricing',
      enPath: '/pricing',
      ptPath: '/pt/pricing',
      outFile: path.join(DIST_DIR, 'pt', 'pricing', 'index.html'),
      title: 'Preços — Criação de Sites, Vídeo e Branding em Angola | Razlo.digital',
      description:
        'Preços transparentes para criação de sites, vídeo, média com IA e branding em Angola. Planos a partir de $50 sem custos ocultos.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: `${BASE_ORIGIN}/pt/pricing`,
        name: 'Preços — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'pt',
        mainEntity: {
          '@type': 'OfferCatalog',
          name: 'Planos de Criação de Sites e Média — Razlo Digital Studio (USD / AOA)',
          itemListElement: [
            { '@type': 'Offer', name: 'Web Starter', price: '50', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Web Essential', price: '300', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Web Professional', price: '520', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Web Enterprise', price: '750', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Campanha Média IA', price: '520', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Rodagem de Vídeo', price: '550', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Sistema de Identidade Visual', price: '140', priceCurrency: 'USD' },
          ],
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_ORIGIN}/pt` },
            { '@type': 'ListItem', position: 2, name: 'Preços', item: `${BASE_ORIGIN}/pt/pricing` },
          ],
        },
      },
      bodyHtml: shellWrap(
        'pt',
        `
        <h1>Preços simples e transparentes.</h1>
        <p>Planos transparentes em USD e AOA na nossa agência digital em Luanda: criação de sites de $50 a $750, Média IA &amp; AI SEO de $50 a $700, Produção de Vídeo de $50 a $875, Design Gráfico de $50 a $175 e Parcerias por Participação.</p>
      `
      ),
    },
    {
      lang: 'en',
      routePath: '/about',
      enPath: '/about',
      ptPath: '/pt/about',
      outFile: path.join(DIST_DIR, 'about', 'index.html'),
      title: 'About Razlo Digital Studio | Creative Director Rafael Bulezi, Luanda',
      description:
        'Razlo Digital is an independent creative technology studio led by Rafael Bulezi in Luanda, Angola — uniting web systems, brand identity, cinema, and AI direction.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        url: `${BASE_ORIGIN}/about`,
        name: 'About Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        mainEntity: { '@id': `${BASE_ORIGIN}/#organization` },
        inLanguage: 'en',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'About', item: `${BASE_ORIGIN}/about` },
          ],
        },
      },
      bodyHtml: shellWrap(
        'en',
        `
        <h1>A studio built for presence.</h1>
        <p>Independent web engineering, visual identity, cinema, and AI direction crafted under one roof in Luanda, Angola by Rafael Bulezi.</p>
        <h2>Four Disciplines &amp; Studio Philosophy</h2>
        <p>Web Systems, Brand Identity, Cinema &amp; Motion, and AI Direction — built on Clarity before ornament, Built for everyday hands, Tools follow direction, and Craft with purpose.</p>
      `
      ),
    },
    {
      lang: 'pt',
      routePath: '/pt/about',
      enPath: '/about',
      ptPath: '/pt/about',
      outFile: path.join(DIST_DIR, 'pt', 'about', 'index.html'),
      title: 'Sobre a Razlo Digital Studio | Agência Digital em Luanda — Rafael Bulezi',
      description:
        'A Razlo Digital é uma agência digital e estúdio de tecnologia criativa em Luanda, Angola, liderado por Rafael Bulezi — criação de sites, identidade visual, cinema e direção de IA.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        url: `${BASE_ORIGIN}/pt/about`,
        name: 'Sobre a Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        mainEntity: { '@id': `${BASE_ORIGIN}/#organization` },
        inLanguage: 'pt',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_ORIGIN}/pt` },
            { '@type': 'ListItem', position: 2, name: 'Sobre', item: `${BASE_ORIGIN}/pt/about` },
          ],
        },
      },
      bodyHtml: shellWrap(
        'pt',
        `
        <h1>Um estúdio criado para presença.</h1>
        <p>Agência digital e estúdio em Luanda dedicado à criação de sites, engenharia web, identidade visual, cinema e direção de IA sob o mesmo teto por Rafael Bulezi.</p>
        <h2>Quatro Disciplinas &amp; Filosofia do Estúdio</h2>
        <p>Sistemas Web (criação de sites e plataformas WebGL), Identidade Visual, Cinema &amp; Motion e Direção de IA — guiados por Clareza antes do ornamento, Feito para mãos reais, Ferramentas seguem direção e Rigor com propósito.</p>
      `
      ),
    },
    {
      lang: 'en',
      routePath: '/contact',
      enPath: '/contact',
      ptPath: '/pt/contact',
      outFile: path.join(DIST_DIR, 'contact', 'index.html'),
      title: 'Contact — Start a Project with Razlo Digital Studio | Luanda, Angola',
      description:
        `Get in touch with Razlo Digital Studio in Luanda via email (contact@razlo.digital) or WhatsApp (${PHONE_DISPLAY}) for web development, AI SEO, video, and branding.`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        url: `${BASE_ORIGIN}/contact`,
        name: 'Contact — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        mainEntity: { '@id': `${BASE_ORIGIN}/#organization` },
        inLanguage: 'en',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: `${BASE_ORIGIN}/contact` },
          ],
        },
      },
      bodyHtml: shellWrap(
        'en',
        `
        <h1>Let's start something real.</h1>
        <p>Reach Razlo Digital Studio in Luanda, Angola at contact@razlo.digital or via WhatsApp ${PHONE_DISPLAY} (Mon–Sat, 9AM–6PM).</p>
      `
      ),
    },
    {
      lang: 'pt',
      routePath: '/pt/contact',
      enPath: '/contact',
      ptPath: '/pt/contact',
      outFile: path.join(DIST_DIR, 'pt', 'contact', 'index.html'),
      title: 'Contacto — Iniciar Projeto com a Razlo Digital Studio | Luanda, Angola',
      description:
        `Entre em contacto com a Razlo Digital Studio em Luanda por e-mail (contact@razlo.digital) ou WhatsApp (${PHONE_DISPLAY}) para criação de sites, AI SEO, vídeo e branding.`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        url: `${BASE_ORIGIN}/pt/contact`,
        name: 'Contacto — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        mainEntity: { '@id': `${BASE_ORIGIN}/#organization` },
        inLanguage: 'pt',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_ORIGIN}/pt` },
            { '@type': 'ListItem', position: 2, name: 'Contacto', item: `${BASE_ORIGIN}/pt/contact` },
          ],
        },
      },
      bodyHtml: shellWrap(
        'pt',
        `
        <h1>Vamos começar algo real.</h1>
        <p>Fale com a nossa agência digital em Luanda, Angola, pelo e-mail contact@razlo.digital ou WhatsApp ${PHONE_DISPLAY} (Seg–Sáb, 9h–18h) para projetos de criação de sites, AI SEO, vídeo e identidade visual.</p>
      `
      ),
    },
    {
      lang: 'en',
      routePath: '/privacy',
      enPath: '/privacy',
      ptPath: '/pt/privacy',
      outFile: path.join(DIST_DIR, 'privacy', 'index.html'),
      title: 'Privacy Policy — Razlo Digital Studio',
      description:
        'Privacy policy for Razlo Digital Studio (Luanda, Angola) covering inquiry data, language preferences, and embedded media.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: `${BASE_ORIGIN}/privacy`,
        name: 'Privacy Policy — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'en',
      },
      bodyHtml: shellWrap(
        'en',
        `
        <h1>Privacy Policy</h1>
        <p>Razlo Digital Studio collects only the project details you submit directly via email (contact@razlo.digital) or WhatsApp (${PHONE_DISPLAY}), and stores your language preference locally in your browser.</p>
      `
      ),
    },
    {
      lang: 'pt',
      routePath: '/pt/privacy',
      enPath: '/privacy',
      ptPath: '/pt/privacy',
      outFile: path.join(DIST_DIR, 'pt', 'privacy', 'index.html'),
      title: 'Política de Privacidade — Razlo Digital Studio',
      description:
        'Política de privacidade da Razlo Digital Studio (Luanda, Angola) sobre dados de contacto, preferências de idioma e média incorporada.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: `${BASE_ORIGIN}/pt/privacy`,
        name: 'Política de Privacidade — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'pt',
      },
      bodyHtml: shellWrap(
        'pt',
        `
        <h1>Política de Privacidade</h1>
        <p>A Razlo Digital Studio (agência digital em Luanda, Angola) recolhe apenas os dados de projeto que partilha diretamente por e-mail (contact@razlo.digital) ou WhatsApp (${PHONE_DISPLAY}) e guarda a sua preferência de idioma no navegador.</p>
      `
      ),
    },
    {
      lang: 'en',
      routePath: '/terms',
      enPath: '/terms',
      ptPath: '/pt/terms',
      outFile: path.join(DIST_DIR, 'terms', 'index.html'),
      title: 'Terms of Service — Razlo Digital Studio',
      description:
        'Terms of service for Razlo Digital Studio covering web development, AI SEO, branding, and video production engagements.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: `${BASE_ORIGIN}/terms`,
        name: 'Terms of Service — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'en',
      },
      bodyHtml: shellWrap(
        'en',
        `
        <h1>Terms of Service</h1>
        <p>Terms governing web development, interactive 3D apps, AI SEO, brand identity, and video production engagements with Razlo Digital Studio in Luanda, Angola.</p>
      `
      ),
    },
    {
      lang: 'pt',
      routePath: '/pt/terms',
      enPath: '/terms',
      ptPath: '/pt/terms',
      outFile: path.join(DIST_DIR, 'pt', 'terms', 'index.html'),
      title: 'Termos de Serviço — Razlo Digital Studio',
      description:
        'Termos de serviço da Razlo Digital Studio para criação de sites, AI SEO, identidade visual e produção de vídeo.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: `${BASE_ORIGIN}/pt/terms`,
        name: 'Termos de Serviço — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'pt',
      },
      bodyHtml: shellWrap(
        'pt',
        `
        <h1>Termos de Serviço</h1>
        <p>Termos aplicáveis aos serviços de criação de sites, aplicações 3D interativas, AI SEO, identidade visual e produção de vídeo prestados pela Razlo Digital Studio em Luanda, Angola.</p>
      `
      ),
    },
  ];

  for (const cfg of routeConfigs) {
    const canonicalUrl = cfg.routePath === '/' ? `${BASE_ORIGIN}/` : `${BASE_ORIGIN}${cfg.routePath}`;
    const enUrl = cfg.enPath === '/' ? `${BASE_ORIGIN}/` : `${BASE_ORIGIN}${cfg.enPath}`;
    const ptUrl = `${BASE_ORIGIN}${cfg.ptPath}`;
    const isPt = cfg.lang === 'pt';

    let pageHtml = template;
    pageHtml = pageHtml.replace(/<html\s+lang="[^"]*"/i, `<html lang="${cfg.lang}"`);
    pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(cfg.title)}</title>`);
    pageHtml = replaceMetaTag(pageHtml, 'name', 'description', cfg.description);
    pageHtml = replaceMetaTag(pageHtml, 'property', 'og:locale', isPt ? 'pt_PT' : 'en_US');
    pageHtml = replaceMetaTag(pageHtml, 'property', 'og:locale:alternate', isPt ? 'en_US' : 'pt_PT');
    pageHtml = replaceMetaTag(pageHtml, 'property', 'og:url', canonicalUrl);
    pageHtml = replaceMetaTag(pageHtml, 'property', 'og:title', cfg.title);
    pageHtml = replaceMetaTag(pageHtml, 'property', 'og:description', cfg.description);
    pageHtml = replaceMetaTag(pageHtml, 'name', 'twitter:url', canonicalUrl);
    pageHtml = replaceMetaTag(pageHtml, 'name', 'twitter:title', cfg.title);
    pageHtml = replaceMetaTag(pageHtml, 'name', 'twitter:description', cfg.description);
    pageHtml = replaceCanonicalAndHreflang(pageHtml, canonicalUrl, enUrl, ptUrl);

    const routeJsonTag = `<script type="application/ld+json">${JSON.stringify(cfg.jsonLd)}</script>`;
    pageHtml = pageHtml.replace('</head>', `  ${routeJsonTag}\n</head>`);
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${cfg.bodyHtml}</div>`);

    fs.mkdirSync(path.dirname(cfg.outFile), { recursive: true });
    fs.writeFileSync(cfg.outFile, pageHtml, 'utf8');
    console.log(`Prerendered SEO route: ${cfg.routePath} (${cfg.lang}) -> ${path.relative(DIST_DIR, cfg.outFile)}`);
  }
}

main();
