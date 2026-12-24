import { useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ChevronDown,
  Snowflake,
  Sparkles,
  Star,
  Gift,
  Heart,
} from "lucide-react";
import foto01 from "../assets/fotos/01.jpg"
import foto02 from "../assets/fotos/02.jpg"
import foto03 from "../assets/fotos/03.webp"
import foto04 from "../assets/fotos/04.jpg"

export interface FotoPolaroid {
  id: string | number;
  src: string;
  legenda: string;
  data?: string;
}

interface PolaroidesProps {
  fotos?: FotoPolaroid[];
  titulo?: string;
  onContinuar?: () => void;
}

const FOTOS_PADRAO: FotoPolaroid[] = [
  { id: 1, src:  foto01,  legenda: "Praia em Santos", data: "2026" },
  { id: 2, src:  foto02, legenda: "Nossa casa nova", data: "2026" },
  { id: 3, src:  foto03,  legenda: "Com a Elly no sofá", data: "2026" },
  { id: 4, src:  foto04, legenda: "Parceria de todo dia", data: "2026" },
];

const ROTACOES = [-2.5, 2.2, -1.8, 2.8, -2.0];

const ENFEITES_POR_FOTO = [
  [
    { Icon: Snowflake, className: "-top-4 -left-3 text-white/55", size: 22, delay: 0, duration: 4.4 },
    { Icon: Sparkles, className: "top-1/3 -right-4 text-amber-300/65", size: 20, delay: 0.7, duration: 5.0 },
    { Icon: Heart, className: "-bottom-3 right-4 text-red-400/70", size: 20, delay: 1.1, duration: 4.6 },
  ],
  [
    { Icon: Star, className: "-top-4 right-2 text-amber-200/70", size: 22, delay: 0.3, duration: 4.2 },
    { Icon: Gift, className: "bottom-8 -left-4 text-amber-300/65", size: 24, delay: 0.9, duration: 5.2 },
    { Icon: Snowflake, className: "-bottom-3 right-6 text-white/50", size: 20, delay: 0.5, duration: 4.8 },
  ],
];

export function Polaroides({
  fotos = FOTOS_PADRAO,
  titulo = "NOSSAS MEMÓRIAS",
  onContinuar,
}: PolaroidesProps) {
  const [liberouBotao, setLiberouBotao] = useState(false);
  const confeteDisparadoRef = useRef(false);

  const dispararConfete = () => {
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.72 },
      colors: ["#fbbf24", "#ffffff", "#ef4444"],
    });
  };

  const handleUltimaFotoVisivel = () => {
    if (confeteDisparadoRef.current) return;
    confeteDisparadoRef.current = true;
    setLiberouBotao(true);
    dispararConfete();
  };

  return (
    <section className="relative w-full py-24 px-4 bg-[#450a0a] text-stone-100 overflow-hidden">
      {/* Glow central suave */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-[460px] sm:h-[460px] rounded-full pointer-events-none bg-[radial-gradient(circle,_rgba(251,191,36,0.16)_0%,_rgba(220,38,38,0.08)_55%,_transparent_75%)]" />

      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl sm:text-3xl font-bold tracking-wider text-center text-amber-200 uppercase mb-16"
        >
          {titulo}
        </motion.h2>

        <div className="w-full flex flex-col items-center gap-20">
          {fotos.map((foto, index) => {
            const rotacao = ROTACOES[index % ROTACOES.length];
            const enfeites = ENFEITES_POR_FOTO[index % ENFEITES_POR_FOTO.length];
            const ehUltima = index === fotos.length - 1;

            return (
              <motion.div
                key={foto.id}
                initial={{ opacity: 0, y: 64, rotate: rotacao * 1.8 }}
                whileInView={{ opacity: 1, y: 0, rotate: rotacao }}
                viewport={{ once: true, amount: 0.35 }}
                onViewportEnter={ehUltima ? handleUltimaFotoVisivel : undefined}
                transition={{
                  duration: 1.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ scale: 1.02, rotate: 0 }}
                className="relative w-full max-w-[330px]"
              >
                {/* Enfeites de ícone flutuando ao redor da polaroid */}
                {enfeites.map(({ Icon, className, size, delay, duration }, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [-8, 9, -8],
                      rotate: [-5, 5, -5],
                    }}
                    transition={{
                      y: { duration, repeat: Infinity, ease: "easeInOut", delay },
                      rotate: {
                        duration: duration * 1.25,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay,
                      },
                    }}
                    className={`absolute z-20 pointer-events-none ${className}`}
                  >
                    <Icon size={size} />
                  </motion.div>
                ))}

                {/* Moldura Polaroid */}
                <figure className="bg-stone-100 text-stone-900 p-3.5 pb-6 rounded-sm shadow-[0_20px_45px_rgba(0,0,0,0.55)] border border-amber-100/40">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-stone-900">
                    <img
                      src={foto.src}
                      alt={foto.legenda}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <figcaption className="mt-4 px-1 flex items-baseline justify-between gap-3">
                    <span className="font-medium text-base leading-snug text-stone-800">
                      {foto.legenda}
                    </span>
                    {foto.data && (
                      <span className="text-xs font-semibold text-red-800/80 shrink-0">
                        {foto.data}
                      </span>
                    )}
                  </figcaption>
                </figure>
              </motion.div>
            );
          })}
        </div>

        {onContinuar && (
          <motion.button
            type="button"
            onClick={() => {
              dispararConfete();
              onContinuar();
            }}
            initial={false}
            animate={
              liberouBotao
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 18, scale: 0.96 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            disabled={!liberouBotao}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className={`mt-20 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-300 text-red-950 font-semibold shadow-lg shadow-black/30 hover:bg-amber-200 transition-colors cursor-pointer ${
              liberouBotao ? "pointer-events-auto" : "pointer-events-none"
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