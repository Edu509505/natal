import { useRef, useState } from "react";
import { Abertura } from "./components/Abertura";
import { Mudanca } from "./components/Mudanca";
import { Polaroides, type FotoPolaroid } from "./components/Polaroides";
import foto01 from "./assets/fotos/01.jpg";
import foto02 from "./assets/fotos/02.jpg";
import foto03 from "./assets/fotos/03.webp";
import foto04 from "./assets/fotos/04.jpg";
import foto05 from "./assets/fotos/05.png";
import foto06 from "./assets/fotos/06.jpg";
import foto07 from "./assets/fotos/07.webp";
import foto08 from "./assets/fotos/08.jpg";
import foto09 from "./assets/fotos/09.jpg";
import foto10 from "./assets/fotos/10.jpg";
import foto11 from "./assets/fotos/11.jpeg";
import foto12 from "./assets/fotos/12.jpg";
import { Versoes } from "./components/Versoes";

import { Encerramento, type CenaEncerramento } from "./components/Encerramento";

const CENAS_FINAIS: CenaEncerramento[] = [
  { id: "c1", src: foto08, mensagem: "Mesmo com tantas dificuldades" },
  { id: "c2", src: foto09, mensagem: "Mesmo com tantas mudanças" },
  { id: "c3", src: foto10, mensagem: "Mesmo com tantas difuldades" },
  { id: "c4", src: foto11, mensagem: "Sempre nos mantemos assim" },
  { id: "c5", src: foto12, mensagem: "Juntos" },
];

const FOTOS_POLAROIDE: FotoPolaroid[] = [
  { id: 1, src: foto01, legenda: "Ela linda como sempre", data: "2026" },
  { id: 2, src: foto02, legenda: "Eu e você", data: "2026" },
  { id: 3, src: foto03, legenda: "Você e Elly", data: "2026" },
  { id: 4, src: foto04, legenda: "Parceria de todo dia", data: "2026" },
];

const FOTOS_3_VERSOES: FotoPolaroid[] = [
  { id: "v1", src: foto05, legenda: "Versão 1", data: "2026" },
  { id: "v2", src: foto06, legenda: "Versão 2", data: "2026" },
  { id: "v3", src: foto07, legenda: "Versão 3", data: "2026" },
];

export function App() {
  const [etapa, setEtapa] = useState(1);

  const mudancaRef = useRef<HTMLDivElement>(null);
  const polaroidesRef = useRef<HTMLDivElement>(null);
  const versoesRef = useRef<HTMLDivElement>(null);
  const proximaRef = useRef<HTMLDivElement>(null);
  const encerramento = useRef<HTMLDivElement>(null);

  const liberarEtapa = (
    proximaEtapa: number,
    ref: React.RefObject<HTMLDivElement | null>,
  ) => {
    setEtapa((atual) => Math.max(atual, proximaEtapa));

    requestAnimationFrame(() => {
      setTimeout(() => {
        ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 140);
    });
  };

  return (
    <main className="min-h-screen bg-[#450a0a] text-stone-100">
      <Abertura onContinuar={() => liberarEtapa(2, mudancaRef)} />

      {etapa >= 2 && (
        <div ref={mudancaRef}>
          <Mudanca onContinuar={() => liberarEtapa(3, polaroidesRef)} />
        </div>
      )}

      {etapa >= 3 && (
        <div ref={polaroidesRef}>
          <Polaroides
            fotos={FOTOS_POLAROIDE}
            onContinuar={() => liberarEtapa(4, versoesRef)}
          />
        </div>
      )}

      {etapa >= 4 && (
        <div ref={versoesRef}>
          <Versoes
            fotos={FOTOS_3_VERSOES}
            onContinuar={() => liberarEtapa(5, encerramento)}
          />
        </div>
      )}

      {etapa >= 5 && (
        <div ref={encerramento}>
          <Encerramento
            cenas={CENAS_FINAIS}
            onVoltarTopo={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />
        </div>
      )}
    </main>
  );
}

export default App;
