import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const BASE_ORIGIN = 'https://www.razlo.digital';
const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist', 'public');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');
const PROJECTS_TS_PATH = path.resolve(import.meta.dirname, '..', 'src', 'data', 'projects.ts');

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

function replaceMetaTag(html, attr, key, content) {
  const escaped = escapeHtml(content);
  const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`, 'i');
  if (re.test(html)) {
    return html.replace(re, `<meta ${attr}="${key}" content="${escaped}" />`);
  }
  return html.replace('</head>', `  <meta ${attr}="${key}" content="${escaped}" />\n</head>`);
}

function replaceCanonicalAndHreflang(html, canonicalUrl) {
  let out = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  out = out.replace(
    /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="en" href="${canonicalUrl}" />`
  );
  out = out.replace(
    /<link\s+rel="alternate"\s+hreflang="pt"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="pt" href="${canonicalUrl}?lang=pt" />`
  );
  out = out.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`
  );
  return out;
}

const SHARED_NAV_HTML = `
  <header>
    <nav aria-label="Primary navigation">
      <a href="/">Razlo Digital Studio</a> ·
      <a href="/works">Works / Trabalhos</a> ·
      <a href="/about">About / Sobre</a> ·
      <a href="/pricing">Pricing / Preços</a> ·
      <a href="/contact">Contact / Contacto</a>
    </nav>
  </header>
`;

const SHARED_FOOTER_HTML = `
  <footer>
    <p>Razlo Digital Studio — Creative technology studio in Luanda, Angola led by Rafael Bulezi. English &amp; Português.</p>
    <p>Email: <a href="mailto:contact@razlo.digital">contact@razlo.digital</a> · WhatsApp: +244 926 183 068</p>
  </footer>
`;

function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing built index.html at ${TEMPLATE_PATH}`);
  }
  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  const projects = loadProjectsSummary();

  const worksListHtml = projects
    .map(
      (p) =>
        `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.category)} (${escapeHtml(p.year)}) — ${escapeHtml(p.description)}</p></article>`
    )
    .join('\n      ');

  const routeConfigs = [
    {
      routePath: '/',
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
        inLanguage: ['en', 'pt'],
      },
      bodyHtml: `
        <div class="razlo-ssr-shell" style="position:relative;z-index:1;background:#FAF0E6;color:#161210;font-family:sans-serif;padding:40px 24px;max-width:1100px;margin:0 auto;">
          ${SHARED_NAV_HTML}
          <main>
            <p>Based in Luanda, Angola · Com sede em Luanda</p>
            <h1>Digital experiences that move people.</h1>
            <p>Websites, brands, AI SEO, WebGL interactive applications, and films made to move people — crafted by Razlo Digital Studio in English and Portuguese.</p>
            <section>
              <h2>Our Values — Craft, Care &amp; Connection</h2>
              <p>We approach every project with clarity — honest and open. We obsess over craft in every detail, build with care for the humans behind the screen, and foster connection across every touchpoint.</p>
            </section>
            <section>
              <h2>Our Best Work / Projetos em Destaque</h2>
              ${projects
                .filter((p) => ['01', '23', '18', '24', '19', '17', '15', '05'].includes(p.id))
                .map(
                  (p) =>
                    `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description)}</p></article>`
                )
                .join('\n              ')}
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
          </main>
          ${SHARED_FOOTER_HTML}
        </div>
      `,
    },
    {
      routePath: '/works',
      outFile: path.join(DIST_DIR, 'works', 'index.html'),
      title: 'Our Work — Web Design, Web Apps, Branding & Video | Razlo Digital Studio',
      description:
        "Browse Razlo Digital Studio's curated portfolio of websites, 3D WebGL web apps (Pamosi Viva Surdo, Arduino AC Lamp 3D, Ingenium 2.0), AI media, and films from Luanda.",
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${BASE_ORIGIN}/works`,
        name: 'Our Work — Razlo Digital Studio Portfolio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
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
      bodyHtml: `
        <div class="razlo-ssr-shell" style="position:relative;z-index:1;background:#FAF0E6;color:#161210;font-family:sans-serif;padding:40px 24px;max-width:1100px;margin:0 auto;">
          ${SHARED_NAV_HTML}
          <main>
            <h1>A moving archive — Selected Works &amp; Case Studies</h1>
            <p>Websites, interactive WebGL web apps, commercial video edits, and brand design crafted by Razlo Digital Studio in Luanda, Angola.</p>
            ${worksListHtml}
          </main>
          ${SHARED_FOOTER_HTML}
        </div>
      `,
    },
    {
      routePath: '/pricing',
      outFile: path.join(DIST_DIR, 'pricing', 'index.html'),
      title: 'Pricing — Transparent Web Design, Video & Branding Plans | Razlo Digital Studio',
      description:
        'Transparent pricing in USD and AOA for web development, AI SEO, AI media, video production, and brand identity in Angola. Plans starting from $50.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: `${BASE_ORIGIN}/pricing`,
        name: 'Pricing — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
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
      bodyHtml: `
        <div class="razlo-ssr-shell" style="position:relative;z-index:1;background:#FAF0E6;color:#161210;font-family:sans-serif;padding:40px 24px;max-width:1100px;margin:0 auto;">
          ${SHARED_NAV_HTML}
          <main>
            <h1>Simple, transparent pricing in USD &amp; AOA.</h1>
            <p>Web Development from $50 to $750, AI Media &amp; AI SEO from $50 to $700, Video Production from $50 to $875, Graphic Design from $50 to $175, plus Equity Partnerships.</p>
          </main>
          ${SHARED_FOOTER_HTML}
        </div>
      `,
    },
    {
      routePath: '/about',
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
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'About', item: `${BASE_ORIGIN}/about` },
          ],
        },
      },
      bodyHtml: `
        <div class="razlo-ssr-shell" style="position:relative;z-index:1;background:#FAF0E6;color:#161210;font-family:sans-serif;padding:40px 24px;max-width:1100px;margin:0 auto;">
          ${SHARED_NAV_HTML}
          <main>
            <h1>A studio built for presence.</h1>
            <p>Independent web engineering, visual identity, cinema, and AI direction crafted under one roof in Luanda, Angola by Rafael Bulezi.</p>
            <h2>Four Disciplines &amp; Studio Philosophy</h2>
            <p>Web Systems, Brand Identity, Cinema &amp; Motion, and AI Direction — built on Clarity before ornament, Built for everyday hands, Tools follow direction, and Craft with purpose.</p>
          </main>
          ${SHARED_FOOTER_HTML}
        </div>
      `,
    },
    {
      routePath: '/contact',
      outFile: path.join(DIST_DIR, 'contact', 'index.html'),
      title: 'Contact — Start a Project with Razlo Digital Studio | Luanda, Angola',
      description:
        'Get in touch with Razlo Digital Studio in Luanda via email (contact@razlo.digital) or WhatsApp (+244 926 183 068) for web development, AI SEO, video, and branding.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        url: `${BASE_ORIGIN}/contact`,
        name: 'Contact — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        mainEntity: { '@id': `${BASE_ORIGIN}/#organization` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: `${BASE_ORIGIN}/contact` },
          ],
        },
      },
      bodyHtml: `
        <div class="razlo-ssr-shell" style="position:relative;z-index:1;background:#FAF0E6;color:#161210;font-family:sans-serif;padding:40px 24px;max-width:1100px;margin:0 auto;">
          ${SHARED_NAV_HTML}
          <main>
            <h1>Let's start something real.</h1>
            <p>Reach Razlo Digital Studio in Luanda, Angola at contact@razlo.digital or via WhatsApp +244 926 183 068 (Mon–Sat, 9AM–6PM).</p>
          </main>
          ${SHARED_FOOTER_HTML}
        </div>
      `,
    },
  ];

  for (const cfg of routeConfigs) {
    const canonicalUrl = cfg.routePath === '/' ? `${BASE_ORIGIN}/` : `${BASE_ORIGIN}${cfg.routePath}`;
    let pageHtml = template;
    pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(cfg.title)}</title>`);
    pageHtml = replaceMetaTag(pageHtml, 'name', 'description', cfg.description);
    pageHtml = replaceMetaTag(pageHtml, 'property', 'og:url', canonicalUrl);
    pageHtml = replaceMetaTag(pageHtml, 'property', 'og:title', cfg.title);
    pageHtml = replaceMetaTag(pageHtml, 'property', 'og:description', cfg.description);
    pageHtml = replaceMetaTag(pageHtml, 'name', 'twitter:url', canonicalUrl);
    pageHtml = replaceMetaTag(pageHtml, 'name', 'twitter:title', cfg.title);
    pageHtml = replaceMetaTag(pageHtml, 'name', 'twitter:description', cfg.description);
    pageHtml = replaceCanonicalAndHreflang(pageHtml, canonicalUrl);

    const routeJsonTag = `<script type="application/ld+json">${JSON.stringify(cfg.jsonLd)}</script>`;
    pageHtml = pageHtml.replace('</head>', `  ${routeJsonTag}\n</head>`);
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${cfg.bodyHtml}</div>`);

    fs.mkdirSync(path.dirname(cfg.outFile), { recursive: true });
    fs.writeFileSync(cfg.outFile, pageHtml, 'utf8');
    console.log(`Prerendered SEO route: ${cfg.routePath} -> ${path.relative(DIST_DIR, cfg.outFile)}`);
  }
}

main();
