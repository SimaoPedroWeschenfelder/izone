// =====================================================================
// FUNDO TEMÁTICO — camada fixa ATRÁS de todo o conteúdo, com símbolos
// do universo da loja flutuando: botões △ ○ ✕ □ nas cores clássicas
// do PlayStation, gamepad no verde Xbox e itens Apple em âmbar/violeta.
//
// Ajustes rápidos:
//   - Cor de cada símbolo: campo `cor` na lista ITENS abaixo.
//   - Intensidade geral (opacidade/brilho): .bg-tema__simbolo no CSS.
//   - Quantidade: adicione/remova itens em ITENS.
// =====================================================================

const S = {
  triangulo: <polygon points="32 10 56 52 8 52" />,
  circulo: <circle cx="32" cy="32" r="22" />,
  xis: (
    <>
      <line x1="14" y1="14" x2="50" y2="50" />
      <line x1="50" y1="14" x2="14" y2="50" />
    </>
  ),
  quadrado: <rect x="12" y="12" width="40" height="40" rx="4" />,
  gamepad: (
    <>
      <path d="M14 44c-4-2-6-6-4-11l4-9c2-4 6-6 10-6h16c4 0 8 2 10 6l4 9c2 5 0 9-4 11-3 1.5-7 .5-9-2l-3-4H26l-3 4c-2 2.5-6 3.5-9 2Z" />
      <line x1="22" y1="27" x2="22" y2="35" />
      <line x1="18" y1="31" x2="26" y2="31" />
      <circle cx="43" cy="29" r="1.8" />
      <circle cx="43" cy="35" r="1.8" />
    </>
  ),
  celular: (
    <>
      <rect x="20" y="8" width="24" height="48" rx="5" />
      <line x1="28" y1="50" x2="36" y2="50" />
    </>
  ),
  maca: (
    <>
      <path d="M32 20c-3-4-8-5-12-3-6 3-8 11-5 19 3 9 9 15 14 14 1-.3 2-.3 3 0 5 1 11-5 14-14 3-8 1-16-5-19-4-2-9-1-12 3-1 1-2 1-3 0" transform="translate(1 2)" />
      <path d="M33 18c0-4 3-7 7-8 0 4-3 7-7 8Z" />
    </>
  ),
  fone: (
    <>
      <path d="M14 36a18 18 0 0 1 36 0" />
      <rect x="10" y="36" width="9" height="15" rx="4" />
      <rect x="45" y="36" width="9" height="15" rx="4" />
    </>
  ),
};

// Cores clássicas dos botões PlayStation + verde Xbox + paleta Apple
const CORES = {
  psTriangulo: '#2ecc9a', // verde-água do △
  psCirculo: '#ff5f57',   // vermelho do ○
  psXis: '#4f8dff',       // azul do ✕
  psQuadrado: '#ff6ec7',  // rosa do □
  xbox: '#3fb950',        // verde Xbox
  ambar: '#f2a63e',       // Apple: âmbar
  violeta: '#8b5cf6',     // Apple: violeta
  ciano: '#22c8e5',       // fone: ciano
};

const ITENS = [
  { s: 'triangulo', cor: CORES.psTriangulo, top: '12%', left: '5%',  tam: 60, dur: 22, del: 0 },
  { s: 'circulo',   cor: CORES.psCirculo,   top: '68%', left: '9%',  tam: 50, dur: 26, del: -6 },
  { s: 'xis',       cor: CORES.psXis,       top: '38%', left: '3%',  tam: 40, dur: 20, del: -12 },
  { s: 'quadrado',  cor: CORES.psQuadrado,  top: '86%', left: '20%', tam: 46, dur: 24, del: -3 },
  { s: 'gamepad',   cor: CORES.xbox,        top: '22%', left: '89%', tam: 70, dur: 28, del: -9 },
  { s: 'xis',       cor: CORES.psXis,       top: '58%', left: '93%', tam: 44, dur: 22, del: -15 },
  { s: 'circulo',   cor: CORES.psCirculo,   top: '82%', left: '87%', tam: 38, dur: 19, del: -4 },
  { s: 'maca',      cor: CORES.ambar,       top: '8%',  left: '72%', tam: 54, dur: 30, del: -18 },
  { s: 'celular',   cor: CORES.violeta,     top: '48%', left: '95%', tam: 50, dur: 24, del: -2 },
  { s: 'maca',      cor: CORES.ambar,       top: '74%', left: '2%',  tam: 42, dur: 26, del: -20 },
  { s: 'fone',      cor: CORES.ciano,       top: '90%', left: '58%', tam: 48, dur: 22, del: -8 },
  { s: 'triangulo', cor: CORES.psTriangulo, top: '30%', left: '80%', tam: 34, dur: 20, del: -11 },
  { s: 'gamepad',   cor: CORES.xbox,        top: '5%',  left: '30%', tam: 50, dur: 26, del: -14 },
  { s: 'quadrado',  cor: CORES.psQuadrado,  top: '55%', left: '14%', tam: 32, dur: 18, del: -17 },
  { s: 'circulo',   cor: CORES.psTriangulo, top: '15%', left: '52%', tam: 30, dur: 24, del: -5 },
  { s: 'xis',       cor: CORES.psCirculo,   top: '94%', left: '38%', tam: 36, dur: 21, del: -10 },
  { s: 'celular',   cor: CORES.violeta,     top: '40%', left: '45%', tam: 34, dur: 27, del: -13 },
  { s: 'quadrado',  cor: CORES.psXis,       top: '70%', left: '75%', tam: 30, dur: 23, del: -7 },
];

export default function BgTema() {
  return (
    <div className="bg-tema" aria-hidden="true">
      {ITENS.map((it, i) => (
        <svg
          key={i}
          className="bg-tema__simbolo"
          style={{
            top: it.top,
            left: it.left,
            width: it.tam,
            height: it.tam,
            color: it.cor,
            animationDuration: `${it.dur}s`,
            animationDelay: `${it.del}s`,
          }}
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {S[it.s]}
        </svg>
      ))}
    </div>
  );
}
