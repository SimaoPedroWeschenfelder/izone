// =====================================================================
// HOME — hero com animação de fundo, categorias em destaque,
// produtos em destaque, banner de ofertas e faixa de benefícios.
// =====================================================================

import { Link } from 'react-router-dom';
import { LOJA } from '../config.js';
import { CATEGORIAS } from '../data/produtos.js';
import { useProdutos } from '../context/ProductContext.jsx';
import BackgroundAnim from '../components/BackgroundAnim.jsx';
import ProductGrid from '../components/ProductGrid.jsx';

const DESCRICAO_CATEGORIA = {
  iphone: 'Novos e seminovos revisados',
  playstation: 'Consoles, controles e headsets',
  xbox: 'Series X|S e acessórios',
  acessorios: 'AirPods, carga e proteção',
};

const BENEFICIOS = [
  { titulo: 'Garantia real', texto: '12 meses nos novos, 90 dias nos seminovos — sempre com nota fiscal.' },
  { titulo: `Até ${LOJA.parcelas}x sem juros`, texto: 'Parcele no cartão direto no checkout do site.' },
  { titulo: 'Envio para todo o Brasil', texto: 'Postagem rápida com código de rastreio.' },
  { titulo: 'Suporte humano', texto: 'Dúvidas? A gente responde no WhatsApp, sem robô.' },
];

export default function Home() {
  const { produtos } = useProdutos();
  const destaques = produtos.filter((p) => p.destaque).slice(0, 8);

  return (
    <>
      {/* HERO — a animação é ambiente, não protagonista */}
      <section className="hero">
        <BackgroundAnim />
        <div className="hero__conteudo container">
          <p className="hero__eyebrow">iPhones · PlayStation · Xbox</p>
          <h1 className="hero__titulo">
            O próximo upgrade
            <br />
            já está aqui.
          </h1>
          <p className="hero__sub">
            iPhones e consoles novos e seminovos revisados, com garantia, nota fiscal e
            parcelamento em até {LOJA.parcelas}x.
          </p>
          <div className="hero__acoes">
            <Link className="btn btn--primario btn--grande" to="/catalogo?categoria=iphone">
              Ver iPhones
            </Link>
            <Link className="btn btn--fantasma btn--grande" to="/catalogo">
              Explorar catálogo
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORIAS EM DESTAQUE */}
      <section className="container categorias">
        <h2 className="secao__titulo">Escolha por categoria</h2>
        <div className="categorias__grade">
          {CATEGORIAS.map((c) => {
            const total = produtos.filter((p) => p.categoria === c.id).length;
            return (
              <Link
                key={c.id}
                to={`/catalogo?categoria=${c.id}`}
                className={`categorias__tile categorias__tile--${c.id}`}
              >
                <h3>{c.nome}</h3>
                <p>{DESCRICAO_CATEGORIA[c.id]}</p>
                <span className="categorias__contagem">
                  {total} produto{total !== 1 ? 's' : ''} →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* PRODUTOS EM DESTAQUE */}
      <section className="container destaques">
        <div className="secao__cabecalho">
          <h2 className="secao__titulo">Destaques da loja</h2>
          <Link to="/catalogo" className="secao__link">
            Ver tudo →
          </Link>
        </div>
        <ProductGrid produtos={destaques} vazioMensagem="Nenhum produto em destaque no momento." />
      </section>

      {/* BANNER DE OFERTAS */}
      <section className="container">
        <Link to="/catalogo?condicao=seminovo" className="banner-ofertas">
          <div className="banner-ofertas__texto">
            <p className="banner-ofertas__eyebrow">Ofertas</p>
            <h2>Seminovos revisados com até 40% de economia</h2>
            <p className="banner-ofertas__sub">
              Bateria acima de 85%, checklist completo e garantia de 90 dias. Sem sustos.
            </p>
          </div>
          <span className="btn btn--primario">Ver seminovos</span>
        </Link>
      </section>

      {/* BENEFÍCIOS */}
      <section className="container beneficios">
        {BENEFICIOS.map((b) => (
          <div key={b.titulo} className="beneficios__item">
            <h3>{b.titulo}</h3>
            <p>{b.texto}</p>
          </div>
        ))}
      </section>
    </>
  );
}
