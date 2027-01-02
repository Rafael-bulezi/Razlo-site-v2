import { ArrowLeft, ArrowUpRight, Mail, ShieldCheck, FileText } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCurtain } from '../components/Curtain';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

interface LegalProps {
  mode: 'privacy' | 'terms';
}

interface LegalSection {
  title: string;
  body: string[];
}

const PRIVACY_EN: LegalSection[] = [
  {
    title: '1. Who We Are',
    body: [
      'Razlo Digital Studio (Estúdio Digital Razlo), founded and directed by Rafael Bulezi in Luanda, Angola, builds bespoke websites, WebGL applications, brand identities, AI SEO strategies, and cinema productions.',
      'For any privacy question or data request, reach us at contact@razlo.digital or +244 974 446 093.',
    ],
  },
  {
    title: '2. Information You Provide',
    body: [
      'We do not run invasive ad trackers or sell personal information. When you submit a project inquiry through our Contact form or start a conversation via WhatsApp or email, we receive only the details you choose to share (such as your name, email address, service interest, budget range, and project brief).',
    ],
  },
  {
    title: '3. Local Storage & Language Preference',
    body: [
      'Our website stores your selected interface language ("en" or "pt") under the key razlo_lang and whether you dismissed the first-visit language tip under razlo_lang_hint_seen in browser localStorage. No third-party advertising cookies are placed by Razlo Digital Studio.',
    ],
  },
  {
    title: '4. Embedded Media & External Links',
    body: [
      'Portfolio case studies may display media hosted on Cloudinary, YouTube, or external live client demos. Interacting with external links (including WhatsApp, Instagram, Facebook, or live demo URLs) is governed by those platforms’ respective privacy policies.',
    ],
  },
  {
    title: '5. Data Retention & Your Rights',
    body: [
      'Project inquiries are retained solely to communicate with you, prepare proposals, and deliver contracted creative or engineering work. You may request access, correction, or deletion of your correspondence at any time by writing to contact@razlo.digital.',
    ],
  },
];

const PRIVACY_PT: LegalSection[] = [
  {
    title: '1. Quem Somos',
    body: [
      'A Razlo Digital Studio (Estúdio Digital Razlo), fundada e dirigida por Rafael Bulezi em Luanda, Angola, atua como agência digital dedicada à criação de sites, aplicações WebGL, identidade visual, AI SEO e produção cinematográfica.',
      'Para qualquer questão sobre privacidade ou proteção de dados, contacte-nos através de contact@razlo.digital ou +244 974 446 093.',
    ],
  },
  {
    title: '2. Informações Que Partilha Connosco',
    body: [
      'Não utilizamos rastreadores publicitários invasivos nem vendemos dados pessoais. Ao preencher o formulário de contacto ou iniciar conversa via WhatsApp ou e-mail, recebemos apenas os dados que decide enviar (nome, e-mail, serviço pretendido, orçamento estimado e descrição do projeto).',
    ],
  },
  {
    title: '3. Armazenamento Local e Idioma',
    body: [
      'O nosso website guarda a sua preferência de idioma ("en" ou "pt") na chave razlo_lang e se já fechou o aviso inicial de idioma na chave razlo_lang_hint_seen do localStorage do navegador. Não colocamos cookies de publicidade de terceiros.',
    ],
  },
  {
    title: '4. Conteúdos Incorporados e Ligações Externas',
    body: [
      'Os estudos de caso do portfólio podem apresentar vídeos ou imagens alojados no Cloudinary, YouTube ou demonstrações ao vivo. Ao aceder a ligações externas (como WhatsApp, Instagram, Facebook ou sites de clientes), aplicam-se as políticas de privacidade dessas plataformas.',
    ],
  },
  {
    title: '5. Conservação de Dados e Direitos',
    body: [
      'As mensagens recebidas são usadas exclusivamente para responder a pedidos, elaborar propostas e executar projetos contratados. Pode solicitar a consulta, retificação ou eliminação dos seus dados a qualquer momento pelo e-mail contact@razlo.digital.',
    ],
  },
];

const TERMS_EN: LegalSection[] = [
  {
    title: '1. Scope of Services',
    body: [
      'Razlo Digital Studio provides web development, interactive 3D/WebGL applications, brand identity systems, AI SEO, AI media, and video production services under written project proposals or published studio tiers.',
    ],
  },
  {
    title: '2. Proposals, Pricing & Revisions',
    body: [
      'Published pricing tiers on our Pricing page indicate starting scopes in USD and AOA. Final deliverables, timelines, payment milestones, and included revision rounds are confirmed in your project proposal prior to kickoff.',
    ],
  },
  {
    title: '3. Intellectual Property',
    body: [
      'All portfolio films, codebases, designs, and brand marks presented on razlo.digital remain the intellectual property of Razlo Digital Studio or their respective client owners. Upon full payment of a commissioned project, agreed source files and usage rights transfer to the client as specified in the project agreement.',
    ],
  },
  {
    title: '4. Client Materials & Warranties',
    body: [
      'Clients confirm that logos, copy, footage, and credentials supplied for a project are properly licensed or owned. We deliver production builds tested across modern browsers and reserve the right to showcase completed non-confidential work in our portfolio.',
    ],
  },
  {
    title: '5. Governing Law & Contact',
    body: [
      'These terms are governed by the applicable laws of the Republic of Angola. Questions regarding these Terms of Service may be sent to contact@razlo.digital.',
    ],
  },
];

const TERMS_PT: LegalSection[] = [
  {
    title: '1. Âmbito dos Serviços',
    body: [
      'A Razlo Digital Studio presta serviços de criação de sites, aplicações interativas 3D/WebGL, identidade visual, AI SEO, média com IA e produção de vídeo, de acordo com proposta comercial escrita ou planos publicados.',
    ],
  },
  {
    title: '2. Propostas, Preços e Revisões',
    body: [
      'Os valores apresentados na página de Preços em USD e AOA representam pontos de partida. Os entregáveis finais, prazos, marcos de pagamento e rondas de revisão são formalizados antes do início de cada projeto.',
    ],
  },
  {
    title: '3. Propriedade Intelectual',
    body: [
      'Todos os filmes, código, designs e marcas exibidos em razlo.digital pertencem à Razlo Digital Studio ou aos respetivos clientes. Após a liquidação integral do projeto contratado, os ficheiros finais e direitos de utilização acordados são transferidos ao cliente conforme o contrato.',
    ],
  },
  {
    title: '4. Materiais do Cliente e Garantias',
    body: [
      'O cliente garante deter direitos ou licenças sobre logótipos, textos, imagens e gravações fornecidos. Entregamos versões de produção testadas em navegadores atuais e reservamos o direito de apresentar trabalhos concluídos não confidenciais no nosso portfólio.',
    ],
  },
  {
    title: '5. Lei Aplicável e Contacto',
    body: [
      'Estes termos regem-se pela legislação aplicável da República de Angola. Para esclarecimentos sobre os Termos de Serviço, contacte contact@razlo.digital.',
    ],
  },
];

export default function Legal({ mode }: LegalProps) {
  const { lang, t } = useLanguage();
  const { navigate } = useCurtain();
  const isPrivacy = mode === 'privacy';
  const canonicalPath = isPrivacy ? '/privacy' : '/terms';

  useDocumentMeta(
    isPrivacy
      ? t('Privacy Policy — Razlo Digital Studio', 'Política de Privacidade — Razlo Digital Studio')
      : t('Terms of Service — Razlo Digital Studio', 'Termos de Serviço — Razlo Digital Studio'),
    isPrivacy
      ? t(
          'Privacy policy for Razlo Digital Studio (Luanda, Angola) covering inquiry data, language preferences, and embedded media.',
          'Política de privacidade da Razlo Digital Studio (Luanda, Angola) sobre dados de contacto, preferências de idioma e média incorporada.'
        )
      : t(
          'Terms of service for Razlo Digital Studio covering web development, AI SEO, branding, and video production engagements.',
          'Termos de serviço da Razlo Digital Studio para criação de sites, AI SEO, identidade visual e produção de vídeo.'
        ),
    canonicalPath
  );

  const sections = isPrivacy
    ? lang === 'pt'
      ? PRIVACY_PT
      : PRIVACY_EN
    : lang === 'pt'
      ? TERMS_PT
      : TERMS_EN;

  const altPath = isPrivacy
    ? lang === 'pt'
      ? '/pt/terms'
      : '/terms'
    : lang === 'pt'
      ? '/pt/privacy'
      : '/privacy';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF0E6] text-[#0F0C0A]">
      <Navbar />

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 sm:px-10 pt-32 pb-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href={lang === 'pt' ? '/pt' : '/'}
            onClick={(e) => {
              e.preventDefault();
              navigate(lang === 'pt' ? '/pt' : '/');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C45A1A]/25 bg-white/70 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#943406] hover:bg-[#C45A1A] hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>{t('Back to Home', 'Voltar ao Início')}</span>
          </a>

          <a
            href={altPath}
            onClick={(e) => {
              e.preventDefault();
              navigate(altPath);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#943406] hover:text-[#C45A1A] transition-colors"
          >
            <span>
              {isPrivacy
                ? t('Read Terms of Service', 'Ler Termos de Serviço')
                : t('Read Privacy Policy', 'Ler Política de Privacidade')}
            </span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        <header className="rounded-3xl border border-[#C45A1A]/20 bg-white/65 backdrop-blur-md p-8 sm:p-12 shadow-[0_24px_60px_-30px_rgba(148,52,6,0.22)]">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#C45A1A]">
            {isPrivacy ? <ShieldCheck size={15} /> : <FileText size={15} />}
            <span>{t('Razlo Digital Studio · Legal', 'Razlo Digital Studio · Informação Legal')}</span>
          </p>

          <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#0F0C0A]">
            {isPrivacy
              ? t('Privacy Policy', 'Política de Privacidade')
              : t('Terms of Service', 'Termos de Serviço')}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#5C534C]">
            {t(
              'Last updated: December 5, 2026 · Luanda, Angola',
              'Última atualização: 5 de dezembro de 2026 · Luanda, Angola'
            )}
          </p>
        </header>

        <div className="mt-10 space-y-6">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-[#C45A1A]/15 bg-white/55 backdrop-blur-sm p-6 sm:p-8"
            >
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#0F0C0A]">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3 text-sm sm:text-base leading-relaxed text-[#5C534C]">
                {section.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-[#C45A1A]/25 bg-white/70 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#0F0C0A]">
              {t('Need clarification?', 'Precisa de esclarecimentos?')}
            </p>
            <p className="text-sm text-[#5C534C]">
              {t(
                'Write to contact@razlo.digital or reach us on +244 974 446 093.',
                'Escreva para contact@razlo.digital ou contacte-nos em +244 974 446 093.'
              )}
            </p>
          </div>
          <a
            href="mailto:contact@razlo.digital"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C45A1A] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-[#943406] transition-colors shrink-0"
          >
            <Mail size={14} />
            <span>contact@razlo.digital</span>
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
