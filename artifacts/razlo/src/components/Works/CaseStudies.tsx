import { useLanguage } from '../../i18n/LanguageContext';

interface CaseStudy {
  id: string;
  title: string;
  image: string;
  alt: string;
  tagEn: string;
  tagPt: string;
  en: { challenge: string; approach: string; outcome: string };
  pt: { challenge: string; approach: string; outcome: string };
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: '01',
    title: 'Veloria',
    image: '/projects/covers/veloria.webp',
    alt: 'Veloria coastal seafood restaurant website in Luanda',
    tagEn: 'Web experience · Luanda',
    tagPt: 'Experiência web · Luanda',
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
    image: '/projects/covers/pamosi-v2.webp',
    alt: 'Pamosi Viva Surdo interactive Angolan Sign Language learning platform',
    tagEn: 'WebGL platform · LGA',
    tagPt: 'Plataforma WebGL · LGA',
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
    image: '/projects/covers/iman-gadzhi.webp',
    alt: 'Iman Gadzhi Scaling Systems commercial motion edit',
    tagEn: 'Motion edit · Creator',
    tagPt: 'Edição de movimento · Criador',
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
    image: '/projects/covers/ingenium.webp',
    alt: 'Ingenium 2.0 bilingual mechatronics learning web app',
    tagEn: 'Learning product · PT/EN',
    tagPt: 'Produto de aprendizagem · PT/EN',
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

export default function CaseStudies() {
  const { lang, t } = useLanguage();

  return (
    <section className="wk-cases" aria-labelledby="wk-cases-title">
      <header className="wk-cases-head">
        <p className="wk-cases-kicker">
          <span className="wk-cases-dot" aria-hidden="true" />
          {t('Case studies', 'Estudos de caso')}
        </p>
        <h2 id="wk-cases-title" className="wk-cases-title">
          {t('How the work', 'Como o trabalho')} <em>{t('actually lands.', 'aterra na prática.')}</em>
        </h2>
        <p className="wk-cases-lede">
          {t(
            'Four projects, four different problems. Each one started with a business goal, not a template.',
            'Quatro projetos, quatro problemas diferentes. Cada um começou com um objetivo de negócio, não com um template.'
          )}
        </p>
      </header>

      <div className="wk-cases-list">
        {CASE_STUDIES.map((study, index) => {
          const copy = lang === 'pt' ? study.pt : study.en;
          return (
            <article className="wk-case" key={study.id}>
              <div className="wk-case-media">
                <img
                  src={study.image}
                  alt={study.alt}
                  width={600}
                  height={450}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="wk-case-copy">
                <div className="wk-case-meta">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span className="wk-case-rule" aria-hidden="true" />
                  <span>{lang === 'pt' ? study.tagPt : study.tagEn}</span>
                </div>

                <h3>{study.title}</h3>

                <dl className="wk-case-details">
                  <div>
                    <dt>{t('Challenge', 'Desafio')}</dt>
                    <dd>{copy.challenge}</dd>
                  </div>
                  <div>
                    <dt>{t('Approach', 'Abordagem')}</dt>
                    <dd>{copy.approach}</dd>
                  </div>
                  <div>
                    <dt>{t('Outcome', 'Resultado')}</dt>
                    <dd>{copy.outcome}</dd>
                  </div>
                </dl>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
