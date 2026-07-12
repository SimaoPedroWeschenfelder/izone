// =====================================================================
// CATÁLOGO — grid de produtos com filtros laterais, ordenação e
// breadcrumbs. Lê ?categoria= e ?condicao= da URL (links do menu).
// =====================================================================

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProdutos } from '../context/ProductContext.jsx';
import { CATEGORIAS } from '../data/produtos.js';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import Filtros from '../components/Filtros.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import { precoDe } from '../utils/format.js';

const FILTROS_VAZIOS = {
  categoria: '',
  condicoes: [],
  precoMin: '',
  precoMax: '',
  gbs: [],
  cores: [],
};

export default function Catalogo() {
  const { produtos } = useProdutos();
  const [params] = useSearchParams();

  const [filtros, setFiltros] = useState({
    ...FILTROS_VAZIOS,
    categoria: params.get('categoria') || '',
    condicoes: params.get('condicao') ? [params.get('condicao')] : [],
  });
  const [ordem, setOrdem] = useState('relevancia');
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);

  // Mantém os filtros em dia quando o usuário navega pelo menu (?categoria=...)
  useEffect(() => {
    setFiltros((f) => ({
      ...f,
      categoria: params.get('categoria') || '',
      condicoes: params.get('condicao') ? [params.get('condicao')] : f.condicoes,
    }));
  }, [params]);

  // Opções de cor/armazenamento disponíveis (dentro da categoria atual)
  const opcoes = useMemo(() => {
    const base = filtros.categoria
      ? produtos.filter((p) => p.categoria === filtros.categoria)
      : produtos;
    const cores = new Set();
    const gbs = new Set();
    base.forEach((p) => {
      (p.cores || []).forEach((c) => cores.add(c));
      (p.armazenamentos || []).forEach((a) => gbs.add(a.gb));
    });
    return {
      cores: [...cores].sort((a, b) => a.localeCompare(b, 'pt-BR')),
      gbs: [...gbs].sort((a, b) => a - b),
    };
  }, [produtos, filtros.categoria]);

  // Aplica filtros + ordenação
  const resultado = useMemo(() => {
    const lista = produtos.filter((p) => {
      if (filtros.categoria && p.categoria !== filtros.categoria) return false;
      if (filtros.condicoes.length && !filtros.condicoes.includes(p.condicao)) return false;
      const preco = precoDe(p);
      if (filtros.precoMin !== '' && preco < Number(filtros.precoMin)) return false;
      if (filtros.precoMax !== '' && preco > Number(filtros.precoMax)) return false;
      if (filtros.gbs.length && !(p.armazenamentos || []).some((a) => filtros.gbs.includes(a.gb)))
        return false;
      if (filtros.cores.length && !(p.cores || []).some((c) => filtros.cores.includes(c)))
        return false;
      return true;
    });

    switch (ordem) {
      case 'menor-preco':
        return [...lista].sort((a, b) => precoDe(a) - precoDe(b));
      case 'maior-preco':
        return [...lista].sort((a, b) => precoDe(b) - precoDe(a));
      case 'recentes':
        // adicionarProduto() insere itens novos no início do array,
        // então a ordem natural já é "mais recentes primeiro".
        return lista;
      default:
        // relevância: destaques primeiro, mantendo a ordem do catálogo
        return [...lista].sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0));
    }
  }, [produtos, filtros, ordem]);

  const catAtual = CATEGORIAS.find((c) => c.id === filtros.categoria);
  const trilha = [
    { rotulo: 'Início', para: '/' },
    catAtual ? { rotulo: 'Catálogo', para: '/catalogo' } : { rotulo: 'Catálogo' },
    ...(catAtual ? [{ rotulo: catAtual.nome }] : []),
  ];

  return (
    <section className="container catalogo">
      <div className="catalogo__topo">
        <Breadcrumbs trilha={trilha} />
        <h1>{catAtual ? catAtual.nome : 'Catálogo completo'}</h1>
      </div>

      <div className="catalogo__corpo">
        <div className={`catalogo__filtros ${filtrosAbertos ? 'catalogo__filtros--aberto' : ''}`}>
          <Filtros
            filtros={filtros}
            setFiltros={setFiltros}
            opcoes={opcoes}
            aoLimpar={() => setFiltros({ ...FILTROS_VAZIOS })}
          />
        </div>

        <div className="catalogo__conteudo">
          <div className="catalogo__barra">
            <button
              type="button"
              className="catalogo__toggle-filtros"
              onClick={() => setFiltrosAbertos((v) => !v)}
              aria-expanded={filtrosAbertos}
            >
              {filtrosAbertos ? 'Ocultar filtros' : 'Filtrar'}
            </button>
            <p className="catalogo__contagem">
              {resultado.length} produto{resultado.length !== 1 ? 's' : ''}
            </p>
            <label className="catalogo__ordenar">
              Ordenar por{' '}
              <select value={ordem} onChange={(e) => setOrdem(e.target.value)}>
                <option value="relevancia">relevância</option>
                <option value="menor-preco">menor preço</option>
                <option value="maior-preco">maior preço</option>
                <option value="recentes">mais recentes</option>
              </select>
            </label>
          </div>
          <ProductGrid produtos={resultado} />
        </div>
      </div>
    </section>
  );
}
