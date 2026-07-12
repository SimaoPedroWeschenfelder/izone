// Painel lateral de filtros do catálogo
// (categoria, condição, faixa de preço, armazenamento, cor)

import { CATEGORIAS } from '../data/produtos.js';
import { gbTexto } from '../utils/format.js';

const CONDICOES = [
  { id: 'novo', nome: 'Novo' },
  { id: 'seminovo', nome: 'Seminovo' },
];

export default function Filtros({ filtros, setFiltros, opcoes, aoLimpar }) {
  // Liga/desliga um valor dentro de um filtro de múltipla escolha
  const alternar = (campo, valor) =>
    setFiltros((f) => ({
      ...f,
      [campo]: f[campo].includes(valor)
        ? f[campo].filter((v) => v !== valor)
        : [...f[campo], valor],
    }));

  return (
    <aside className="filtros" aria-label="Filtros do catálogo">
      <div className="filtros__grupo">
        <h4>Categoria</h4>
        <label className="filtros__opcao">
          <input
            type="radio"
            name="categoria"
            checked={filtros.categoria === ''}
            onChange={() => setFiltros((f) => ({ ...f, categoria: '' }))}
          />
          <span>Todas</span>
        </label>
        {CATEGORIAS.map((c) => (
          <label key={c.id} className="filtros__opcao">
            <input
              type="radio"
              name="categoria"
              checked={filtros.categoria === c.id}
              onChange={() => setFiltros((f) => ({ ...f, categoria: c.id }))}
            />
            <span>{c.nome}</span>
          </label>
        ))}
      </div>

      <div className="filtros__grupo">
        <h4>Condição</h4>
        {CONDICOES.map((c) => (
          <label key={c.id} className="filtros__opcao">
            <input
              type="checkbox"
              checked={filtros.condicoes.includes(c.id)}
              onChange={() => alternar('condicoes', c.id)}
            />
            <span>{c.nome}</span>
          </label>
        ))}
      </div>

      <div className="filtros__grupo">
        <h4>Faixa de preço</h4>
        <div className="filtros__preco">
          <input
            type="number"
            min="0"
            placeholder="mín."
            value={filtros.precoMin}
            onChange={(e) => setFiltros((f) => ({ ...f, precoMin: e.target.value }))}
            aria-label="Preço mínimo"
          />
          <span aria-hidden="true">—</span>
          <input
            type="number"
            min="0"
            placeholder="máx."
            value={filtros.precoMax}
            onChange={(e) => setFiltros((f) => ({ ...f, precoMax: e.target.value }))}
            aria-label="Preço máximo"
          />
        </div>
      </div>

      {opcoes.gbs.length > 0 && (
        <div className="filtros__grupo">
          <h4>Armazenamento</h4>
          {opcoes.gbs.map((gb) => (
            <label key={gb} className="filtros__opcao">
              <input
                type="checkbox"
                checked={filtros.gbs.includes(gb)}
                onChange={() => alternar('gbs', gb)}
              />
              <span>{gbTexto(gb)}</span>
            </label>
          ))}
        </div>
      )}

      {opcoes.cores.length > 0 && (
        <div className="filtros__grupo">
          <h4>Cor</h4>
          <div className="filtros__lista-rolavel">
            {opcoes.cores.map((cor) => (
              <label key={cor} className="filtros__opcao">
                <input
                  type="checkbox"
                  checked={filtros.cores.includes(cor)}
                  onChange={() => alternar('cores', cor)}
                />
                <span>{cor}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <button type="button" className="filtros__limpar" onClick={aoLimpar}>
        Limpar filtros
      </button>
    </aside>
  );
}
