// =====================================================================
// CARRINHO — lista de itens com quantidade editável, subtotal e
// botão para finalizar (leva ao checkout DO SITE).
// =====================================================================

import { Link, useNavigate } from 'react-router-dom';
import { useCarrinho } from '../context/CartContext.jsx';
import { useProdutos } from '../context/ProductContext.jsx';
import ProductImage from '../components/ProductImage.jsx';
import { formatBRL, parcelaTexto, gbTexto } from '../utils/format.js';

export default function Carrinho() {
  const { itens, subtotal, alterarQuantidade, removerItem } = useCarrinho();
  const { buscarPorId } = useProdutos();
  const navigate = useNavigate();

  if (itens.length === 0) {
    return (
      <section className="container carrinho carrinho--vazio">
        <h1>Seu carrinho está vazio</h1>
        <p>Que tal dar uma olhada nos destaques da loja?</p>
        <Link className="btn btn--primario" to="/catalogo">Explorar catálogo</Link>
      </section>
    );
  }

  return (
    <section className="container carrinho">
      <h1>Carrinho</h1>

      <div className="carrinho__grade">
        <ul className="carrinho__lista">
          {itens.map((item) => {
            const produto = buscarPorId(item.produtoId);
            const variacao = [item.cor, item.gb ? gbTexto(item.gb) : null]
              .filter(Boolean)
              .join(' · ');
            return (
              <li key={item.chave} className="carrinho__item">
                <div className="carrinho__imagem">
                  {produto && <ProductImage produto={produto} tamanho="mini" />}
                </div>

                <div className="carrinho__detalhe">
                  <Link to={`/produto/${item.produtoId}`} className="carrinho__nome">
                    {item.nome}
                  </Link>
                  <p className="carrinho__variacao">
                    {variacao || (item.condicao === 'novo' ? 'Novo' : 'Seminovo')}
                  </p>
                  <button
                    type="button"
                    className="carrinho__remover"
                    onClick={() => removerItem(item.chave)}
                  >
                    Remover
                  </button>
                </div>

                <div className="carrinho__qtd">
                  <button
                    type="button"
                    onClick={() => alterarQuantidade(item.chave, item.quantidade - 1)}
                    disabled={item.quantidade <= 1}
                    aria-label="Diminuir quantidade"
                  >
                    −
                  </button>
                  <span aria-live="polite">{item.quantidade}</span>
                  <button
                    type="button"
                    onClick={() => alterarQuantidade(item.chave, item.quantidade + 1)}
                    aria-label="Aumentar quantidade"
                  >
                    +
                  </button>
                </div>

                <p className="carrinho__preco">{formatBRL(item.preco * item.quantidade)}</p>
              </li>
            );
          })}
        </ul>

        <aside className="carrinho__resumo">
          <h2>Resumo</h2>
          <div className="carrinho__linha">
            <span>Subtotal</span>
            <span>{formatBRL(subtotal)}</span>
          </div>
          <div className="carrinho__linha">
            <span>Frete</span>
            <span>calculado no checkout</span>
          </div>
          <div className="carrinho__linha carrinho__linha--total">
            <span>Total</span>
            <span>{formatBRL(subtotal)}</span>
          </div>
          <p className="carrinho__parcela">ou {parcelaTexto(subtotal)}</p>
          <button
            type="button"
            className="btn btn--primario btn--grande btn--bloco"
            onClick={() => navigate('/checkout')}
          >
            Finalizar compra
          </button>
          <Link to="/catalogo" className="carrinho__continuar">
            Continuar comprando
          </Link>
        </aside>
      </div>
    </section>
  );
}
