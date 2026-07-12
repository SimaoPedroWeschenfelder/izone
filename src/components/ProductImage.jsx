// Imagem de produto: mostra a foto real quando existir
// (imagem / imagens / imagensPorCor — ver src/utils/galeria.js),
// senão gera um placeholder elegante com ícone da categoria.
// A prop `src` permite forçar uma foto específica (usada na galeria).

import { galeriaDoProduto } from '../utils/galeria.js';

const ICONES = {
  iphone: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <rect x="19" y="6" width="26" height="52" rx="6" />
      <line x1="27" y1="12" x2="37" y2="12" />
      <line x1="28" y1="52" x2="36" y2="52" />
    </svg>
  ),
  playstation: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 42c-4-2-6-6-4-11l4-9c2-4 6-6 10-6h16c4 0 8 2 10 6l4 9c2 5 0 9-4 11-3 1.5-7 .5-9-2l-3-4H26l-3 4c-2 2.5-6 3.5-9 2Z" />
      <line x1="22" y1="26" x2="22" y2="34" />
      <line x1="18" y1="30" x2="26" y2="30" />
      <circle cx="43" cy="28" r="1.6" fill="currentColor" />
      <circle cx="43" cy="34" r="1.6" fill="currentColor" />
    </svg>
  ),
  xbox: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 42c-4-2-6-6-4-11l4-9c2-4 6-6 10-6h16c4 0 8 2 10 6l4 9c2 5 0 9-4 11-3 1.5-7 .5-9-2l-3-4H26l-3 4c-2 2.5-6 3.5-9 2Z" />
      <line x1="22" y1="26" x2="22" y2="34" />
      <line x1="18" y1="30" x2="26" y2="30" />
      <circle cx="43" cy="28" r="1.6" fill="currentColor" />
      <circle cx="43" cy="34" r="1.6" fill="currentColor" />
    </svg>
  ),
  acessorios: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 34a18 18 0 0 1 36 0" />
      <rect x="10" y="34" width="9" height="16" rx="4" />
      <rect x="45" y="34" width="9" height="16" rx="4" />
    </svg>
  ),
};

export default function ProductImage({ produto, tamanho = 'card', src = null }) {
  const foto = src || galeriaDoProduto(produto)[0];
  if (foto) {
    return (
      <img
        className={`prod-img prod-img--${tamanho}`}
        src={foto}
        alt={produto.nome}
        loading="lazy"
      />
    );
  }
  return (
    <div
      className={`prod-placeholder prod-placeholder--${produto.categoria} prod-img--${tamanho}`}
      role="img"
      aria-label={produto.nome}
    >
      <span className="prod-placeholder__icone">
        {ICONES[produto.categoria] || ICONES.acessorios}
      </span>
    </div>
  );
}
