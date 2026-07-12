// Card de produto usado nas grades (Home, Catálogo, relacionados)

import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import { formatBRL, parcelaTexto, precoDe } from '../utils/format.js';

export default function ProductCard({ produto }) {
  const preco = precoDe(produto);
  const esgotado = produto.estoque <= 0;
  const temVariacoes = (produto.armazenamentos?.length || 0) > 1;

  return (
    <Link to={`/produto/${produto.id}`} className={`card ${esgotado ? 'card--esgotado' : ''}`}>
      <div className="card__media">
        <ProductImage produto={produto} tamanho="card" />
        <span className={`selo selo--${produto.condicao}`}>
          {produto.condicao === 'novo' ? 'Novo' : 'Seminovo'}
        </span>
      </div>
      <div className="card__corpo">
        <h3 className="card__nome">{produto.nome}</h3>
        <p className="card__preco">
          {temVariacoes && <span className="card__apartir">a partir de </span>}
          {formatBRL(preco)}
        </p>
        <p className="card__parcela">{parcelaTexto(preco)}</p>
        <p
          className={`card__estoque ${
            esgotado ? 'card__estoque--esgotado' : produto.estoque <= 3 ? 'card__estoque--baixo' : ''
          }`}
        >
          {esgotado ? 'Esgotado' : produto.estoque <= 3 ? 'Últimas unidades' : 'Em estoque'}
        </p>
      </div>
    </Link>
  );
}
