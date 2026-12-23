import { useState, useEffect, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowRight, ShoppingBag, UtensilsCrossed, UserCheck, ExternalLink } from 'lucide-react';
import { GlassButton, GlassCard, GlassCounter } from '@/components/liquid-glass';
import { Revelar } from '@/components/Revelar';

interface EventoProps { isLightMode: boolean; }

// ============================================================================
// DADOS DA CONFERÊNCIA — edite aqui
// ============================================================================

// ⚠️ AJUSTAR: data provisória (sábado de Carnaval/2027). Troque pela data oficial.
const EVENT_DATE = new Date('2027-02-06T19:00:00-03:00');

const INSCRICAO_URL = 'https://www.e-inscricao.com/ministeriodagraca/encheivos';

const VERSICULO = 'O Espírito do Soberano SENHOR está sobre mim, porque o SENHOR me ungiu para levar boas novas aos pobres. Ele me enviou para cuidar dos que estão com o coração quebrantado, anunciar liberdade aos cativos e libertação das trevas aos prisioneiros, para proclamar o ano da bondade do SENHOR e o dia da vingança do nosso Deus; para consolar todos os que andam tristes';

const PRELETORES = [
    { titulo: 'Pr.', nome: 'Luciano Subirá', foto: '/assets/encheivos/luciano.webp', tile: 'mustard' },
    { titulo: 'Pra.', nome: 'Valnice Milhomens', foto: '/assets/encheivos/valnice.webp', tile: 'wine' },
    { titulo: 'Pra.', nome: 'Mairla Vasconcellos', foto: '/assets/encheivos/mairla.webp', tile: 'wine' },
    { titulo: 'Pr.', nome: 'Ricardo Vasconcellos', foto: '/assets/encheivos/ricardo.webp', tile: 'mustard' },
] as const;

// Quanto falta para a conferência (nunca negativo)
const getTimeLeft = () => {
    const diff = Math.max(0, EVENT_DATE.getTime() - Date.now());
    return {
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff % 86_400_000) / 3_600_000),
        minutes: Math.floor((diff % 3_600_000) / 60_000),
        seconds: Math.floor((diff % 60_000) / 1000),
    };
};

// Cores da identidade (as mesmas do tailwind.config: wine / mustard / cream)
const C = {
    wine: '#7B1E2B',
    brush: '#8E1B22',
    mustard: '#E8A23F',
    cream: '#FBF5EF',
};

// ============================================================================
// FORMAS GEOMÉTRICAS (inspiradas no banner)
// ============================================================================

const tileBase = 'relative aspect-square rounded-2xl md:rounded-3xl overflow-hidden';

const TileRing = () => (
    <div className={tileBase} style={{ background: C.mustard }}>
        <div className="pulsar absolute inset-[18%] rounded-full flex items-center justify-center" style={{ background: C.wine }}>
            <div className="w-[38%] h-[38%] rounded-full" style={{ background: C.cream }} />
        </div>
    </div>
);

const TileHourglass = () => (
    <div className={tileBase} style={{ background: C.cream }}>
        <div className="meia-volta absolute inset-0">
            <div className="absolute top-0 left-0 right-0 h-1/2 rounded-b-full" style={{ background: C.mustard }} />
            <div className="absolute bottom-0 left-0 right-0 h-1/2 rounded-t-full" style={{ background: C.wine }} />
        </div>
    </div>
);

const TileArc = () => (
    <div className={`${tileBase} border-2`} style={{ background: C.cream, borderColor: C.wine }}>
        <div className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full" style={{ background: C.wine }} />
        <div className="quicar absolute bottom-[14%] left-[14%] w-[24%] h-[24%] rounded-full" style={{ background: C.mustard }} />
    </div>
);

const TileBowl = () => (
    <div className={tileBase} style={{ background: C.mustard }}>
        <div className="meia-volta absolute inset-0" style={{ animationDelay: '-3.5s' }}>
            <div className="absolute -top-1/4 left-0 right-0 h-3/4 rounded-full" style={{ background: C.cream }} />
            <div className="absolute -bottom-1/4 left-0 right-0 h-3/4 rounded-t-full" style={{ background: C.wine }} />
        </div>
    </div>
);

const TileSpeaker = ({ p }: { p: typeof PRELETORES[number] }) => (
    <div className={tileBase} style={{ background: p.tile === 'wine' ? C.wine : C.mustard }}>
        <img
            src={p.foto}
            alt={`${p.titulo} ${p.nome}`}
            loading="lazy"
            className="absolute inset-[6%] w-[88%] h-[88%] rounded-full object-cover"
        />
        {/* Legenda de vidro: a foto aparece desfocada atrás do nome */}
        <GlassCard
            tint={0.5}
            blur={4}
            optics={{ tintColor: '#2A0B10', borderColor: C.mustard, borderAlpha: 0.35 }}
            className="absolute bottom-2 left-2 right-2 md:bottom-3 md:left-3 md:right-3 rounded-xl md:rounded-2xl px-2.5 py-1.5 md:px-4 md:py-2.5"
            style={{ backgroundColor: 'rgba(42,11,16,0.7)' }}
        >
            <p className="font-display text-white text-center leading-tight text-sm md:text-lg">
                <span className="opacity-80">{p.titulo} </span>{p.nome}
            </p>
        </GlassCard>
    </div>
);

// ============================================================================
// PÁGINA
// ============================================================================

export const HomeEvento = ({ isLightMode }: EventoProps) => {
    const theme = {
        bg: isLightMode ? C.cream : '#1F0B0E',
        text: isLightMode ? '#3B1218' : '#FBF5EF',
        muted: isLightMode ? 'rgba(59,18,24,0.6)' : 'rgba(251,245,239,0.6)',
        brush: isLightMode ? C.brush : C.mustard,
        border: isLightMode ? 'rgba(123,30,43,0.15)' : 'rgba(251,245,239,0.12)',
    };

    // Vidro neutro com a cor da conferência (creme no claro, vinho no escuro)
    const glassTint = isLightMode ? '#FFFBF7' : '#3A141B';
    const glassFallback = isLightMode ? 'rgba(255,251,247,0.75)' : 'rgba(58,20,27,0.75)';
    // draggable={false} nos links: sem isso o navegador arrasta o link e o vidro não estica
    const secondaryStyle = {
        '--glass-tint': glassTint,
        backgroundColor: glassFallback,
        color: isLightMode ? C.wine : '#F8DDB0',
    } as CSSProperties;

    const [timeLeft, setTimeLeft] = useState(getTimeLeft);
    const [started, setStarted] = useState(() => Date.now() >= EVENT_DATE.getTime());

    // Contagem regressiva
    useEffect(() => {
        const update = () => {
            if (Date.now() >= EVENT_DATE.getTime()) { setStarted(true); return; }
            setTimeLeft(getTimeLeft());
        };
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen w-full overflow-hidden transition-colors duration-500" style={{ backgroundColor: theme.bg, color: theme.text }}>

            {/* ================= HERO ================= */}
            <section className="relative max-w-6xl mx-auto px-6 pt-14 pb-10 md:pt-24 md:pb-16 text-center">

                <p className="font-display text-sm md:text-lg tracking-[0.35em] uppercase" style={{ color: isLightMode ? C.wine : C.mustard }}>
                    Conferência HG · 2027
                </p>

                {/* Título em pincel sobre o versículo (como no banner) */}
                <div className="relative mt-4 md:mt-6">
                    <p
                        aria-hidden
                        className="font-display text-base md:text-2xl leading-snug max-w-4xl mx-auto px-2 select-none"
                        style={{ color: C.mustard, opacity: isLightMode ? 0.55 : 0.35 }}
                    >
                        {VERSICULO}
                    </p>
                    <div className="pincelada absolute inset-0 pointer-events-none">
                        <h1
                            className="font-brush absolute inset-0 flex items-center justify-center whitespace-nowrap text-[17vw] md:text-[11rem] leading-none -rotate-6 pointer-events-none"
                            style={{
                                color: theme.brush,
                                // "spray": borda borrada, igual ao letreiro do banner
                                textShadow: `0 0 18px ${theme.brush}aa, 0 0 4px ${theme.brush}`,
                            }}
                        >
                            Enchei-vos
                        </h1>
                    </div>
                </div>
                <p className="font-display italic mt-3 text-sm md:text-base" style={{ color: theme.muted }}>Isaías 61:1-2</p>

                {/* Contagem regressiva */}
                {!started ? (
                    <div className="relative w-fit mx-auto mt-12">
                        {/* Formas do banner atrás do vidro: é o que ele refrata */}
                        <div aria-hidden className="passeio-a absolute -left-7 -top-8 md:-left-14 md:-top-10 w-24 h-24 md:w-36 md:h-36 rounded-full" style={{ background: C.mustard }} />
                        <div aria-hidden className="passeio-b absolute -right-6 -bottom-8 md:-right-12 md:-bottom-12 w-24 h-24 md:w-40 md:h-40 rounded-full" style={{ background: C.wine }} />
                        <GlassCard
                            live
                            tint={0.55}
                            blur={4}
                            optics={{ tintColor: glassTint, borderColor: C.mustard, borderAlpha: 0.4 }}
                            className="rounded-3xl md:rounded-4xl px-5 py-5 md:px-12 md:py-8 flex gap-3 md:gap-10 justify-center shadow-xl"
                            style={{ backgroundColor: glassFallback, color: isLightMode ? C.wine : C.cream }}
                        >
                            {(['days', 'hours', 'minutes', 'seconds'] as const).map((unit) => (
                                <div key={unit} className="flex flex-col items-center min-w-13 md:min-w-20">
                                    <GlassCounter
                                        follow
                                        value={timeLeft[unit]}
                                        format={{ minimumIntegerDigits: 2 }}
                                        className="font-display font-semibold text-4xl md:text-6xl"
                                    />
                                    <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold mt-1" style={{ color: isLightMode ? '#8A5514' : C.mustard }}>
                                        {{ days: 'dias', hours: 'horas', minutes: 'min', seconds: 'seg' }[unit]}
                                    </span>
                                </div>
                            ))}
                        </GlassCard>
                    </div>
                ) : (
                    <p className="font-display text-2xl md:text-3xl mt-10" style={{ color: C.mustard }}>A conferência começou!</p>
                )}

                {/* Ações */}
                <div className="relative flex flex-col items-center gap-4 mt-16 md:mt-20">
                    <div className="relative w-full sm:w-auto">
                        <span aria-hidden className="onda-botao absolute inset-0 rounded-full border-2" style={{ borderColor: C.mustard }} />
                        <GlassButton
                            asChild
                            size="xl"
                            material="tinted"
                            icon={<ArrowRight />}
                            className="w-full sm:w-auto uppercase tracking-wider text-base! shadow-lg"
                        >
                            <a href={INSCRICAO_URL} target="_blank" rel="noopener noreferrer" draggable={false} style={{ backgroundColor: C.wine, color: '#F8DDB0' }}>
                                Faça sua inscrição
                            </a>
                        </GlassButton>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        <GlassButton asChild size="lg" icon={<ShoppingBag />} iconPosition="start">
                            <Link to="/encheivos/loja" draggable={false} style={secondaryStyle}>Loja Psalms</Link>
                        </GlassButton>
                        <GlassButton asChild size="lg" icon={<UtensilsCrossed />} iconPosition="start">
                            <Link to="/encheivos/gourmet" draggable={false} style={secondaryStyle}>Cantina</Link>
                        </GlassButton>
                        <GlassButton asChild size="lg" icon={<UserCheck />} iconPosition="start">
                            <Link to="/encheivos/admin" draggable={false} style={secondaryStyle}>Acesso Staff</Link>
                        </GlassButton>
                    </div>
                </div>
            </section>

            {/* ================= PRELETORES (mosaico do banner) ================= */}
            <section className="max-w-6xl mx-auto px-6 pb-16 md:pb-24">
                <h2 className="font-display text-3xl md:text-5xl text-center mb-8 md:mb-12" style={{ color: isLightMode ? C.wine : C.cream }}>
                    Preletores
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    {[
                        <TileSpeaker p={PRELETORES[0]} />,
                        <TileRing />,
                        <TileSpeaker p={PRELETORES[1]} />,
                        <TileHourglass />,
                        <TileBowl />,
                        <TileSpeaker p={PRELETORES[2]} />,
                        <TileArc />,
                        <TileSpeaker p={PRELETORES[3]} />,
                    ].map((tile, i) => (
                        <Revelar key={i} atraso={(i % 4) * 110}>{tile}</Revelar>
                    ))}
                </div>
            </section>

            {/* ================= INSCRIÇÃO (QR CODE) ================= */}
            <section className="px-6 pb-20 md:pb-28">
                <Revelar className="max-w-3xl mx-auto">
                <div className="rounded-4xl md:rounded-[2.5rem] p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center shadow-2xl" style={{ background: C.wine }}>
                    <div className="text-center md:text-left">
                        <p className="font-display text-sm tracking-[0.3em] uppercase" style={{ color: '#F6C77B' }}>Conferência HG 2027</p>
                        <p className="font-brush text-5xl md:text-6xl mt-2 -rotate-3" style={{ color: C.mustard }}>Enchei-vos</p>
                        <p className="mt-6 text-sm md:text-base leading-relaxed" style={{ color: 'rgba(251,245,239,0.8)' }}>
                            Garanta sua vaga. Escaneie o QR Code com a câmera do celular ou toque no botão abaixo.
                        </p>
                        <GlassButton asChild size="lg" material="tinted" icon={<ExternalLink />} className="mt-6 uppercase tracking-wider">
                            <a href={INSCRICAO_URL} target="_blank" rel="noopener noreferrer" draggable={false} style={{ backgroundColor: C.mustard, color: '#45111A' }}>
                                Faça sua inscrição
                            </a>
                        </GlassButton>
                    </div>

                    <a href={INSCRICAO_URL} target="_blank" rel="noopener noreferrer" className="block mx-auto">
                        <div className="p-4 rounded-2xl" style={{ background: C.cream }}>
                            <QRCodeSVG value={INSCRICAO_URL} size={200} fgColor="#2A0B10" bgColor={C.cream} level="M" />
                        </div>
                        <p className="font-display text-center mt-3 tracking-[0.2em] uppercase text-sm" style={{ color: C.mustard }}>Faça sua inscrição</p>
                    </a>
                </div>
                </Revelar>
            </section>

            {/* ================= RODAPÉ ================= */}
            <footer className="border-t py-8 px-6 flex items-center justify-center max-w-6xl mx-auto text-sm" style={{ borderColor: theme.border, color: theme.muted }}>
                <span>© 2027 Conferência HG · Enchei-vos — IBMG</span>
            </footer>
        </div>
    );
};
