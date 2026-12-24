import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Snowflake, Gift, TreePine, Sparkles, Star, ChevronDown } from "lucide-react";

interface AberturaProps {
  onContinuar?: () => void;
}

const ICONES_FLUTUANTES = [
  { Icon: Snowflake, className: "top-4 left-3 sm:top-6 sm:left-8 text-white/35", size: 22, delay: 0, duration: 4.5 },
  { Icon: Gift, className: "bottom-4 left-4 sm:bottom-8 sm:left-12 text-amber-300/50", size: 24, delay: 0.6, duration: 5.2 },
  { Icon: TreePine, className: "top-5 right-3 sm:top-10 sm:right-10 text-emerald-300/45", size: 26, delay: 1.1, duration: 4.8 },
  { Icon: Star, className: "bottom-5 right-4 sm:bottom-10 sm:right-14 text-amber-200/55", size: 20, delay: 0.3, duration: 4.2 },
  { Icon: Sparkles, className: "top-1/2 left-2 sm:left-4 text-amber-100/40", size: 18, delay: 0.9, duration: 5.0 },
  { Icon: Snowflake, className: "top-1/3 right-2 sm:right-6 text-white/30", size: 18, delay: 1.4, duration: 4.6 },
];

export function Abertura({ onContinuar }: AberturaProps) {
  const [clicado, setClicado] = useState(false);

  const titulo = "Feliz Natal";
  const itens = ["Nosso Ano", "Nossa história", "Nossas dificuldades"];
  const mensagem =
    "Foi um ano difícil para a gente, passamos por muitas dificuldades, ganhamos coisas e perdemos coisas, mas ainda sim, permanecemos juntos";

  const handleAvancar = () => {
    if (!clicado) {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#fbbf24", "#ffffff", "#ef4444"],
      });
      setClicado(true);
    }
    onContinuar?.();
  };

  return (
    <section
      className="relative w-full min-h-screen flex flex-row justify-center items-center px-4 overflow-hidden text-stone-100 bg-[radial-gradient(circle_at_center,_#b91c1c_0%,_#7f1d1d_48%,_#450a0a_100%)]"
    >
      <motion.div
        animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-72 h-72 sm:w-[440px] sm:h-[440px] rounded-full pointer-events-none bg-[radial-gradient(circle,_rgba(251,191,36,0.22)_0%,_rgba(220,38,38,0.12)_55%,_transparent_75%)]"
      />

      {ICONES_FLUTUANTES.map(({ Icon, className, size, delay, duration }, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            y: [-10, 10, -10],
            rotate: [-4, 4, -4],
          }}
          transition={{
            opacity: { duration: 1.2, delay: 0.5 },
            y: { duration, repeat: Infinity, ease: "easeInOut", delay },
            rotate: { duration: duration * 1.2, repeat: Infinity, ease: "easeInOut", delay },
          }}
          className={`absolute pointer-events-none ${className}`}
        >
          <Icon size={size} />
        </motion.div>
      ))}

      <div className="relative z-10 flex flex-col justify-center items-center gap-4 text-center max-w-2xl">
        <h1 className="font-bold text-5xl sm:text-6xl flex overflow-hidden pb-2">
          {titulo.split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: index * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block bg-gradient-to-b from-white via-amber-100 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)]"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h1>

        <div className="flex flex-row flex-wrap justify-center gap-3 items-center text-amber-50/95 font-medium">
          {itens.map((texto, index) => (
            <motion.div
              key={texto}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.0,
                delay: 1.35 + index * 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-row gap-3 items-center"
            >
              <p>{texto}</p>
              {index < itens.length - 1 && (
                <p className="text-amber-300 text-xs">●</p>
              )}
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.3,
            delay: 3.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-center max-w-xl leading-relaxed mt-2 text-red-50/90"
        >
          {mensagem}
        </motion.p>

        {/* Botão que aparece só no final da animação */}
        {onContinuar && (
          <motion.button
            type="button"
            onClick={handleAvancar}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.0,
              delay: 4.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-300 text-red-950 font-semibold shadow-lg shadow-black/25 hover:bg-amber-200 transition-colors cursor-pointer"
          >
            <span>Continuar</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
          </motion.button>
        )}
      </div>
    </section>
  );
}