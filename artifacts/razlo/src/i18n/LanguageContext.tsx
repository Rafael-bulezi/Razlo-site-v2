import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Category, Project, VideoCategory } from '../types/project';

export type Language = 'en' | 'pt';

interface ProjectTranslation {
  title?: string;
  description: string;
  techStack?: string[];
}

const PROJECT_PT: Record<string, ProjectTranslation> = {
  '01': {
    description:
      'Criámos este site para um restaurante à beira-mar em Luanda — queríamos que a luz dourada do Atlântico batesse logo ao abrir a página, com um menu limpo e sem ruído.',
  },
  '02': {
    title: 'Refletindo a Glória de DEUS',
    description:
      'Um filme calmo e visual sobre admiração e luz. Deixámos o ritmo respirar sem pressa e o som conduzir cada plano.',
  },
  '03': {
    title: 'Trailer Dr. Jimmy',
    description:
      'Montámos este trailer com planos de alto contraste e transições rápidas para o puxar para a história do Dr. Jimmy logo nos primeiros segundos.',
  },
  '04': {
    title: 'O Meu Negócio Anterior',
    description:
      'Um vídeo honesto sobre o que funcionou, o que falhou e o que realmente aprendi ao construir o meu negócio anterior.',
  },
  '05': {
    title: 'Vontade de Campeões',
    description:
      'Rápido, intenso e forte nos momentos certos. Juntámos 27 efeitos sonoros feitos à medida e cortámos cada pausa a mais para manter a energia no topo.',
    techStack: ['Produção Comercial', 'Desenho Sonoro', 'After Effects'],
  },
  '06': {
    title: 'O Amor é Altruísta',
    description:
      'Um filme íntimo e simples sobre cuidar sem pedir nada em troca — luz quente, cortes suaves e zero exagero.',
  },
  '13': {
    title: 'Lei e Ordem',
    description: 'Um exercício visual tenso feito de sombras marcadas, enquadramentos firmes e um áudio pesado.',
  },
  '14': {
    title: 'Reis e Impérios',
    description: 'Divertimo-nos a levar a escala épica ao limite — juntando VFX limpos a uma banda sonora dramática e ritmo certo.',
  },
  '08': {
    title: 'Cristo é Amor',
    description:
      'Um hino visual com textura de cinema quente, cor cuidada e edição moderna.',
  },
  '09': {
    description:
      'Fizemos esta loja para uma pastelaria artesanal em Luanda — deixámos as fotos dos bolos brilhar e tornámos as encomendas super fáceis.',
  },
  '10': {
    description: 'Estudo de cartaz gráfico onde brinquei com contraste forte, profundidade 3D e tipografia direta.',
  },
  '11': {
    description:
      'Um conceito irreverente de café que fizemos para ter energia de sobra — néon azul, frases curtas e ritmo de manhã acordada.',
  },
  '12': {
    description:
      'Uma loja online pensada para que explorar cada produto ao detalhe e fechar a compra seja natural e sem atrito.',
  },
  '15': {
    title: 'Alex Hormozi: Edição Curta',
    description:
      'Pegámos em gravações simples de câmara parada e transformámo-las em vídeos verticais rápidos feitos para prender atenção logo nos primeiros dois segundos.',
  },
  '16': {
    description:
      'Filmámos e editámos este vídeo para o Condomínio Talatona Riviera em Luanda — dos planos aéreos até à luz de fim de tarde junto à piscina.',
  },
  '17': {
    title: 'AM4LESS Limpeza Comercial',
    description:
      'Site criado para uma equipa de limpeza comercial na Pensilvânia — pedidos de orçamento rápidos e uma área clara para evolução dos técnicos.',
  },
  '18': {
    description:
      'Um projeto muito nosso — palco 3D em tempo real para Língua Gestual Angolana (LGA), onde qualquer pessoa pode explorar sinais, aprender e ver voz convertida em gestos ao vivo.',
    techStack: ['Three.js', 'WebGL', 'Língua Gestual Angolana (LGA)'],
  },
  '19': {
    title: 'Showreel Razlo Motion',
    description:
      'O nosso showreel vertical 9:16 — motion graphics, tipografia cinética e cortes diretos vindos do nosso estúdio em Luanda.',
  },
  '22': {
    title: 'Ali Abdaal: Edição de Precisão',
    description:
      'Edição dinâmica no estilo visual de Ali Abdaal e Wajid — gráficos táteis que acompanham a fala para tornar ideias densas bem leves.',
  },
  '20': {
    description:
      'Experiência de cartaz onde pusemos tipografia forte a colidir com luz quente de estúdio.',
  },
  '21': {
    description:
      'Um estudo minimalista de cartaz focado em geometria pesada, sombras limpas e textura digital tátil.',
  },
  '23': {
    description:
      'A minha plataforma bilingue de Mecatrónica — criei-a porque Física, Cálculo e Álgebra ficam dez vezes mais fáceis quando consegues ver as fórmulas a acontecer.',
    techStack: ['React', 'Pedagogia Visual', 'Interface Bilingue', 'Matemática Interativa'],
  },
  '24': {
    title: 'Lâmpada AC Arduino 3D',
    description:
      'Simulação 3D interativa em que podes rodar à volta da protoboard, acionar o sensor de movimento e ver o relé ligar a lâmpada com Arduino Nano.',
  },
  '25': {
    title: 'Iman Gadzhi: Sistemas de Escala',
    description:
      'Edição documental pensada para retenção — legendas cinéticas nítidas, animações rápidas e ritmo cerrado do primeiro ao último frame.',
    techStack: ['Motion Graphics', 'Tipografia Cinética', 'After Effects'],
  },
  '26': {
    title: "Angola's Solar Bet",
    description:
      'Curta de cinema com IA sobre a aposta solar em Angola ao pôr do sol — força local, luz dourada e som feito à medida.',
    techStack: ['Cinema IA', 'Narrativa Visual', 'Desenho Sonoro'],
  },
  '27': {
    title: 'Regra de Ouro: Edição Esmeralda',
    description:
      'Vídeo curto educativo com overlays esmeralda limpos e legendas que acompanham o ritmo exato de quem fala.',
    techStack: ['Motion Graphics', 'Overlays UI', 'Desenho Sonoro'],
  },
  '28': {
    title: 'O Que Denuncia Iniciantes: Edição Dourada',
    description:
      'Vídeo vertical em tons quentes de âmbar que mistura tipografia expressiva, cortes rápidos e voz bem definida.',
    techStack: ['Edição Vertical', 'Tipografia Cinética', 'Correção de Cor'],
  },
  '29': {
    title: 'Leila Hormozi: Sistemas de 10 a 30',
    description:
      'Reel editorial em creme e lima que explica como escalar operações de 10 para 30 pessoas — cortes rápidos, tipografia forte e diagramas animados para alta retenção.',
    techStack: ['Edição Vertical', 'Motion Editorial', 'Desenho Sonoro'],
  },
};

const CATEGORY_PT: Record<Category, string> = {
  All: 'Todos',
  Websites: 'Sites',
  Videos: 'Vídeos',
  'Web Apps': 'Web Apps',
  Design: 'Design',
};

const VIDEO_CATEGORY_PT: Record<VideoCategory, string> = {
  All: 'Todos',
  'Short-Form': 'Curtos',
  Commercial: 'Comercial',
  'Cinema & AI': 'Cinema & IA',
  Stories: 'Histórias',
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
  videoCatLabel: (cat: VideoCategory) => string;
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
      videoCatLabel: (cat) => (lang === 'pt' ? VIDEO_CATEGORY_PT[cat] ?? cat : cat),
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
      videoCatLabel: (cat: VideoCategory) => cat,
      shortCatLabel: (cat: string) =>
        cat === 'Websites' ? 'SITE' : cat === 'Videos' ? 'VIDEO' : cat.toUpperCase(),
      localizeProject: (p: Project) => p,
    };
  }
  return ctx;
}
