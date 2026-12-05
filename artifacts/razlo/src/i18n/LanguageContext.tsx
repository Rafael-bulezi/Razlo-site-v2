import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Category, Project } from '../types/project';

export type Language = 'en' | 'pt';

interface ProjectTranslation {
  title?: string;
  description: string;
  techStack?: string[];
}

const PROJECT_PT: Record<string, ProjectTranslation> = {
  '01': {
    description:
      'A Veloria é um destino gastronómico de frutos do mar na marginal de Luanda, unindo sabores do Atlântico a uma vista panorâmica sobre o oceano. Uma experiência digital que celebra a herança marítima angolana com elegância e luz natural.',
  },
  '02': {
    title: 'Refletindo a Glória de DEUS',
    description:
      'Uma exploração cinematográfica evocativa e solene sobre reverência divina, admiração e luz transcendente.',
  },
  '03': {
    title: 'Trailer Dr. Jimmy',
    description:
      'Um trailer documental intenso sobre visão, legado e liderança, construído através de narrativa de alto contraste.',
  },
  '04': {
    title: 'O Meu Negócio Anterior',
    description:
      'Uma retrospetiva documental franca sobre lições reais de empreendedorismo, mudanças de rumo e marcos alcançados.',
  },
  '05': {
    title: 'Vontade de Campeões',
    description:
      'Edição comercial motivacional de alta retenção com ritmo preciso, desenho sonoro em 27 pontos e mistura de áudio masterizada.',
    techStack: ['Produção Comercial', 'Desenho Sonoro', 'After Effects'],
  },
  '06': {
    title: 'O Amor é Altruísta',
    description:
      'Uma peça visual íntima e cinematográfica sobre devoção incondicional e a força serena do amor.',
  },
  '13': {
    title: 'Lei e Ordem',
    description: 'Um estudo cinematográfico intenso sobre estrutura, justiça e autoridade.',
  },
  '14': {
    title: 'Reis e Impérios',
    description: 'Uma narrativa visual épica sobre poder, legado e grandeza histórica.',
  },
  '08': {
    title: 'Cristo é Amor',
    description:
      'Um hino visual envolvente que une espiritualidade e estética cinematográfica contemporânea.',
  },
  '09': {
    description:
      'Uma montra digital e ecossistema de encomendas para uma boutique de pastelaria artesanal, focado no apelo visual e fluidez de compra.',
  },
  '10': {
    description: 'Sistema de identidade visual para um museu de arte contemporânea em Tóquio.',
  },
  '11': {
    description:
      'Marca digital e comércio de bebidas que combina estética néon elétrica com a cultura contemporânea do café.',
  },
  '12': {
    description:
      'Ecossistema completo de comércio eletrónico focado em visualização de produto de alta fidelidade e experiência fluida.',
  },
  '15': {
    title: 'Alex Hormozi: Edição Curta',
    description:
      'Produção de vídeos curtos de alta retenção que transforma gravações de fundadores em peças editoriais dinâmicas.',
  },
  '16': {
    description:
      'Filme de arquitetura que apresenta as residências, suítes e piscinas do Condomínio Talatona Riviera, em Luanda.',
  },
  '17': {
    title: 'AM4LESS Limpeza Comercial',
    description:
      'Website institucional e portal de formação para a AM4LESS LLC na Pensilvânia, ligando pedidos de orçamento a um plano de carreira técnico claro.',
  },
  '18': {
    description:
      'Plataforma 3D interativa de Língua Gestual Angolana (LGA) e Sinais Internacionais de segunda geração, com intérprete WebGL em tempo real e conversão de voz para gestos.',
    techStack: ['Three.js', 'WebGL', 'Língua Gestual Angolana (LGA)'],
  },
  '19': {
    title: 'Showreel Razlo Motion',
    description:
      'Filme de motion graphics e tipografia cinética do Estúdio Digital Razlo — construído entre curvas de luz, ritmo editorial e visão global a partir de Luanda.',
  },
  '22': {
    title: 'Ali Abdaal: Edição de Precisão',
    description:
      'Análise de produtividade e sistemas criativos editada ao ritmo cinético de tipografia e motion graphics no estilo Ali Abdaal.',
  },
  '20': {
    description:
      'Exploração editorial de capas que combina tensão tipográfica com iluminação escultórica quente.',
  },
  '21': {
    description:
      'Estudo visual monolítico sobre contraste arquitetónico, equilíbrio espacial e iluminação digital tátil.',
  },
  '23': {
    description:
      'Plataforma bilingue português/inglês para Mecatrónica que integra composições visuais matemáticas, deduções passo a passo e prática adaptativa em Física, Cálculo, ALGA e Química.',
    techStack: ['React', 'Pedagogia Visual', 'Interface Bilingue', 'Matemática Interativa'],
  },
  '24': {
    title: 'Lâmpada AC Arduino 3D',
    description:
      'Simulação interativa 3D em Three.js de um circuito de iluminação AC ativado por movimento PIR HC-SR501 com Arduino Nano, módulo relé SRD-05VDC e protoboard.',
  },
  '25': {
    title: 'Iman Gadzhi: Sistemas de Escala',
    description:
      'Edição documental de alta retenção que combina tipografia cinética nítida, gráficos financeiros em movimento e ritmo editorial acelerado para narrativa empresarial.',
    techStack: ['Motion Graphics', 'Tipografia Cinética', 'After Effects'],
  },
  '26': {
    title: 'Angola Solar Bet: Cinema Vivo',
    description:
      'Peça atmosférica de cinema IA angolano que une energia solar, narrativa visual em luz dourada e desenho sonoro exclusivo.',
    techStack: ['Cinema IA', 'Narrativa Visual', 'Desenho Sonoro'],
  },
  '27': {
    title: 'Regra de Ouro: Edição Esmeralda',
    description:
      'Edição educativa de formato curto que combina overlays de interface em esmeralda, tipografia cinética nítida e ritmo de alta retenção.',
    techStack: ['Motion Graphics', 'Overlays UI', 'Desenho Sonoro'],
  },
  '28': {
    title: 'O Que Denuncia Iniciantes: Edição Dourada',
    description:
      'Produção vertical em tons âmbar com tipografia expressiva, cortes dinâmicos e mistura sonora desenhada para retenção máxima.',
    techStack: ['Edição Vertical', 'Tipografia Cinética', 'Correção de Cor'],
  },
};

const CATEGORY_PT: Record<Category, string> = {
  All: 'Todos',
  Websites: 'Sites',
  Videos: 'Vídeos',
  'Web Apps': 'Web Apps',
  Design: 'Design',
};

const SHORT_CATEGORY_PT: Record<string, string> = {
  Websites: 'SITE',
  Videos: 'VÍDEO',
  'Web Apps': 'WEB APP',
  Design: 'DESIGN',
};

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  t: (en: string, pt: string) => string;
  catLabel: (cat: Category) => string;
  shortCatLabel: (cat: string) => string;
  localizeProject: (project: Project) => Project;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function isPtPathname(pathname: string): boolean {
  return pathname === '/pt' || pathname.startsWith('/pt/');
}

export function stripPtPrefix(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  if (pathname === '/pt' || pathname === '/pt/') return '/';
  if (pathname.startsWith('/pt/')) return pathname.slice(3) || '/';
  return pathname;
}

export function toPtPath(pathname: string): string {
  const base = stripPtPrefix(pathname);
  return base === '/' ? '/pt' : `/pt${base}`;
}

function detectInitialLang(): Language {
  if (typeof window === 'undefined') return 'en';
  if (isPtPathname(window.location.pathname)) return 'pt';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'pt' || param === 'en') return param;
  const saved = window.localStorage.getItem('razlo_lang');
  if (saved === 'pt' || saved === 'en') return saved;
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(detectInitialLang);

  const setLang = (next: Language) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('razlo_lang', next);
      if (next === 'en' && isPtPathname(window.location.pathname)) {
        const cleanUrl =
          stripPtPrefix(window.location.pathname) +
          window.location.search +
          window.location.hash;
        window.history.replaceState(null, '', cleanUrl);
      }
    }
  };

  const toggleLang = () => setLang(lang === 'en' ? 'pt' : 'en');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    return {
      lang,
      setLang,
      toggleLang,
      t: (en, pt) => (lang === 'pt' ? pt : en),
      catLabel: (cat) => (lang === 'pt' ? CATEGORY_PT[cat] ?? cat : cat),
      shortCatLabel: (cat) =>
        lang === 'pt'
          ? SHORT_CATEGORY_PT[cat] ?? cat.toUpperCase()
          : cat === 'Websites'
            ? 'SITE'
            : cat === 'Videos'
              ? 'VIDEO'
              : cat === 'Web Apps'
                ? 'WEB APP'
                : 'DESIGN',
      localizeProject: (project) => {
        if (lang !== 'pt') return project;
        const tr = PROJECT_PT[project.id];
        if (!tr) return project;
        return {
          ...project,
          title: tr.title ?? project.title,
          description: tr.description,
          techStack: tr.techStack ?? project.techStack,
        };
      },
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: 'en' as Language,
      setLang: () => {},
      toggleLang: () => {},
      t: (en: string, _pt: string) => en,
      catLabel: (cat: Category) => cat,
      shortCatLabel: (cat: string) =>
        cat === 'Websites' ? 'SITE' : cat === 'Videos' ? 'VIDEO' : cat.toUpperCase(),
      localizeProject: (p: Project) => p,
    };
  }
  return ctx;
}
