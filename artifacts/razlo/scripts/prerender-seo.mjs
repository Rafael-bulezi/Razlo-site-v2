import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const BASE_ORIGIN = 'https://www.razlo.digital';
const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist', 'public');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');
const PROJECTS_TS_PATH = path.resolve(import.meta.dirname, '..', 'src', 'data', 'projects.ts');
const LANG_TS_PATH = path.resolve(import.meta.dirname, '..', 'src', 'i18n', 'LanguageContext.tsx');

const PHONE_DISPLAY = '+244 974 446 093';
const FEATURED_HOME_IDS = ['29', '27', '05', '19', '23', '18', '24', '17'];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const EXCHANGE_RATE = 950;

function formatUsd(amount) {
  return `$${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(amount)}`;
}

function formatKz(amount) {
  const grouped = new Intl.NumberFormat('pt-AO', { maximumFractionDigits: 0 })
    .format(Math.round(amount * EXCHANGE_RATE))
    .replace(/(\d)\s+(?=\d)/g, '$1.');
  return `${grouped} Kz`;
}

const PRICING_SECTIONS = [
  {
    en: 'Web Development (Criação de Sites)',
    pt: 'Criação de Sites e Desenvolvimento Web',
    plans: [
      {
        name: 'Starter',
        usd: 50,
        enNote: 'Hawkers, vendors, individual professionals',
        ptNote: 'Vendedores locais, profissionais liberais',
        enFeatures: ['1-page landing site', 'Mobile responsive', 'WhatsApp + contact button', 'Google Maps embed', '1 revision round'],
        ptFeatures: ['Landing page de 1 página', 'Responsivo para telemóvel', 'Botão WhatsApp + contacto', 'Mapa Google integrado', '1 ronda de revisões'],
      },
      {
        name: 'Essential',
        usd: 300,
        enNote: 'Small businesses, clinics, cafés',
        ptNote: 'Pequenos negócios, clínicas, cafés',
        enFeatures: ['Up to 5 pages', 'CMS (self-editable)', 'Basic SEO setup', 'Contact form', '2 revision rounds'],
        ptFeatures: ['Até 5 páginas', 'CMS (editável por si)', 'Configuração SEO básica', 'Formulário de contacto', '2 rondas de revisões'],
      },
      {
        name: 'Professional',
        usd: 520,
        enNote: 'Growing SMEs, restaurants, NGOs',
        ptNote: 'PMEs em crescimento, restaurantes, ONGs',
        enFeatures: ['Up to 15 pages', 'Motion / animations', 'Booking or catalog system', 'Full SEO + Analytics', '4 revision rounds'],
        ptFeatures: ['Até 15 páginas', 'Motion e animações', 'Sistema de reservas ou catálogo', 'SEO completo + Analytics', '4 rondas de revisões'],
      },
      {
        name: 'Enterprise',
        usd: 750,
        enNote: 'Corporates, banks, large brands',
        ptNote: 'Empresas, bancos, grandes marcas',
        enFeatures: ['Unlimited pages', 'E-commerce or dashboard', 'API integrations', 'Multilingual (PT/EN)', '3-month support'],
        ptFeatures: ['Páginas ilimitadas', 'E-commerce ou painel', 'Integrações de API', 'Multilíngue (PT/EN)', '3 meses de suporte'],
      },
    ],
  },
  {
    en: 'AI Media & AI SEO',
    pt: 'Média com IA e AI SEO',
    plans: [
      {
        name: 'Spark',
        usd: 50,
        enNote: 'Instagram / TikTok starters',
        ptNote: 'Iniciantes no Instagram / TikTok',
        enFeatures: ['5 AI short-form videos', 'AI voiceover (PT or EN)', 'Branded captions', '1 revision per video'],
        ptFeatures: ['5 vídeos curtos com IA', 'Locução IA (PT ou EN)', 'Legendas com a marca', '1 revisão por vídeo'],
      },
      {
        name: 'Social',
        usd: 350,
        enNote: 'Active brand social channels',
        ptNote: 'Canais sociais ativos de marcas',
        enFeatures: ['12 AI videos (mixed formats)', 'AI-generated imagery pack', 'Trend-aligned formats', '2 revision rounds'],
        ptFeatures: ['12 vídeos IA (formatos mistos)', 'Pacote de imagens geradas por IA', 'Formatos alinhados às tendências', '2 rondas de revisões'],
      },
      {
        name: 'Campaign',
        usd: 520,
        enNote: 'Product launches, activations',
        ptNote: 'Lançamentos de produto, ativações',
        enFeatures: ['30 mixed content pieces', '1 hero AI film (60–90s)', 'Content calendar + strategy', 'Platform formatting included', '3 revision rounds'],
        ptFeatures: ['30 peças de conteúdo variadas', '1 filme principal IA (60–90s)', 'Calendário + estratégia de conteúdo', 'Adaptação por plataforma incluída', '3 rondas de revisões'],
      },
      {
        name: 'Production',
        usd: 700,
        enNote: 'Agencies, major brands',
        ptNote: 'Agências, grandes marcas',
        enFeatures: ['60+ pieces (full month)', '3 hero films up to 3 min', 'AI brand universe build', 'Full distribution strategy', 'Unlimited revisions'],
        ptFeatures: ['60+ peças (mês completo)', '3 filmes principais até 3 min', 'Universo visual da marca com IA', 'Estratégia completa de distribuição', 'Revisões ilimitadas'],
      },
    ],
  },
  {
    en: 'Video Production',
    pt: 'Produção de Vídeo',
    plans: [
      {
        name: 'Cut',
        usd: 50,
        enNote: 'Raw footage that needs polish',
        ptNote: 'Material bruto que precisa de acabamento',
        enFeatures: ['Up to 3 min final cut', 'Color grading', 'Basic audio cleanup', '1 export format'],
        ptFeatures: ['Corte final até 3 min', 'Correção de cor', 'Limpeza básica de áudio', '1 formato de exportação'],
      },
      {
        name: 'Edit',
        usd: 250,
        enNote: 'Brand videos, event recaps',
        ptNote: 'Vídeos de marca, resumos de eventos',
        enFeatures: ['Up to 8 min final runtime', 'Pro color grading', 'Sound design', 'VFX cleanup (10 shots)', '2 export formats'],
        ptFeatures: ['Duração final até 8 min', 'Color grading profissional', 'Sound design', 'Limpeza VFX (10 planos)', '2 formatos de exportação'],
      },
      {
        name: 'Shoot',
        usd: 550,
        enNote: 'Brand films, product films',
        ptNote: 'Filmes de marca e produto',
        enFeatures: ['1-day shoot in Luanda', 'Location scouting', 'Full post-production', 'BTS content pack', 'Delivery in 10 days'],
        ptFeatures: ['1 dia de rodagem em Luanda', 'Pesquisa de localizações', 'Pós-produção completa', 'Pacote de bastidores (BTS)', 'Entrega em 10 dias'],
      },
      {
        name: 'Feature',
        usd: 875,
        enNote: 'Documentaries, corporate films',
        ptNote: 'Documentários, filmes institucionais',
        enFeatures: ['Multi-day production', 'Drone coverage', 'AI-enhanced VFX', 'Original / licensed score', 'Full rights transfer'],
        ptFeatures: ['Produção em vários dias', 'Cobertura aérea com drone', 'VFX melhorado por IA', 'Banda sonora original / licenciada', 'Transferência total de direitos'],
      },
    ],
  },
  {
    en: 'Brand Identity & Graphic Design',
    pt: 'Identidade Visual e Design Gráfico',
    plans: [
      {
        name: 'Mark',
        usd: 50,
        enNote: 'Startups needing something fast',
        ptNote: 'Startups que precisam de rapidez',
        enFeatures: ['1 logo concept', '2 color variants', 'PNG + SVG files', '1 revision round'],
        ptFeatures: ['1 conceito de logótipo', '2 variantes de cor', 'Ficheiros PNG + SVG', '1 ronda de revisões'],
      },
      {
        name: 'Identity',
        usd: 100,
        enNote: 'New businesses, personal brands',
        ptNote: 'Novos negócios, marcas pessoais',
        enFeatures: ['Logo suite (3 variants)', 'Typography system', 'Color palette', 'Business card design', 'All source files'],
        ptFeatures: ['Suite de logótipo (3 variantes)', 'Sistema tipográfico', 'Paleta de cores', 'Cartão de visita', 'Todos os ficheiros fonte'],
      },
      {
        name: 'System',
        usd: 140,
        enNote: 'Scaling businesses, retail',
        ptNote: 'Negócios em escala, retalho',
        enFeatures: ['Full brand guidelines PDF', 'Logo suite (5 variants)', 'Stationery set', 'Social template kit (12)', 'Brand voice guide', '3 revision rounds'],
        ptFeatures: ['Manual completo da marca em PDF', 'Suite de logótipo (5 variantes)', 'Conjunto de papelaria', 'Kit de templates sociais (12)', 'Guia de tom de voz', '3 rondas de revisões'],
      },
      {
        name: 'Rebrand',
        usd: 175,
        enNote: 'Established brands needing a refresh',
        ptNote: 'Marcas estabelecidas em renovação',
        enFeatures: ['Brand audit + competitor analysis', 'Full identity overhaul', 'Digital + print asset library', 'Signage / environmental design', '3-month consistency support'],
        ptFeatures: ['Auditoria da marca + análise de concorrência', 'Renovação completa da identidade', 'Biblioteca digital + impressão', 'Sinalética / design ambiental', '3 meses de acompanhamento'],
      },
    ],
  },
];

function pricingTablesHtml(lang) {
  const labels =
    lang === 'pt'
      ? { plan: 'Plano', usd: 'USD', aoa: 'AOA (ref.)', best: 'Ideal para', includes: 'Inclui' }
      : { plan: 'Plan', usd: 'USD', aoa: 'AOA (ref.)', best: 'Best for', includes: 'Includes' };

  return PRICING_SECTIONS.map((section) => {
    const rows = section.plans
      .map((plan) => {
        const note = lang === 'pt' ? plan.ptNote : plan.enNote;
        const features = lang === 'pt' ? plan.ptFeatures : plan.enFeatures;
        return `<tr>
          <td><strong>${escapeHtml(plan.name)}</strong></td>
          <td>${formatUsd(plan.usd)}</td>
          <td>${formatKz(plan.usd)}</td>
          <td>${escapeHtml(note)}</td>
          <td><ul>${features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul></td>
        </tr>`;
      })
      .join('\n');

    return `<section>
      <h2>${escapeHtml(lang === 'pt' ? section.pt : section.en)}</h2>
      <table>
        <thead><tr><th>${labels.plan}</th><th>${labels.usd}</th><th>${labels.aoa}</th><th>${labels.best}</th><th>${labels.includes}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </section>`;
  }).join('\n');
}

const CASE_STUDIES = [
  {
    id: '01',
    title: 'Veloria',
    en: {
      challenge:
        'A seafront seafood destination in Luanda needed a digital presence that carried the same atmosphere as the room: Atlantic produce, warm light, and a view over the bay.',
      approach:
        'We built a cinematic bilingual web experience around full-bleed food photography, a clear menu hierarchy, WhatsApp reservations, and a mobile-first layout that stays fast on Angolan networks.',
      outcome:
        'Veloria now has a focused discovery path for guests searching for seafood restaurants in Luanda, with reservations and location details one tap from the homepage.',
    },
    pt: {
      challenge:
        'Um destino gastronómico de frutos do mar na marginal de Luanda precisava de uma presença digital com a mesma atmosfera do espaço: produto atlântico, luz quente e vista sobre a baía.',
      approach:
        'Criámos uma experiência web bilingue e cinematográfica com fotografia gastronómica em ecrã inteiro, hierarquia de menu clara, reservas por WhatsApp e um layout mobile-first rápido nas redes angolanas.',
      outcome:
        'A Veloria passou a ter um percurso de descoberta focado em quem procura restaurantes de marisco em Luanda, com reservas e localização a um toque da página inicial.',
    },
  },
  {
    id: '18',
    title: 'Pamosi Viva Surdo v2',
    en: {
      challenge:
        'Angolan Sign Language (LGA) learning material is scarce and often static. The platform needed to make handshape, movement, and context understandable without a teacher in the room.',
      approach:
        'We designed an interactive WebGL learning environment with 3D hand demonstrations, step-by-step lessons, and a bilingual interface that works on low-end phones as well as desktop.',
      outcome:
        'The result is a memorable, self-paced LGA learning tool that gives schools and families a practical way to practise signs together.',
    },
    pt: {
      challenge:
        'O material de aprendizagem da Língua Gestual Angolana (LGA) é escasso e muitas vezes estático. A plataforma tinha de tornar a configuração das mãos, o movimento e o contexto compreensíveis sem um professor presente.',
      approach:
        'Desenhámos um ambiente de aprendizagem interativo em WebGL com demonstrações 3D das mãos, lições passo a passo e uma interface bilingue que funciona tanto em telemóveis modestos como em desktop.',
      outcome:
        'O resultado é uma ferramenta de aprendizagem de LGA memorável e ao ritmo de cada pessoa, que dá a escolas e famílias uma forma prática de praticar gestos em conjunto.',
    },
  },
  {
    id: '25',
    title: 'Iman Gadzhi: Scaling Systems',
    en: {
      challenge:
        'A long-form business interview had to hold attention in a short-form feed without losing the credibility of the original conversation.',
      approach:
        'We edited around a clear narrative spine, used kinetic typography to anchor key claims, and shaped sound design and pacing for vertical viewing.',
      outcome:
        'The edit became a flagship motion piece in the studio portfolio and a repeatable template for high-retention creator content.',
    },
    pt: {
      challenge:
        'Uma entrevista de negócios de formato longo tinha de prender a atenção num feed de short-form sem perder a credibilidade da conversa original.',
      approach:
        'Editámos em torno de uma espinha narrativa clara, usámos tipografia cinética para ancorar as ideias principais e ajustámos sound design e ritmo para visualização vertical.',
      outcome:
        'A edição tornou-se uma peça de movimento de referência no portfólio do estúdio e um modelo repetível para conteúdo de criadores com alta retenção.',
    },
  },
  {
    id: '23',
    title: 'Ingenium 2.0',
    en: {
      challenge:
        'Mechatronics is dense, technical, and hard to teach with text alone. The client needed a bilingual learning product that students could use without a specialist beside them.',
      approach:
        'We structured the curriculum into visual modules, built a Portuguese/English interface, and paired each concept with diagrams, short explanations, and progress cues.',
      outcome:
        'Ingenium 2.0 gives students a clearer path through technical material and gives the teaching team a reusable digital backbone for new modules.',
    },
    pt: {
      challenge:
        'A mecatrónica é densa, técnica e difícil de ensinar apenas com texto. O cliente precisava de um produto de aprendizagem bilingue que os estudantes pudessem usar sem um especialista ao lado.',
      approach:
        'Estruturámos o currículo em módulos visuais, construímos uma interface português/inglês e associámos cada conceito a diagramas, explicações curtas e indicadores de progresso.',
      outcome:
        'O Ingenium 2.0 dá aos estudantes um percurso mais claro pelo material técnico e à equipa docente uma base digital reutilizável para novos módulos.',
    },
  },
];

function caseStudiesHtml(lang) {
  const labels =
    lang === 'pt'
      ? { challenge: 'Desafio', approach: 'Abordagem', outcome: 'Resultado' }
      : { challenge: 'Challenge', approach: 'Approach', outcome: 'Outcome' };

  return CASE_STUDIES.map((study) => {
    const copy = lang === 'pt' ? study.pt : study.en;
    return `<article>
      <h3>${escapeHtml(study.title)}</h3>
      <p><strong>${labels.challenge}:</strong> ${escapeHtml(copy.challenge)}</p>
      <p><strong>${labels.approach}:</strong> ${escapeHtml(copy.approach)}</p>
      <p><strong>${labels.outcome}:</strong> ${escapeHtml(copy.outcome)}</p>
    </article>`;
  }).join('\n');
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
    /<link\s+rel="alternate"\s+hreflang="(?:pt-AO|pt)"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="pt-AO" href="${ptUrl}" />`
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
      <a href="/pt/videos">Vídeos</a> ·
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
      <a href="/videos">Videos</a> ·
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

  const nonVideoProjects = projects.filter((p) => p.category !== 'Videos');
  const videoProjects = projects.filter((p) => p.category === 'Videos');

  const worksListEnHtml = nonVideoProjects
    .map(
      (p) =>
        `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.category)} (${escapeHtml(p.year)}) — ${escapeHtml(p.description)}</p></article>`
    )
    .join('\n      ');

  const worksListPtHtml = nonVideoProjects
    .map(localizePt)
    .map(
      (p) =>
        `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.category)} (${escapeHtml(p.year)}) — ${escapeHtml(p.description)}</p></article>`
    )
    .join('\n      ');

  const videosListEnHtml = videoProjects
    .map(
      (p) =>
        `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.videoSubcategory || p.category)} (${escapeHtml(p.year)}) — ${escapeHtml(p.description)}</p></article>`
    )
    .join('\n      ');

  const videosListPtHtml = videoProjects
    .map(localizePt)
    .map(
      (p) =>
        `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.videoSubcategory || p.category)} (${escapeHtml(p.year)}) — ${escapeHtml(p.description)}</p></article>`
    )
    .join('\n      ');

  const routeConfigs = [
    {
      lang: 'en',
      routePath: '/',
      enPath: '/',
      ptPath: '/pt',
      outFile: path.join(DIST_DIR, 'index.html'),
      title: 'Web Development & SEO Agency in Luanda, Angola | Razlo Digital Studio',
      description:
        'Razlo Digital Studio is a web development and SEO agency in Luanda, Angola. We build fast bilingual websites, brand identities and cinematic video for growing companies.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${BASE_ORIGIN}/#webpage`,
        url: `${BASE_ORIGIN}/`,
        name: 'Web Development & SEO Agency in Luanda, Angola | Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        about: { '@id': `${BASE_ORIGIN}/#organization` },
        inLanguage: 'en',
      },
      bodyHtml: shellWrap(
        'en',
        `
        <p>Web development in Luanda, Angola</p>
        <h1>Websites &amp; SEO in Angola that move people.</h1>
        <p>Razlo Digital Studio is a digital agency in Luanda for web development, SEO, brands, WebGL applications and films — built in English and Portuguese.</p>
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
      title: 'Criação de Sites em Luanda | Agência Digital & SEO Angola | Razlo',
      description:
        'A Razlo Digital Studio é uma agência digital em Luanda especializada em criação de sites, desenvolvimento web e SEO em Angola. Sites rápidos, marcas fortes e vídeo cinematográfico.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${BASE_ORIGIN}/pt#webpage`,
        url: `${BASE_ORIGIN}/pt`,
        name: 'Criação de Sites em Luanda | Agência Digital & SEO Angola | Razlo',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        about: { '@id': `${BASE_ORIGIN}/#organization` },
        inLanguage: 'pt-AO',
      },
      bodyHtml: shellWrap(
        'pt',
        `
        <p>Agência digital em Luanda, Angola</p>
        <h1>Criação de sites em Luanda que movem pessoas.</h1>
        <p>Desenvolvimento web e SEO em Angola, marcas, aplicações WebGL interativas e filmes — criados pela Razlo Digital Studio em português e inglês.</p>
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
      title: 'Our Work — Websites, Web Apps & Brand Design | Razlo.digital Luanda',
      description:
        "Browse Razlo.digital's portfolio of websites, interactive web apps, and brand design crafted for clients in Angola and worldwide.",
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${BASE_ORIGIN}/works`,
        name: 'Our Work — Websites, Web Apps & Brand Design',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'en',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: nonVideoProjects.length,
          itemListElement: nonVideoProjects.map((p, i) => ({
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
        <p>Websites, interactive WebGL web apps, and brand design crafted by Razlo Digital Studio in Luanda, Angola. Looking for films and edits? Visit <a href="/videos">Videos &amp; Reels</a>.</p>
        <section>
          <h2>Case studies</h2>
          ${caseStudiesHtml('en')}
        </section>
        <section>
          <h2>All web &amp; design projects</h2>
          ${worksListEnHtml}
        </section>
      `
      ),
    },
    {
      lang: 'pt',
      routePath: '/pt/works',
      enPath: '/works',
      ptPath: '/pt/works',
      outFile: path.join(DIST_DIR, 'pt', 'works', 'index.html'),
      title: 'Nosso Trabalho — Websites, Web Apps e Design | Razlo.digital Luanda',
      description:
        'Explore o portfólio da Razlo.digital com websites, aplicações web interativas e design de marca criados em Angola e para o mundo.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${BASE_ORIGIN}/pt/works`,
        name: 'Nosso Trabalho — Websites, Web Apps e Design',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'pt-AO',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: nonVideoProjects.length,
          itemListElement: nonVideoProjects.map(localizePt).map((p, i) => ({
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
        <p>Portfólio da nossa agência digital em Luanda: criação de sites, aplicações interativas WebGL e design de marca em Angola. Procura filmes e reels? Visite <a href="/pt/videos">Vídeos e Reels</a>.</p>
        <section>
          <h2>Estudos de caso</h2>
          ${caseStudiesHtml('pt')}
        </section>
        <section>
          <h2>Todos os projetos web e design</h2>
          ${worksListPtHtml}
        </section>
      `
      ),
    },
    {
      lang: 'en',
      routePath: '/videos',
      enPath: '/videos',
      ptPath: '/pt/videos',
      outFile: path.join(DIST_DIR, 'videos', 'index.html'),
      title: 'Videos & Reels — Motion Graphics, Edits & Films | Razlo.digital',
      description:
        'Watch Razlo Digital Studio vertical edits, motion graphics, commercial reels, and AI cinema produced in Luanda, Angola.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${BASE_ORIGIN}/videos`,
        name: 'Videos & Reels — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'en',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: videoProjects.length,
          itemListElement: videoProjects.map((p, i) => ({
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
            { '@type': 'ListItem', position: 2, name: 'Videos', item: `${BASE_ORIGIN}/videos` },
          ],
        },
      },
      bodyHtml: shellWrap(
        'en',
        `
        <h1>Here are all my edits — start by viewing my best three.</h1>
        <p>Vertical edits, commercial reels, and AI cinema — cut for rhythm, sound, and retention by Razlo Digital Studio in Luanda, Angola. Explore websites and apps on <a href="/works">Works</a>.</p>
        <section>
          <h2>All videos &amp; films</h2>
          ${videosListEnHtml}
        </section>
      `
      ),
    },
    {
      lang: 'pt',
      routePath: '/pt/videos',
      enPath: '/videos',
      ptPath: '/pt/videos',
      outFile: path.join(DIST_DIR, 'pt', 'videos', 'index.html'),
      title: 'Vídeos e Reels — Motion Graphics, Edições e Filmes | Razlo.digital',
      description:
        'Veja edições verticais, motion graphics, reels comerciais e cinema com IA produzidos pela Razlo Digital Studio em Luanda, Angola.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${BASE_ORIGIN}/pt/videos`,
        name: 'Vídeos e Reels — Razlo Digital Studio',
        isPartOf: { '@id': `${BASE_ORIGIN}/#website` },
        inLanguage: 'pt-AO',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: videoProjects.length,
          itemListElement: videoProjects.map(localizePt).map((p, i) => ({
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
            { '@type': 'ListItem', position: 2, name: 'Vídeos', item: `${BASE_ORIGIN}/pt/videos` },
          ],
        },
      },
      bodyHtml: shellWrap(
        'pt',
        `
        <h1>Aqui estão todas as minhas edições — começa pelas minhas três melhores.</h1>
        <p>Edições verticais, reels comerciais e cinema com IA — ritmo, som e retenção pela Razlo Digital Studio em Luanda, Angola. Explore websites e apps em <a href="/pt/works">Trabalhos</a>.</p>
        <section>
          <h2>Todos os vídeos e filmes</h2>
          ${videosListPtHtml}
        </section>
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
        <p>Clear starting prices for web development, AI media and AI SEO, video production, and brand identity. Choose a plan, then shape the scope around your goals — no hidden fees.</p>
        <p>Reference exchange rate: 1 USD = 950 Kz. AOA invoices use the National Bank of Angola rate on the invoice date.</p>
        ${pricingTablesHtml('en')}
        <section>
          <h2>What every engagement includes</h2>
          <ul>
            <li>A written scope, timeline, and fixed price before work begins.</li>
            <li>Mobile-first delivery and performance checks on real devices.</li>
            <li>Bilingual English/Portuguese copy support where relevant.</li>
            <li>Launch handover with files, access, and a short training session.</li>
          </ul>
        </section>
        <section>
          <h2>How to choose a plan</h2>
          <ol>
            <li>Start with the outcome: a landing page, a booked service, a product launch, or a full brand system.</li>
            <li>Pick the closest plan, then tell us what is missing.</li>
            <li>We confirm scope and price in writing before the first invoice.</li>
          </ol>
        </section>
        <section>
          <h2>Pricing questions</h2>
          <h3>Are prices in USD or AOA?</h3>
          <p>Plans are quoted in USD and shown in AOA at a reference rate. The final AOA amount follows the National Bank of Angola rate on the invoice date.</p>
          <h3>Do you work with clients outside Luanda?</h3>
          <p>Yes. The studio is based in Luanda and works with clients across Angola and internationally in English and Portuguese.</p>
          <h3>Can I start small and upgrade later?</h3>
          <p>Yes. Many clients start with a Starter or Essential build and add pages, SEO, media, or a booking system as the business grows.</p>
        </section>
        <p><a href="/contact">Start a project</a> or <a href="/works">see the work</a>.</p>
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
        inLanguage: 'pt-AO',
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
        <p>Preços de partida claros para criação de sites, média com IA e AI SEO, produção de vídeo e identidade visual. Escolha um plano e ajustamos o âmbito aos seus objetivos — sem custos ocultos.</p>
        <p>Câmbio de referência: 1 USD = 950 Kz. As faturas em AOA usam o câmbio do Banco Nacional de Angola na data da fatura.</p>
        ${pricingTablesHtml('pt')}
        <section>
          <h2>O que todos os projetos incluem</h2>
          <ul>
            <li>Âmbito, prazos e preço fixo por escrito antes do início.</li>
            <li>Entrega mobile-first e testes de desempenho em dispositivos reais.</li>
            <li>Apoio de copy bilingue português/inglês quando relevante.</li>
            <li>Entrega final com ficheiros, acessos e uma breve formação.</li>
          </ul>
        </section>
        <section>
          <h2>Como escolher um plano</h2>
          <ol>
            <li>Comece pelo resultado: uma landing page, reservas, um lançamento de produto ou um sistema de marca completo.</li>
            <li>Escolha o plano mais próximo e diga-nos o que falta.</li>
            <li>Confirmamos âmbito e preço por escrito antes da primeira fatura.</li>
          </ol>
        </section>
        <section>
          <h2>Perguntas sobre preços</h2>
          <h3>Os preços são em USD ou AOA?</h3>
          <p>Os planos são cotados em USD e apresentados em AOA a um câmbio de referência. O valor final em AOA segue o câmbio do Banco Nacional de Angola na data da fatura.</p>
          <h3>Trabalham com clientes fora de Luanda?</h3>
          <p>Sim. O estúdio está em Luanda e trabalha com clientes em Angola e no estrangeiro, em português e inglês.</p>
          <h3>Posso começar pequeno e evoluir depois?</h3>
          <p>Sim. Muitos clientes começam com um site Starter ou Essential e acrescentam páginas, SEO, média ou reservas à medida que o negócio cresce.</p>
        </section>
        <p><a href="/pt/contact">Iniciar um projeto</a> ou <a href="/pt/works">ver os trabalhos</a>.</p>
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
        <section>
          <h2>Who we are</h2>
          <p>Razlo Digital Studio is an independent creative technology studio founded in 2024 by Creative Director Rafael Bulezi. We work in English and Portuguese with founders, cultural projects, and growing brands that need a clear, confident presence online.</p>
        </section>
        <section>
          <h2>Four disciplines, one studio</h2>
          <h3>Web systems</h3>
          <p>Bespoke websites and WebGL applications built for speed, clarity, and real business outcomes — from landing pages to interactive 3D learning tools.</p>
          <h3>Brand identity</h3>
          <p>Logo systems, typography, colour, and guidelines that give a business a consistent visual language across digital and print.</p>
          <h3>Cinema &amp; motion</h3>
          <p>Commercial edits, brand films, and motion graphics with a strong narrative spine, considered sound design, and platform-native pacing.</p>
          <h3>AI direction</h3>
          <p>AI media, AI SEO, and generative production used with intent — to extend a brand's output without diluting its point of view.</p>
        </section>
        <section>
          <h2>How we work</h2>
          <ol>
            <li>Discovery — understand the business, audience, and competitive context.</li>
            <li>Direction — agree the visual and technical approach before production.</li>
            <li>Build — work in weekly increments with visible progress.</li>
            <li>Review — test on real devices, refine copy, and tune performance.</li>
            <li>Launch — deploy, verify SEO, and hand over files and access.</li>
          </ol>
        </section>
        <section>
          <h2>Studio philosophy</h2>
          <p>Clarity before ornament. Built for everyday hands. Tools follow direction. Craft with purpose. We care about the details that make a site feel inevitable rather than decorated.</p>
        </section>
        <section>
          <h2>Based in Luanda, working worldwide</h2>
          <p>The studio is based in Luanda, Angola, and collaborates with clients across Africa and internationally. Projects run in English and Portuguese.</p>
        </section>
        <p><a href="/contact">Start a project</a> or <a href="/works">see the work</a>.</p>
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
        inLanguage: 'pt-AO',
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
        <section>
          <h2>Quem somos</h2>
          <p>A Razlo Digital Studio é um estúdio independente de tecnologia criativa fundado em 2024 pelo diretor criativo Rafael Bulezi. Trabalhamos em português e inglês com fundadores, projetos culturais e marcas em crescimento que precisam de uma presença online clara e confiante.</p>
        </section>
        <section>
          <h2>Quatro disciplinas, um estúdio</h2>
          <h3>Sistemas web</h3>
          <p>Websites à medida e aplicações WebGL construídas para velocidade, clareza e resultados reais — de landing pages a ferramentas de aprendizagem 3D interativas.</p>
          <h3>Identidade visual</h3>
          <p>Sistemas de logótipo, tipografia, cor e manuais que dão ao negócio uma linguagem visual consistente no digital e na impressão.</p>
          <h3>Cinema e movimento</h3>
          <p>Edições comerciais, filmes de marca e motion graphics com narrativa forte, sound design cuidado e ritmo adaptado a cada plataforma.</p>
          <h3>Direção de IA</h3>
          <p>Média com IA, AI SEO e produção generativa usados com intenção — para ampliar a produção da marca sem diluir o seu ponto de vista.</p>
        </section>
        <section>
          <h2>Como trabalhamos</h2>
          <ol>
            <li>Descoberta — compreender o negócio, o público e o contexto competitivo.</li>
            <li>Direção — definir a abordagem visual e técnica antes da produção.</li>
            <li>Construção — trabalhar em ciclos semanais com progresso visível.</li>
            <li>Revisão — testar em dispositivos reais, afinar copy e desempenho.</li>
            <li>Lançamento — publicar, verificar SEO e entregar ficheiros e acessos.</li>
          </ol>
        </section>
        <section>
          <h2>Filosofia do estúdio</h2>
          <p>Clareza antes do ornamento. Feito para mãos reais. Ferramentas seguem a direção. Rigor com propósito. Cuidamos dos detalhes que fazem um site parecer inevitável em vez de decorado.</p>
        </section>
        <section>
          <h2>Com base em Luanda, a trabalhar em todo o mundo</h2>
          <p>O estúdio está em Luanda, Angola, e colabora com clientes em toda a África e internacionalmente. Os projetos decorrem em português e inglês.</p>
        </section>
        <p><a href="/pt/contact">Iniciar um projeto</a> ou <a href="/pt/works">ver os trabalhos</a>.</p>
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
        <p>Tell us what you are building. We reply to every serious inquiry within one business day, in English or Portuguese.</p>
        <section>
          <h2>What we can help with</h2>
          <ul>
            <li>Website design and development, including WebGL and interactive 3D.</li>
            <li>AI SEO, technical SEO, and multilingual site structure.</li>
            <li>Brand identity, logo systems, and design guidelines.</li>
            <li>Video production, commercial edits, and motion graphics.</li>
            <li>AI media, short-form content, and campaign production.</li>
          </ul>
        </section>
        <section>
          <h2>How an inquiry works</h2>
          <ol>
            <li>Send the brief through the form, email, or WhatsApp.</li>
            <li>We reply within one business day with questions or a call invitation.</li>
            <li>We agree the outcome, scope, timeline, and budget range.</li>
            <li>You receive a written proposal with a fixed price before work begins.</li>
          </ol>
        </section>
        <section>
          <h2>Contact details</h2>
          <p>Email: <a href="mailto:contact@razlo.digital">contact@razlo.digital</a><br />
          WhatsApp: <a href="https://wa.me/244974446093">${PHONE_DISPLAY}</a><br />
          Studio: Luanda, Angola<br />
          Hours: Monday–Saturday, 9AM–6PM (WAT)</p>
          <p>Languages: English and Portuguese.</p>
        </section>
        <section>
          <h2>Before you write</h2>
          <p>It helps to include your goal, your timeline, a budget range, and any links or references you like. If you are not sure yet, send what you have — we will help shape the rest.</p>
        </section>
        <p><a href="/pricing">See starting prices</a> or <a href="/works">browse the portfolio</a>.</p>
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
        inLanguage: 'pt-AO',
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
        <p>Conte-nos o que está a construir. Respondemos a todos os pedidos sérios em um dia útil, em português ou inglês.</p>
        <section>
          <h2>Em que podemos ajudar</h2>
          <ul>
            <li>Design e desenvolvimento de websites, incluindo WebGL e 3D interativo.</li>
            <li>AI SEO, SEO técnico e estrutura de sites multilingue.</li>
            <li>Identidade visual, sistemas de logótipo e manuais de marca.</li>
            <li>Produção de vídeo, edições comerciais e motion graphics.</li>
            <li>Média com IA, conteúdo short-form e produção de campanhas.</li>
          </ul>
        </section>
        <section>
          <h2>Como funciona um pedido</h2>
          <ol>
            <li>Envie o briefing pelo formulário, e-mail ou WhatsApp.</li>
            <li>Respondemos em um dia útil com perguntas ou convite para uma chamada.</li>
            <li>Acordamos o resultado, âmbito, prazos e intervalo de orçamento.</li>
            <li>Recebe uma proposta escrita com preço fixo antes do início.</li>
          </ol>
        </section>
        <section>
          <h2>Contactos</h2>
          <p>E-mail: <a href="mailto:contact@razlo.digital">contact@razlo.digital</a><br />
          WhatsApp: <a href="https://wa.me/244974446093">${PHONE_DISPLAY}</a><br />
          Estúdio: Luanda, Angola<br />
          Horário: segunda–sábado, 9h–18h (WAT)</p>
          <p>Idiomas: português e inglês.</p>
        </section>
        <section>
          <h2>Antes de escrever</h2>
          <p>Ajuda incluir o objetivo, o prazo, um intervalo de orçamento e ligações ou referências de que gosta. Se ainda não tem tudo definido, envie o que tiver — ajudamos a completar o resto.</p>
        </section>
        <p><a href="/pt/pricing">Ver preços de partida</a> ou <a href="/pt/works">explorar o portfólio</a>.</p>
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
        inLanguage: 'pt-AO',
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
        inLanguage: 'pt-AO',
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
    const htmlLang = isPt ? 'pt-AO' : 'en';
    pageHtml = pageHtml.replace(/<html\s+lang="[^"]*"/i, `<html lang="${htmlLang}"`);
    pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(cfg.title)}</title>`);
    pageHtml = replaceMetaTag(pageHtml, 'name', 'description', cfg.description);
    pageHtml = replaceMetaTag(pageHtml, 'property', 'og:locale', isPt ? 'pt_AO' : 'en_US');
    pageHtml = replaceMetaTag(pageHtml, 'property', 'og:locale:alternate', isPt ? 'en_US' : 'pt_AO');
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
