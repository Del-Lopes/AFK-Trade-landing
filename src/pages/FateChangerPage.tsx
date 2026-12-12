import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Gauge,
  Info,
  Keyboard,
  Plus,
  ScanSearch,
  ShieldCheck,
  Waves,
  X,
  Zap,
} from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/layout/Section';
import { Backdrop } from '@/components/ui/Backdrop';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { cn } from '@/lib/cn';

/* -------------------------------------------------------------------------- */
/*  Configuração de venda. Preços e checkout ficam por último: preencha aqui.  */
/* -------------------------------------------------------------------------- */

/** Enquanto false, a página sai com noindex e os botões de plano ficam inativos. */
const SALES_OPEN = false;

type Plan = {
  id: string;
  name: string;
  period: string;
  months: number | null;
  /** Preço total em reais. null = ainda não definido. */
  price: number | null;
  /** Link do checkout do gateway. Vazio = ainda não definido. */
  checkoutUrl: string;
  highlight?: boolean;
  tag?: string;
  note: string;
};

const PLANS: Plan[] = [
  { id: 'mensal', name: 'Mensal', period: 'por mês', months: 1, price: null, checkoutUrl: '', note: 'Para testar sem compromisso longo.' },
  { id: 'trimestral', name: 'Trimestral', period: 'a cada 3 meses', months: 3, price: null, checkoutUrl: '', note: 'Tempo suficiente para criar rotina.' },
  { id: 'anual', name: 'Anual', period: 'por ano', months: 12, price: null, checkoutUrl: '', highlight: true, tag: 'Melhor custo mensal', note: 'Menor valor por mês entre as assinaturas.' },
  { id: 'vitalicio', name: 'Vitalício', period: 'pagamento único', months: null, price: null, checkoutUrl: '', tag: 'Paga uma vez', note: 'Atualizações incluídas. Troque de conta quando quiser.' },
];

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/* -------------------------------------------------------------------------- */
/*  Conteúdo                                                                   */
/* -------------------------------------------------------------------------- */

const VIDEO = (name: string) => `/videos/fate-changer/${name}.mp4`;

const FEATURES = [
  {
    id: 'leitura',
    icon: ScanSearch,
    video: 'auto-smc',
    eyebrow: 'Leitura automática',
    title: <>A estrutura do mercado <span className="text-gradient-brand">já marcada</span> no gráfico</>,
    text: 'BOS, CHoCH e order blocks aparecem sozinhos. O Auto FVG mostra só os Fair Value Gaps que importam: os de candle com corpo forte e ainda abertos, e some com eles quando o preço fecha o gap.',
    bullets: ['Estrutura de mercado (BOS e CHoCH) e order blocks', 'Auto FVG filtrado por relevância', 'Liga e desliga cada indicador pelo painel'],
  },
  {
    id: 'fluxo',
    icon: Waves,
    video: 'order-flow',
    eyebrow: 'Fluxo de ordens',
    title: <>Veja <span className="text-gradient-brand">onde o volume</span> foi negociado</>,
    text: 'Big Trades, Delta por candle, Volume Profile com POC, VAH e VAL, Candle POC e VWAP com bandas de 1, 2 e 3 desvios. Tudo embutido, sem instalar um indicador por vez.',
    bullets: ['Bolhas de agressão no preço negociado', 'Delta por candle ou acumulado no dia', 'VWAP reiniciada por dia, semana ou mês'],
    warn: 'Sem volume real (forex e CFD) os indicadores usam tick volume e o delta é estimado. Com volume real, como na B3, o lado agressor é o do mercado.',
  },
  {
    id: 'atalhos',
    icon: Keyboard,
    video: 'atalhos',
    eyebrow: 'Operar pelo teclado',
    title: <>Compre, venda e <span className="text-gradient-brand">feche tudo</span> sem procurar botão</>,
    text: 'Cerca de 25 atalhos para as ações que mais importam na hora da operação, e você troca qualquer tecla nos inputs. Pânico, break even, fechar só o que está positivo ou inverter a posição ficam a uma tecla.',
    bullets: ['4 e 6 para comprar e vender a mercado', 'X fecha tudo, H fecha as posições positivas', 'B inverte a posição, P aciona o pânico'],
  },
  {
    id: 'auto',
    icon: Zap,
    video: 'autotrading',
    eyebrow: 'AutoTrading',
    title: <>Automação com <span className="text-gradient-brand">filtros e risco definidos</span> por você</>,
    text: 'O robô opera o sinal quando os filtros concordam: TDI e tempos gráficos a favor. O stop fica além do candle de sinal, o alvo é um múltiplo do stop (como 1:3) e o trailing dinâmico leva o stop para o zero a zero e adiante conforme o preço anda.',
    bullets: ['Filtro TDI e filtro de tempos gráficos', 'Stop pelo candle de sinal e alvo em 1:3, 1:2 ou o que você definir', 'Trailing dinâmico: 1x leva o stop ao zero a zero, 2x leva a 1x'],
    warn: 'O AutoTrading começa desligado. Você decide quando ligar e com quais parâmetros.',
  },
  {
    id: 'risco',
    icon: ShieldCheck,
    video: null,
    eyebrow: 'Gestão de risco',
    title: <>Limites que <span className="text-gradient-brand">protegem a conta</span> quando a emoção aperta</>,
    text: 'Position Sizer calcula o lote pelo risco em dinheiro que você aceita por operação. Meta do dia e perda máxima do dia travam o painel. A trava de exposição tem dois níveis e o corte de perdas age antes do estrago.',
    bullets: ['Position Sizer: risco em dinheiro por operação', 'Meta do dia e perda máxima do dia', 'Trava de exposição em dois níveis e corte de perdas'],
  },
] as const;

const IMG = (name: string) => `/images/fate-changer/${name}.webp`;

/** Ilustração extra exibida abaixo do texto de cada bloco de recurso. */
const FEATURE_IMAGES: Record<string, { src: string; alt: string; width: number; height: number }> = {
  leitura: { src: IMG('fvg-square'), alt: 'Fair Value Gaps marcados automaticamente pelo Fate Changer no gráfico', width: 1254, height: 1254 },
  auto: { src: IMG('autotrading-wide'), alt: 'AutoTrading do Fate Changer com sinais de compra e venda no gráfico', width: 1600, height: 900 },
};

const INDICATORS = [
  'Auto Smart Money Concepts',
  'Auto FVG',
  'Big Trades',
  'Delta',
  'Volume Profile',
  'Candle POC',
  'VWAP Bands',
  'TDI',
  'Heiken Ashi',
  'Trendsight',
];

const FOR_YOU = [
  'Opera no MetaTrader 5 e quer executar com rapidez e menos clique',
  'Quer a estrutura e o fluxo marcados no gráfico, sem desenhar à mão',
  'Quer automatizar a execução com regras que você mesmo define',
  'Precisa de limites de perda e meta do dia para manter a disciplina',
  'Opera mesa proprietária e precisa respeitar regras de perda diária',
];

const NOT_FOR_YOU = [
  'Procura um robô que dá lucro sozinho. Isso não existe, e o Fate Changer não promete.',
  'Não quer definir stop, risco e lote antes de operar',
  'Não usa MetaTrader 5',
  'Espera delta de B3 em uma conta forex ou CFD sem volume real',
];

const STEPS = [
  { n: '01', title: 'Escolha o plano', text: 'Todos incluem o mesmo produto completo. Muda só o tempo de acesso.' },
  { n: '02', title: 'Cadastre sua conta MT5', text: 'A licença é vinculada ao número da sua conta MetaTrader 5. A liberação segue o fluxo da plataforma Trader AFK.' },
  { n: '03', title: 'Instale e configure', text: 'Coloque o arquivo no MetaTrader 5, abra o painel e ajuste risco, stop e alvo. A engrenagem do painel guarda e exporta seus setups.' },
];

const FAQS = [
  {
    question: 'O que está incluso em cada plano?',
    answer: 'Tudo. Os quatro planos dão acesso ao mesmo Fate Changer completo: painel, AutoTrading, gestão de risco, atalhos e os 10 indicadores embutidos, com atualizações. A diferença entre os planos é só o tempo de acesso.',
  },
  {
    question: 'Como funciona a licença? Posso usar em mais de uma conta?',
    answer: 'A licença é vinculada a uma conta MetaTrader 5. No plano Vitalício você pode trocar a conta quantas vezes quiser, mas uma conta substitui a outra: só uma fica ativa por vez.',
  },
  {
    question: 'O que o vitalício inclui?',
    answer: 'Acesso ao Fate Changer sem prazo de renovação e as atualizações futuras do produto, com troca de conta sempre que precisar (uma ativa por vez).',
  },
  {
    question: 'Tem garantia?',
    answer: 'Sim. São 7 dias de garantia a partir da compra. Se não fizer sentido para você, peça o reembolso dentro desse prazo.',
  },
  {
    question: 'O Fate Changer opera sozinho?',
    answer: 'Só se você ligar o AutoTrading. Ele começa desligado e opera apenas com os filtros, o stop e o alvo que você configurar. Sem ligar, é um painel de execução e leitura de mercado. Recursos como grid e add também vêm desligados.',
  },
  {
    question: 'Funciona na minha corretora e no meu ativo?',
    answer: 'Roda em contas MetaTrader 5. A disponibilidade de volume real depende do ativo e da corretora: sem volume real (forex e CFD), os indicadores de fluxo usam tick volume e o delta é estimado.',
  },
  {
    question: 'Preciso de VPS?',
    answer: 'Só se você quiser deixar o AutoTrading ligado quando o computador estiver desligado. Para usar o painel, os atalhos e os indicadores enquanto opera, não precisa.',
  },
  {
    question: 'Serve para iniciante?',
    answer: 'O painel e a gestão de risco ajudam quem está começando a operar com regras, mas o Fate Changer não ensina a operar. Dentro da plataforma Trader AFK há a Trilha Gain, para quem quer aprender o básico.',
  },
  {
    question: 'Posso cancelar a assinatura?',
    answer: 'Sim. As regras de renovação e cancelamento aparecem no checkout antes da compra.',
  },
];

/* -------------------------------------------------------------------------- */
/*  Peças                                                                      */
/* -------------------------------------------------------------------------- */

const goToPlans = (e?: React.MouseEvent) => {
  e?.preventDefault();
  document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' });
};

const ReelVideo = ({ name, className }: { name: string; className?: string }) => (
  <div className={cn('mx-auto w-full max-w-[280px] sm:max-w-[300px]', className)}>
    <div className="rounded-[2rem] border border-white/10 bg-brand-elevated p-2 shadow-[0_30px_80px_-30px_rgba(34,197,94,0.35)]">
      <video
        className="aspect-[9/16] w-full rounded-[1.5rem] bg-black object-cover"
        src={VIDEO(name)}
        controls
        playsInline
        preload="metadata"
        aria-label="Demonstração do Fate Changer"
      />
    </div>
  </div>
);

const Illustration = ({ src, alt, width, height, className }: { src: string; alt: string; width: number; height: number; className?: string }) => (
  <img
    src={src}
    alt={alt}
    width={width}
    height={height}
    loading="lazy"
    decoding="async"
    className={cn('h-auto w-full rounded-2xl border border-white/10 shadow-[0_30px_80px_-40px_rgba(34,197,94,0.35)]', className)}
  />
);

const RiskNote = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div
    role="note"
    className={cn(
      'flex gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-left text-xs leading-relaxed text-brand-muted',
      className
    )}
  >
    <Info size={16} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden />
    <p>{children}</p>
  </div>
);

const Header = () => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-brand-dark/75 backdrop-blur-xl">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
      <Link to="/" className="group flex shrink-0 items-center gap-2.5">
        <img src="/images/logo-icon.png" alt="" className="h-8 w-auto transition-transform duration-300 group-hover:scale-105" />
        <span className="font-display text-lg font-semibold tracking-tight text-white">Trader AFK</span>
      </Link>
      <nav className="hidden items-center gap-1 md:flex" aria-label="Seções">
        {[
          ['Recursos', '#recursos'],
          ['Incluído', '#incluido'],
          ['Planos', '#planos'],
          ['FAQ', '#faq'],
        ].map(([label, href]) => (
          <a key={href} href={href} className="rounded-md px-3 py-2 text-sm text-neutral-400 transition-colors hover:text-white">
            {label}
          </a>
        ))}
      </nav>
      <Button size="sm" onClick={() => goToPlans()}>
        Ver planos
      </Button>
    </div>
  </header>
);

const PlanCard = ({ plan }: { plan: Plan }) => {
  const monthly = plan.price !== null && plan.months ? plan.price / plan.months : null;
  const canBuy = SALES_OPEN && plan.price !== null && plan.checkoutUrl !== '';

  return (
    <div
      className={cn(
        'glass-card relative flex h-full flex-col p-6',
        plan.highlight && 'border-brand-green/50 shadow-[0_30px_80px_-40px_rgba(34,197,94,0.6)]'
      )}
    >
      {plan.tag && (
        <span
          className={cn(
            'absolute -top-3 left-6 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider',
            plan.highlight ? 'bg-brand-green text-brand-dark' : 'border border-white/15 bg-brand-elevated text-neutral-200'
          )}
        >
          {plan.tag}
        </span>
      )}
      <h3 className="font-display text-xl font-semibold text-white">{plan.name}</h3>
      <p className="mt-1 text-sm text-brand-muted">{plan.note}</p>

      <div className="mt-6 min-h-[84px]">
        {plan.price !== null ? (
          <>
            <p className="font-mono text-3xl font-semibold text-white">{brl(plan.price)}</p>
            <p className="text-sm text-brand-muted">{plan.period}</p>
            {monthly !== null && plan.months !== 1 && (
              <p className="mt-1 text-xs text-brand-green">equivale a {brl(monthly)} por mês</p>
            )}
          </>
        ) : (
          <>
            <p className="font-mono text-2xl font-semibold text-neutral-300">Em breve</p>
            <p className="text-sm text-brand-muted">{plan.period}</p>
          </>
        )}
      </div>

      <ul className="mt-6 flex-1 space-y-2.5 text-sm text-neutral-300">
        {['Fate Changer completo', '10 indicadores embutidos', 'Atualizações do produto', 'Garantia de 7 dias'].map((i) => (
          <li key={i} className="flex gap-2.5">
            <Check size={16} className="mt-0.5 shrink-0 text-brand-green" aria-hidden />
            {i}
          </li>
        ))}
        {plan.id === 'vitalicio' && (
          <li className="flex gap-2.5">
            <Check size={16} className="mt-0.5 shrink-0 text-brand-green" aria-hidden />
            Troca de conta quando quiser (uma ativa por vez)
          </li>
        )}
      </ul>

      <div className="mt-8">
        {canBuy ? (
          <a href={plan.checkoutUrl} className="block">
            <Button variant={plan.highlight ? 'primary' : 'outline'} className="w-full">
              Quero o plano {plan.name}
            </Button>
          </a>
        ) : (
          <Button variant="secondary" className="w-full" disabled>
            Vendas em breve
          </Button>
        )}
      </div>
    </div>
  );
};

const FaqItem = ({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) => (
  <div className={cn('glass-card overflow-hidden', open ? 'border-brand-green/35' : 'hover:border-white/15')}>
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
    >
      <span className="font-medium text-white">{q}</span>
      <Plus size={18} className={cn('shrink-0 text-brand-green transition-transform duration-300', open && 'rotate-45')} aria-hidden />
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p className="px-5 pb-5 text-sm leading-relaxed text-brand-muted">{a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  Página                                                                     */
/* -------------------------------------------------------------------------- */

export const FateChangerPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const url = 'https://www.traderafk.com/fate-changer';

  return (
    <div className="relative min-h-screen bg-brand-dark font-sans text-white selection:bg-brand-green/30">
      <Helmet>
        <title>Fate Changer | Painel, indicadores e robô para MetaTrader 5</title>
        <meta
          name="description"
          content="Fate Changer: painel de execução, AutoTrading com filtros e risco definidos por você e 10 indicadores (SMC, FVG e fluxo de ordens) para MetaTrader 5. Garantia de 7 dias."
        />
        <link rel="canonical" href={url} />
        {!SALES_OPEN && <meta name="robots" content="noindex, nofollow" />}
        <meta property="og:title" content="Fate Changer | Painel, indicadores e robô para MetaTrader 5" />
        <meta property="og:description" content="Execução rápida, leitura automática de estrutura e fluxo, AutoTrading com risco definido por você. Para MetaTrader 5." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content="https://traderafk.com/images/og-image.png" />
        <meta property="og:locale" content="pt_BR" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <Header />

      <main>
        {/* 1. Hero */}
        <Section className="pb-16 pt-28 sm:pt-36" id="topo">
          <Backdrop variant="lines" />
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-7 text-center lg:text-left">
              <Reveal>
                <Eyebrow pill>Para MetaTrader 5</Eyebrow>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
                  Opere com <span className="text-gradient-brand">regras, velocidade</span> e o mercado já lido no gráfico
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mx-auto max-w-xl text-base leading-relaxed text-brand-muted md:text-lg lg:mx-0">
                  O Fate Changer reúne painel de execução, gestão de risco, AutoTrading com filtros e 10 indicadores de estrutura e fluxo em uma única instalação.
                </p>
              </Reveal>
              <Reveal delay={240} className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <a href="#planos" onClick={goToPlans}>
                  <Button size="lg">
                    Ver planos <ArrowRight size={18} />
                  </Button>
                </a>
                <a href="#recursos">
                  <Button size="lg" variant="secondary">Ver em funcionamento</Button>
                </a>
              </Reveal>
              <Reveal delay={300}>
                <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-400 lg:justify-start">
                  <li className="flex items-center gap-2"><Check size={15} className="text-brand-green" aria-hidden /> Garantia de 7 dias</li>
                  <li className="flex items-center gap-2"><Check size={15} className="text-brand-green" aria-hidden /> Todos os planos incluem tudo</li>
                  <li className="flex items-center gap-2"><Check size={15} className="text-brand-green" aria-hidden /> Mensal, trimestral, anual ou vitalício</li>
                </ul>
              </Reveal>
              <Reveal delay={340}>
                <p className="mx-auto max-w-xl text-xs leading-relaxed text-brand-subtle lg:mx-0">
                  Operar envolve risco de perda. O Fate Changer é uma ferramenta de execução e análise e não garante resultado.
                </p>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <ReelVideo name="visao-geral" />
            </Reveal>
          </div>
        </Section>

        {/* 2. Para quem é */}
        <Section divider id="para-quem">
          <SectionHeader
            eyebrow="Para quem é"
            title={<>Feito para quem <span className="text-gradient-brand">opera com método</span></>}
            description="Uma ferramenta séria precisa dizer também para quem ela não serve."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="glass-card p-7">
              <h3 className="mb-5 font-display text-lg font-semibold text-white">É para você se</h3>
              <ul className="space-y-3.5">
                {FOR_YOU.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                    <Check size={18} className="mt-0.5 shrink-0 text-brand-green" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="glass-card p-7">
              <h3 className="mb-5 font-display text-lg font-semibold text-white">Não é para você se</h3>
              <ul className="space-y-3.5">
                {NOT_FOR_YOU.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                    <X size={18} className="mt-0.5 shrink-0 text-brand-red" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        {/* 3. Problema */}
        <Section divider id="problema">
          <SectionHeader
            eyebrow="O problema"
            title={<>O gráfico não perde dinheiro. <span className="text-gradient-brand">A execução, sim.</span></>}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ['Tarde demais', 'Você vê a entrada, procura o botão, o preço já andou. O atalho resolve em uma tecla.'],
              ['Stop movido', 'Na pressão, o stop vira "só mais um pouco". Regra automática não negocia com a emoção.'],
              ['Tempo no gráfico', 'Marcar estrutura, gap e volume à mão consome a sessão. Aqui eles já aparecem.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 80} className="glass-card p-6">
                <h3 className="font-display text-lg font-semibold text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* 3b. Faixa visual: o que aparece no gráfico */}
        <Section divider className="py-16 sm:py-20" id="no-grafico">
          <SectionHeader
            eyebrow="No seu gráfico"
            title={<>Estrutura e fluxo <span className="text-gradient-brand">aparecem sozinhos</span></>}
            description="BOS, CHoCH, order blocks, FVG e perfil de volume desenhados em tempo real, sem você marcar nada."
          />
          <Reveal className="mx-auto max-w-5xl">
            <Illustration
              src={IMG('smc-orderflow-wide')}
              alt="Fate Changer identificando BOS, CHoCH, order block, FVG e fluxo de ordens no gráfico"
              width={1600}
              height={901}
            />
            <p className="mt-4 text-center text-xs leading-relaxed text-brand-subtle">
              Ilustração. Sem volume real (forex e CFD), os indicadores de fluxo usam tick volume e o delta é estimado.
            </p>
          </Reveal>
        </Section>

        {/* 4. Recursos */}
        <Section divider id="recursos">
          <SectionHeader
            eyebrow="Recursos"
            title={<>Cinco blocos, <span className="text-gradient-brand">uma instalação</span></>}
            description="Veja cada função em funcionamento."
          />
          <div className="space-y-20 sm:space-y-28">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              const reversed = i % 2 === 1;
              return (
                <div
                  key={f.id}
                  className={cn('grid items-center gap-10 lg:gap-16', f.video ? 'lg:grid-cols-2' : 'lg:grid-cols-1')}
                >
                  <Reveal className={cn('space-y-5', reversed && f.video && 'lg:order-2', !f.video && 'mx-auto max-w-3xl')}>
                    <div className="flex items-center gap-3 text-brand-green">
                      <Icon size={20} aria-hidden />
                      <span className="eyebrow">{f.eyebrow}</span>
                    </div>
                    <h3 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">{f.title}</h3>
                    <p className="leading-relaxed text-brand-muted">{f.text}</p>
                    <ul className="space-y-2.5">
                      {f.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-sm text-neutral-300">
                          <Check size={16} className="mt-0.5 shrink-0 text-brand-green" aria-hidden />
                          {b}
                        </li>
                      ))}
                    </ul>
                    {'warn' in f && f.warn && <RiskNote>{f.warn}</RiskNote>}
                    {FEATURE_IMAGES[f.id] && (
                      <Illustration
                        {...FEATURE_IMAGES[f.id]}
                        className={FEATURE_IMAGES[f.id].width === FEATURE_IMAGES[f.id].height ? 'max-w-sm' : undefined}
                      />
                    )}
                  </Reveal>
                  {f.video && (
                    <Reveal delay={120} className={cn(reversed && 'lg:order-1')}>
                      <ReelVideo name={f.video} />
                    </Reveal>
                  )}
                </div>
              );
            })}
          </div>
        </Section>

        {/* 5. Tudo incluído */}
        <Section divider id="incluido">
          <SectionHeader
            eyebrow="Tudo incluído"
            title={<>10 indicadores no mesmo painel, <span className="text-gradient-brand">em todos os planos</span></>}
            description="Você liga e desliga cada um por cartões dentro do painel. Os parâmetros ficam em Ctrl+I no gráfico."
          />
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {INDICATORS.map((name, i) => (
              <Reveal key={name} delay={i * 40} className="glass-card flex items-center gap-2.5 p-4 text-sm text-neutral-200">
                <Gauge size={15} className="shrink-0 text-brand-green" aria-hidden />
                {name}
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-brand-muted">
            Somados ao painel de ordens, ao AutoTrading, ao Position Sizer, aos atalhos e à gestão de risco, são os mesmos recursos nos quatro planos.
          </p>
        </Section>

        {/* 6. Como começa */}
        <Section divider id="como-comeca">
          <SectionHeader eyebrow="Como começa" title={<>Do pagamento ao painel <span className="text-gradient-brand">em três passos</span></>} />
          <div className="grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 80} className="glass-card p-6">
                <span className="font-mono text-sm text-brand-green">{s.n}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* 7. Planos */}
        <Section divider id="planos">
          <Backdrop variant="lines" />
          <SectionHeader
            eyebrow="Planos"
            title={<>O mesmo produto, <span className="text-gradient-brand">você escolhe o tempo</span></>}
            description="Todos os planos incluem o Fate Changer completo, os 10 indicadores e as atualizações. Garantia de 7 dias em qualquer um."
          />
          <div className="grid gap-6 pt-3 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p, i) => (
              <Reveal key={p.id} delay={i * 70}>
                <PlanCard plan={p} />
              </Reveal>
            ))}
          </div>
          {!SALES_OPEN && (
            <p className="mt-8 text-center text-sm text-brand-muted">As vendas abrem em breve. Valores e checkout serão divulgados nesta página.</p>
          )}
        </Section>

        {/* 8. Garantia */}
        <Section divider className="py-16 sm:py-20" id="garantia">
          <Reveal className="glass-card mx-auto flex max-w-3xl flex-col items-center gap-5 p-8 text-center sm:p-10">
            <ShieldCheck size={36} className="text-brand-green" aria-hidden />
            <h2 className="text-2xl font-bold sm:text-3xl">Garantia de 7 dias</h2>
            <p className="max-w-xl leading-relaxed text-brand-muted">
              Instale, configure e teste. Se o Fate Changer não fizer sentido para a sua operação, peça o reembolso dentro de 7 dias da compra.
            </p>
          </Reveal>
        </Section>

        {/* 9. FAQ */}
        <Section divider id="faq">
          <div className="mx-auto max-w-3xl">
            <SectionHeader eyebrow="Perguntas frequentes" title={<>Ficou com <span className="text-gradient-brand">alguma dúvida?</span></>} />
            <div className="space-y-3">
              {FAQS.map((f, i) => (
                <FaqItem key={f.question} q={f.question} a={f.answer} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />
              ))}
            </div>
          </div>
        </Section>

        {/* 10. CTA final e aviso de risco */}
        <Section divider id="final">
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <Reveal className="mx-auto w-full max-w-[280px]">
              <Illustration
                src={IMG('smc-orderflow-story')}
                alt="Fate Changer: Smart Money e Order Flow automáticos no MetaTrader 5"
                width={900}
                height={1600}
              />
            </Reveal>
            <div className="space-y-8 text-center md:text-left">
              <Reveal>
                <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
                  Execute com <span className="text-gradient-brand">menos clique</span> e mais regra
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <a href="#planos" onClick={goToPlans}>
                  <Button size="lg">
                    Escolher meu plano <ArrowRight size={18} />
                  </Button>
                </a>
              </Reveal>
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-3xl">
            <RiskNote className="text-left">
              Aviso de risco: operar no mercado financeiro, inclusive com robôs e indicadores, envolve risco de perda parcial ou total do capital. Resultados passados não garantem resultados futuros. O Fate Changer é uma ferramenta de execução e análise, não é recomendação de investimento e não promete lucro. A Trader AFK não custodia recursos: o dinheiro fica na corretora escolhida por você. Conteúdo educacional.
            </RiskNote>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
};
