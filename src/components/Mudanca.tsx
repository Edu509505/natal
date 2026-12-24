import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronDown, Home } from "lucide-react";

interface MudancaProps {
  onContinuar?: () => void;
  titulo?: string;
  labelCasaAntiga?: string;
  labelTrajeto?: string;
  labelCasaNova?: string;
}

function CasaCoracao({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 24 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col items-center ${className}`}
    >
      <div className="absolute -inset-3 rounded-full bg-amber-300/15 blur-xl pointer-events-none" />
      <svg
        viewBox="0 0 120 120"
        className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
        fill="none"
      >
        {/* Telhado */}
        <path
          d="M16 54 L60 16 L104 54"
          stroke="#fde68a"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#7f1d1d"
        />
        {/* Corpo da casa */}
        <rect
          x="28"
          y="54"
          width="64"
          height="50"
          rx="8"
          fill="#450a0a"
          stroke="#fef3c7"
          strokeWidth="4"
        />
        {/* Coração */}
        <path
          d="M60 92 C60 92 42 80 42 69 C42 63.5 46.5 60 51.5 60 C55.2 60 58.3 62.1 60 65.2 C61.7 62.1 64.8 60 68.5 60 C73.5 60 78 63.5 78 69 C78 80 60 92 60 92 Z"
          fill="#fbbf24"
          stroke="#fef3c7"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

export function Mudanca({
  onContinuar,
  titulo = "TIVEMOS UMA MUDANÇA",
  labelCasaAntiga = "Mesmo com esse estress",
  labelTrajeto = "Mudança",
  labelCasaNova = "Ainda permanecemos juntos",
}: MudancaProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const pathLength = useTransform(smoothProgress, [0.05, 0.92], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-20 px-4 bg-[#450a0a] text-stone-100 overflow-hidden"
    >
      <div className="max-w-xl mx-auto flex flex-col items-center">
        {/* Título de abertura do bloco */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl sm:text-3xl font-bold tracking-wider text-center text-amber-200 uppercase mb-12"
        >
          {titulo}
        </motion.h2>

        {/* Área do trajeto com casas e linha pontilhada animada no scroll */}
        <div className="relative w-full min-h-[640px] flex flex-col justify-between">
          {/* SVG da curva pontilhada atrás dos textos */}
          <svg
            viewBox="0 0 360 640"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
          >
            {/* Trilha fantasma de referência */}
            <path
              d="M 88 76 C 250 96, 332 190, 318 320 C 304 455, 76 435, 76 525 C 76 565, 130 582, 180 586"
              stroke="rgba(254, 243, 199, 0.14)"
              strokeWidth="4"
              strokeDasharray="10 12"
              strokeLinecap="round"
            />
            {/* Linha pontilhada desenhando conforme o scroll */}
            <motion.path
              d="M 88 76 C 250 96, 332 190, 318 320 C 304 455, 76 435, 76 525 C 76 565, 130 582, 180 586"
              stroke="#fbbf24"
              strokeWidth="4.5"
              strokeDasharray="10 12"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>

          {/* Etapa 1: Primeira casa + "Mesmo com esse estress" */}
          <div className="relative z-10 flex items-center gap-4 sm:gap-6 pl-2 sm:pl-6">
            <CasaCoracao />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg font-medium text-amber-50 max-w-[200px]"
            >
              {labelCasaAntiga}
            </motion.p>
          </div>

          {/* Etapa 2: Texto do meio da curva */}
          <div className="relative z-10 flex justify-end pr-6 sm:pr-10 my-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/80 border border-amber-300/30 text-amber-200 text-sm sm:text-base font-medium shadow-md"
            >
              <Home className="w-4 h-4 text-amber-300" />
              {labelTrajeto}
            </motion.span>
          </div>

          {/* Etapa 3: Texto antes da casa final + segunda casa */}
          <div className="relative z-10 flex flex-col items-center gap-3 pt-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg font-medium text-amber-50 text-center"
            >
              {labelCasaNova}
            </motion.p>
            <CasaCoracao />
          </div>
        </div>

        {/* Botão para liberar o próximo componente */}
        {onContinuar && (
          <motion.button
            type="button"
            onClick={onContinuar}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-14 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-300 text-red-950 font-semibold shadow-lg shadow-black/30 hover:bg-amber-200 transition-colors cursor-pointer"
          >
            <span>Quer mais?</span>
            <ChevronDown className="w-4 h-4" />
          </motion.button>
        )}
      </div>
    </section>
  );
}