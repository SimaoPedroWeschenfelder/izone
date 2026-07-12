// Grade responsiva de produtos

import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ produtos, vazioMensagem = 'Nenhum produto encontrado com esses filtros.' }) {
  if (!produtos.length) {
    return (
      <div className="grade-vazia">
        <p>{vazioMensagem}</p>
      </div>
    );
  }
  return (
    <div className="grade">
      {produtos.map((p) => (
        <ProductCard key={p.id} produto={p} />
      ))}
    </div>
  );
}
