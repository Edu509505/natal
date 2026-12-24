import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import type { FotoPolaroid } from "./Polaroides";

export interface CenaEncerramento {
  id: string | number;
  src: string;
  mensagem: string;
  alt?: string;
}

interface EncerramentoProps {
  cenas?: CenaEncerramento[];
  fotosFallback?: FotoPolaroid[];
  onVoltarTopo?: () => void;
}

const MENSAGENS_PADRAO = [
  "Mesmo com tantas dificuldades",
  "Mesmo com tantas mudanças",
  "Mesmo com tantas difuldades",
  "Sempre nos mantemos assim",
  "Juntos",
];

const TEXTO_FOOTER =
  'Eu te amo muito, você é o meu "menos no menos" e o meu "mais no mais", podemos estar passando dificuldade, mas temos um ao outro, é mais um natal de milhões e quero que continue assim';

interface CenaFullscreenProps {
  cena: CenaEncerramento;
  index: number;
  total: number;
  progress: ReturnType<typeof useSpring>;
}

function CenaFullscreen({
  cena,
  index,
  total,
  progress,
}: CenaFullscreenProps) {
  const faixa = 1 / total;
  const inicio = Math.max(0, index * faixa - faixa * 0.06);
  const entradaFim = index * faixa + faixa * 0.2;
  const saidaInicio = (index + 1) * faixa - faixa * 0.2;
  const fim = Math.min(
    1,
    (index + 1) * faixa + (index === total - 1 ? 0 : faixa * 0.06),
  );
  const ehUltima = index === total - 1;

  const scale = useTransform(
    progress,
    [inicio, entradaFim, saidaInicio, fim],
    [1.06, 1.0, 1.0, ehUltima ? 1.02 : 0.97],
  );

  // Mantém a cena bem legível durante a janela de cada foto
  const opacity = useTransform(
    progress,
    [inicio, entradaFim, saidaInicio, fim],
    ehUltima ? [0.15, 1, 1, 1] : [0, 1, 1, 0],
  );

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none bg-black"
    >
      <motion.img
        src={cena.src}
        alt={cena.alt ?? cena.mensagem}
        style={{ scale }}
        className="w-full h-full object-cover"
      />

      {/* Camada escura uniforme + vinheta para leitura garantida */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/55" />

      {/* Mensagem centralizada SEMPRE visível na frente da foto */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-3xl rounded-2xl bg-black/45 backdrop-blur-[2px] border border-amber-200/25 px-6 py-5 shadow-[0_12px_40px_rgba(0,0,0,0.75)]">
          <span className="block text-[11px] uppercase tracking-[0.28em] text-amber-300/90 mb-2">
            0{index + 1} / 0{total}
          </span>
          <p className="text-2xl sm:text-5xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]">
            {cena.mensagem}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function Encerramento({
  cenas,
  fotosFallback = [],
  onVoltarTopo,
}: EncerramentoProps) {
  const trilhoRef = useRef<HTMLDivElement>(null);
  const confeteFinalRef = useRef(false);

  const cenasResolvidas: CenaEncerramento[] =
    cenas && cenas.length > 0
      ? cenas
      : MENSAGENS_PADRAO.map((mensagem, index) => {
          const foto = fotosFallback[index % Math.max(fotosFallback.length, 1)];
          return {
            id: foto?.id ?? index,
            src: foto?.src ?? "",
            mensagem,
            alt: foto?.legenda ?? mensagem,
          };
        }).filter((c) => Boolean(c.src));

  const { scrollYProgress } = useScroll({
    target: trilhoRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.001,
  });

  const dispararConfeteNatal = () => {
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.65 },
      colors: ["#fbbf24", "#ffffff", "#ef4444"],
    });
  };

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest >= 0.96 && !confeteFinalRef.current) {
      confeteFinalRef.current = true;
      dispararConfeteNatal();
    }
  });

  return (
    <section className="relative w-full bg-[#450a0a] text-stone-100">
      <div
        ref={trilhoRef}
        style={{ height: `${Math.max(cenasResolvidas.length, 1) * 95}vh` }}
        className="relative w-full"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {cenasResolvidas.map((cena, index) => (
            <CenaFullscreen
              key={cena.id}
              cena={cena}
              index={index}
              total={cenasResolvidas.length}
              progress={smoothProgress}
            />
          ))}
        </div>
      </div>

      {/* Footer padrão de encerramento */}
      <footer className="relative z-10 border-t border-amber-300/20 bg-red-950/90 px-6 py-20 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 text-amber-300 text-xs uppercase tracking-[0.25em]">
            <Sparkles className="w-4 h-4" />
            <span>Feliz Natal</span>
            <Sparkles className="w-4 h-4" />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-2xl leading-relaxed text-amber-50 font-medium"
          >
            {TEXTO_FOOTER}
          </motion.p>

          <div className="pt-2 inline-flex items-center gap-2 text-2xl sm:text-3xl font-bold text-amber-300">
            <span>Eu te amo</span>
            <Heart className="w-6 h-6 fill-amber-300 text-amber-300" />
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={dispararConfeteNatal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-300 text-red-950 font-semibold shadow-md hover:bg-amber-200 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Soltar confete</span>
            </button>

            {onVoltarTopo && (
              <button
                type="button"
                onClick={onVoltarTopo}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-900/70 border border-amber-300/35 text-amber-100 font-medium hover:bg-red-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Rever do início</span>
              </button>
            )}
          </div>
        </div>
      </footer>
    </section>
  );
}