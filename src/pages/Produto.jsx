// =====================================================================
// PÁGINA DE PRODUTO — galeria, seletores de cor/armazenamento,
// preço à vista + parcelado, especificações, selos e suporte WhatsApp.
// =====================================================================

import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProdutos } from '../context/ProductContext.jsx';
import { useCarrinho } from '../context/CartContext.jsx';
import { CATEGORIAS } from '../data/produtos.js';
import { LOJA } from '../config.js';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import ProductImage from '../components/ProductImage.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import { formatBRL, parcelaTexto, gbTexto } from '../utils/format.js';
import { galeriaDoProduto } from '../utils/galeria.js';

export default function Produto() {
  const { id } = useParams();
  const { produtos, buscarPorId } = useProdutos();
  const { adicionarAoCarrinho } = useCarrinho();
  const produto = buscarPorId(id);

  const [cor, setCor] = useState(produto?.cores?.[0] ?? null);
  const [arm, setArm] = useState(produto?.armazenamentos?.[0] ?? null);
  const [adicionado, setAdicionado] = useState(false);
  const [fotoAtiva, setFotoAtiva] = useState(0);

  // Reinicia as seleções ao trocar de produto
  useEffect(() => {
    setCor(produto?.cores?.[0] ?? null);
    setArm(produto?.armazenamentos?.[0] ?? null);
    setAdicionado(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Ao trocar a COR, a galeria muda para as fotos daquela cor
  // (se o produto tiver `imagensPorCor` — ver src/utils/galeria.js)
  useEffect(() => {
    setFotoAtiva(0);
  }, [id, cor]);

  const relacionados = useMemo(() => {
    if (!produto) return [];
    return produtos
      .filter((p) => p.categoria === produto.categoria && p.id !== produto.id)
      .slice(0, 4);
  }, [produtos, produto]);

  if (!produto) {
    return (
      <section className="container produto-404">
        <h1>Produto não encontrado</h1>
        <p>Ele pode ter sido removido do catálogo.</p>
        <Link className="btn btn--primario" to="/catalogo">Voltar ao catálogo</Link>
      </section>
    );
  }

  const galeria = galeriaDoProduto(produto, cor);
  const foto = galeria[Math.min(fotoAtiva, Math.max(galeria.length - 1, 0))] || null;
  const preco = arm ? arm.preco : produto.preco;
  const esgotado = produto.estoque <= 0;
  const cat = CATEGORIAS.find((c) => c.id === produto.categoria);
  const garantia = produto.condicao === 'novo' ? 'Garantia de 12 meses' : 'Garantia de 90 dias da loja';
  const urlSuporte = `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(
    `Olá! Tenho uma dúvida sobre o ${produto.nome}.`
  )}`;

  function comprar() {
    adicionarAoCarrinho(produto, { cor, gb: arm?.gb ?? null, preco });
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 2500);
  }

  return (
    <section className="container produto">
      <Breadcrumbs
        trilha={[
          { rotulo: 'Início', para: '/' },
          { rotulo: 'Catálogo', para: '/catalogo' },
          ...(cat ? [{ rotulo: cat.nome, para: `/catalogo?categoria=${cat.id}` }] : []),
          { rotulo: produto.nome },
        ]}
      />

      <div className="produto__grade">
        {/* GALERIA — várias fotos por produto; se houver `imagensPorCor`,
            trocar a cor troca as fotos. Placeholder quando não há foto. */}
        <div className="produto__galeria">
          <div className="produto__imagem-principal">
            <ProductImage produto={produto} tamanho="grande" src={foto} />
          </div>
          {galeria.length > 1 && (
            <div className="produto__miniaturas">
              {galeria.map((url, i) => (
                <button
                  key={url + i}
                  type="button"
                  className={`produto__miniatura ${i === fotoAtiva ? 'produto__miniatura--ativa' : ''}`}
                  onClick={() => setFotoAtiva(i)}
                  aria-label={`Foto ${i + 1} de ${galeria.length}`}
                >
                  <ProductImage produto={produto} tamanho="mini" src={url} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* INFORMAÇÕES + COMPRA */}
        <div className="produto__info">
          <span className={`selo selo--${produto.condicao}`}>
            {produto.condicao === 'novo' ? 'Novo' : 'Seminovo'}
          </span>
          <h1 className="produto__nome">{produto.nome}</h1>
          <p className="produto__descricao-curta">{produto.descricao}</p>

          {produto.cores?.length > 0 && (
            <div className="produto__opcoes">
              <p className="produto__rotulo">
                Cor: <strong>{cor}</strong>
              </p>
              <div className="produto__chips">
                {produto.cores.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`chip ${c === cor ? 'chip--ativo' : ''}`}
                    onClick={() => setCor(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {produto.armazenamentos?.length > 0 && (
            <div className="produto__opcoes">
              <p className="produto__rotulo">Armazenamento</p>
              <div className="produto__chips">
                {produto.armazenamentos.map((a) => (
                  <button
                    key={a.gb}
                    type="button"
                    className={`chip ${arm?.gb === a.gb ? 'chip--ativo' : ''}`}
                    onClick={() => setArm(a)}
                  >
                    {gbTexto(a.gb)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="produto__preco-bloco">
            <p className="produto__preco">
              {formatBRL(preco)} <span>à vista</span>
            </p>
            <p className="produto__parcela">ou {parcelaTexto(preco)}</p>
          </div>

          <div className="produto__acoes">
            <button
              type="button"
              className="btn btn--primario btn--grande btn--bloco"
              disabled={esgotado}
              onClick={comprar}
            >
              {esgotado ? 'Esgotado' : adicionado ? 'Adicionado ao carrinho ✓' : 'Adicionar ao carrinho'}
            </button>
            {adicionado && (
              <Link to="/carrinho" className="btn btn--fantasma btn--grande btn--bloco">
                Ir para o carrinho
              </Link>
            )}
          </div>

          <ul className="produto__selos">
            <li>{garantia}</li>
            <li>Nota fiscal em todas as vendas</li>
            <li>Envio para todo o Brasil</li>
          </ul>

          {/* WhatsApp = SUPORTE. A compra acontece no checkout do site. */}
          <a className="produto__suporte" href={urlSuporte} target="_blank" rel="noopener noreferrer">
            Dúvidas sobre este produto? Fale com a gente no WhatsApp →
          </a>
        </div>
      </div>

      {/* DESCRIÇÃO DETALHADA + ESPECIFICAÇÕES */}
      <div className="produto__detalhes">
        <div className="produto__descricao">
          <h2>Sobre este produto</h2>
          <p>{produto.descricao}</p>
          <p>
            {produto.condicao === 'novo'
              ? 'Aparelho novo, lacrado na caixa, com acessórios originais e garantia de 12 meses.'
              : 'Seminovo revisado pela nossa equipe: checklist completo de funcionamento, saúde de bateria e originalidade das peças antes de entrar no catálogo. Acompanha garantia de 90 dias da loja.'}
          </p>
        </div>
        <div className="produto__especificacoes">
          <h2>Especificações</h2>
          <dl>
            {Object.entries(produto.especificacoes || {}).map(([rotulo, valor]) => (
              <div key={rotulo} className="produto__spec">
                <dt>{rotulo}</dt>
                <dd>{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {relacionados.length > 0 && (
        <div className="produto__relacionados">
          <h2 className="secao__titulo">Você também pode gostar</h2>
          <ProductGrid produtos={relacionados} />
        </div>
      )}
    </section>
  );
}
