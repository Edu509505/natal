import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import confetti from "canvas-confetti";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
  Heart,
  Snowflake,
} from "lucide-react";
import type { FotoPolaroid } from "./Polaroides";

interface VersoesProps {
  fotos?: FotoPolaroid[];
  onContinuar?: () => void;
}

const MENSAGEM_ABERTURA = "Esse ano tivemos 3 versões suas";
const MENSAGEM_ENCERRAMENTO =
  "Eu vi cada versão sua, pude contemplar tamanha beleza, simplesmente a diversidade em pessoa, tudo em você é lindo, e você faz questão de fazer eu acompanhar e participar de cada processo";

const ESTILO_BARALHO = [
  { rotate: -6, x: -14, y: 8 },
  { rotate: 2.5, x: 4, y: 2 },
  { rotate: 6.5, x: 14, y: -6 },
];

const ENFEITES_CARTA = [
  {
    Icon: Sparkles,
    className: "-top-4 -left-3 text-amber-300/75",
    size: 22,
    delay: 0,
    duration: 4.5,
  },
  {
    Icon: Star,
    className: "-top-4 right-2 text-amber-200/75",
    size: 22,
    delay: 0.4,
    duration: 4.3,
  },
  {
    Icon: Snowflake,
    className: "bottom-12 -left-4 text-white/55",
    size: 20,
    delay: 1.0,
    duration: 5.1,
  },
  {
    Icon: Heart,
    className: "-bottom-3 right-5 text-red-400/75",
    size: 20,
    delay: 0.7,
    duration: 4.8,
  },
];

interface SlideRetoProps {
  foto: FotoPolaroid;
  index: number;
  total: number;
  progress: ReturnType<typeof useSpring>;
}

function SlideReto({ foto, index, total, progress }: SlideRetoProps) {
  const faixa = 1 / total;
  const inicio = index * faixa;
  const pico = inicio + faixa * 0.48;
  const fim = (index + 1) * faixa;
  const ehUltima = index === total - 1;

  const x = useTransform(
    progress,
    [inicio, pico, fim],
    ["100vw", "0vw", ehUltima ? "-25vw" : "-100vw"],
  );

  const opacity = useTransform(
    progress,
    [inicio, inicio + faixa * 0.12, fim - faixa * 0.12, fim],
    [0, 1, 1, 0],
  );

  return (
    <motion.div
      style={{ x, opacity }}
      className="absolute inset-0 w-screen h-screen overflow-hidden pointer-events-none bg-black"
    >
      <img
        src={foto.src}
        alt={foto.legenda}
        className="w-full h-full object-cover"
      />
    </motion.div>
  );
}

export function Versoes({ fotos = [], onContinuar }: VersoesProps) {
  const tresFotos = fotos.slice(0, 3);
  const trilhoRef = useRef<HTMLDivElement>(null);
  const confeteRef = useRef(false);

  const [cartaAtual, setCartaAtual] = useState(0);
  const [direcaoCarta, setDirecaoCarta] = useState<1 | -1>(1);
  const [liberouFinal, setLiberouFinal] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trilhoRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.001,
  });

  const dispararConfete = () => {
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.72 },
      colors: ["#fbbf24", "#ffffff", "#ef4444"],
    });
  };

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest >= 0.96 && !confeteRef.current) {
      confeteRef.current = true;
      setLiberouFinal(true);
      dispararConfete();
    }
  });

  const irParaCarta = (proximoIndex: number, dir: 1 | -1) => {
    if (tresFotos.length === 0) return;
    const clamped = Math.max(0, Math.min(proximoIndex, tresFotos.length - 1));
    setDirecaoCarta(dir);
    setCartaAtual(clamped);

    if (clamped === tresFotos.length - 1) {
      setLiberouFinal(true);
      if (!confeteRef.current) {
        confeteRef.current = true;
        dispararConfete();
      }
    }
  };

  const cartaAtiva = tresFotos[cartaAtual];

  return (
    <section className="relative w-full bg-[#450a0a] text-stone-100">
      {/* Mensagem de abertura */}
      <div className="relative z-10 pt-24 pb-12 px-4 max-w-2xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl sm:text-4xl font-bold leading-tight bg-gradient-to-b from-white via-amber-100 to-amber-300 bg-clip-text text-transparent"
        >
          {MENSAGEM_ABERTURA}
        </motion.h2>
      </div>

      {/* Trilho fullscreen reto (sem diagonal, sem moldura e sem ícones) */}
      <div
        ref={trilhoRef}
        style={{ height: `${Math.max(tresFotos.length, 1) * 105}vh` }}
        className="relative w-full"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {tresFotos.map((foto, index) => (
            <SlideReto
              key={foto.id}
              foto={foto}
              index={index}
              total={tresFotos.length}
              progress={smoothProgress}
            />
          ))}
        </div>
      </div>

      {/* Deck de polaroides como cartas de baralho (uma por vez) */}
      {tresFotos.length > 0 && cartaAtiva && (
        <div className="relative z-10 pt-24 pb-12 px-4 max-w-md mx-auto flex flex-col items-center">
          <div className="relative w-full max-w-[330px] flex items-center justify-center">
            {/* Cartas de fundo sugerindo o baralho */}
            {tresFotos.map((foto, idx) => {
              if (idx === cartaAtual) return null;
              const estilo = ESTILO_BARALHO[idx % ESTILO_BARALHO.length];
              const estaAtras = idx < cartaAtual;
              return (
                <div
                  key={`fundo-${foto.id}`}
                  style={{
                    transform: `translate(${estilo.x}px, ${estilo.y}px) rotate(${estilo.rotate}deg)`,
                  }}
                  className={`absolute inset-0 rounded-sm bg-stone-200/90 border border-amber-100/40 shadow-xl pointer-events-none transition-opacity duration-300 ${
                    estaAtras ? "opacity-35" : "opacity-65"
                  }`}
                />
              );
            })}

            {/* Enfeites ao redor do baralho */}
            {ENFEITES_CARTA.map(
              ({ Icon, className, size, delay, duration }, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [-7, 8, -7], rotate: [-4, 4, -4] }}
                  transition={{
                    y: { duration, repeat: Infinity, ease: "easeInOut", delay },
                    rotate: {
                      duration: duration * 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay,
                    },
                  }}
                  className={`absolute z-30 pointer-events-none ${className}`}
                >
                  <Icon size={size} />
                </motion.div>
              ),
            )}

            {/* Carta ativa */}
            <div className="relative z-20 w-full">
              <AnimatePresence mode="wait" custom={direcaoCarta}>
                <motion.figure
                  key={cartaAtiva.id}
                  onClick={() => {
                    if (cartaAtual < tresFotos.length - 1) {
                      irParaCarta(cartaAtual + 1, 1);
                    } else {
                      setLiberouFinal(true);
                      dispararConfete();
                    }
                  }}
                  initial={{
                    opacity: 0,
                    x: direcaoCarta * 130,
                    rotate: direcaoCarta * 10,
                    scale: 0.94,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    rotate:
                      ESTILO_BARALHO[cartaAtual % ESTILO_BARALHO.length]
                        .rotate * 0.45,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    x: direcaoCarta * -130,
                    rotate: direcaoCarta * -12,
                    scale: 0.94,
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-stone-100 text-stone-900 p-3.5 pb-6 rounded-sm shadow-[0_24px_60px_rgba(0,0,0,0.65)] border border-amber-100/50 cursor-pointer select-none"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-stone-900">
                    <img
                      src={cartaAtiva.src}
                      alt={cartaAtiva.legenda}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <figcaption className="mt-4 px-1 flex items-baseline justify-between gap-3">
                    <span className="font-medium text-base leading-snug text-stone-800">
                      {cartaAtiva.legenda}
                    </span>
                    <span className="text-xs font-semibold text-red-800/85 shrink-0">
                      {cartaAtual + 1}/{tresFotos.length}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          {/* Controles do baralho */}
          <div className="mt-7 flex items-center gap-4">
            <button
              type="button"
              onClick={() => irParaCarta(cartaAtual - 1, -1)}
              disabled={cartaAtual === 0}
              className="p-2.5 rounded-full bg-red-950/80 border border-amber-300/35 text-amber-200 disabled:opacity-35 hover:bg-red-900 transition-colors cursor-pointer disabled:cursor-not-allowed"
              aria-label="Carta anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {tresFotos.map((foto, idx) => (
                <button
                  key={`dot-${foto.id}`}
                  type="button"
                  onClick={() => irParaCarta(idx, idx >= cartaAtual ? 1 : -1)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === cartaAtual
                      ? "w-7 bg-amber-300"
                      : "w-2.5 bg-amber-100/35 hover:bg-amber-100/60"
                  }`}
                  aria-label={`Ver carta ${idx + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                if (cartaAtual < tresFotos.length - 1) {
                  irParaCarta(cartaAtual + 1, 1);
                } else {
                  setLiberouFinal(true);
                  dispararConfete();
                }
              }}
              disabled={cartaAtual === tresFotos.length - 1}
              className="p-2.5 rounded-full bg-red-950/80 border border-amber-300/35 text-amber-200 disabled:opacity-35 hover:bg-red-900 transition-colors cursor-pointer disabled:cursor-not-allowed"
              aria-label="Próxima carta"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Mensagem final + botão de continuar */}
      <div className="relative z-10 pt-8 pb-24 px-4 max-w-xl mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          onViewportEnter={() => setLiberouFinal(true)}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-xl leading-relaxed text-amber-50/95"
        >
          {MENSAGEM_ENCERRAMENTO}
        </motion.p>

        {onContinuar && (
          <motion.button
            type="button"
            onClick={() => {
              dispararConfete();
              onContinuar();
            }}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={
              liberouFinal
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 18, scale: 0.96 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            disabled={!liberouFinal}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className={`mt-12 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-300 text-red-950 font-semibold shadow-lg shadow-black/30 hover:bg-amber-200 transition-colors cursor-pointer ${
              liberouFinal ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <span>Continuar</span>
            <ChevronDown className="w-4 h-4" />
          </motion.button>
        )}
      </div>
    </section>
  );
}
