// =====================================================================
// PAINEL ADMIN (/admin) — cadastro de produtos do revendedor.
// É o que torna o template MULTIUSO: qualquer lojista popula a loja
// com os produtos dele (nome, preço, categoria, imagem, estoque...).
//
// IMPORTANTE: os dados vivem em MEMÓRIA. Recarregar a página restaura
// o catálogo de demonstração. Ao plugar uma API real (ver comentário
// em src/context/ProductContext.jsx), este painel salva de verdade.
// =====================================================================

import { useState } from 'react';
import { useProdutos } from '../context/ProductContext.jsx';
import { CATEGORIAS } from '../data/produtos.js';
import { formatBRL, precoDe } from '../utils/format.js';

const FORM_VAZIO = {
  id: null,
  nome: '',
  categoria: 'iphone',
  preco: '',
  condicao: 'novo',
  estoque: '',
  cores: '',
  imagens: '',
  descricao: '',
  destaque: false,
};

export default function Admin() {
  const { produtos, adicionarProduto, atualizarProduto, removerProduto } = useProdutos();
  const [form, setForm] = useState(FORM_VAZIO);
  const [salvo, setSalvo] = useState('');
  const editando = form.id !== null;

  function aoMudar(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  }

  function preencherParaEditar(p) {
    setForm({
      id: p.id,
      nome: p.nome,
      categoria: p.categoria,
      preco: String(precoDe(p)),
      condicao: p.condicao,
      estoque: String(p.estoque),
      cores: (p.cores || []).join(', '),
      imagens: (p.imagens || (p.imagem ? [p.imagem] : [])).join('\n'),
      descricao: p.descricao || '',
      destaque: !!p.destaque,
    });
    setSalvo('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function salvar(e) {
    e.preventDefault();
    const dados = {
      nome: form.nome.trim(),
      categoria: form.categoria,
      preco: Number(form.preco) || 0,
      condicao: form.condicao,
      estoque: Number(form.estoque) || 0,
      cores: form.cores
        ? form.cores.split(',').map((c) => c.trim()).filter(Boolean)
        : null,
      imagens: form.imagens
        ? form.imagens.split('\n').map((u) => u.trim()).filter(Boolean)
        : [],
      descricao: form.descricao.trim(),
      destaque: form.destaque,
    };
    dados.imagem = dados.imagens[0] || null; // compatibilidade com o formato de 1 foto

    if (editando) {
      const original = produtos.find((p) => p.id === form.id);
      // Produtos com variações de armazenamento: o preço informado passa a
      // ser o da menor variação e as demais são deslocadas junto, mantendo
      // as diferenças entre elas.
      if (original?.armazenamentos?.length) {
        const menor = Math.min(...original.armazenamentos.map((a) => a.preco));
        const delta = dados.preco - menor;
        dados.armazenamentos = original.armazenamentos.map((a) => ({
          ...a,
          preco: a.preco + delta,
        }));
      }
      atualizarProduto(form.id, dados);
      setSalvo(`"${dados.nome}" atualizado.`);
    } else {
      adicionarProduto({
        ...dados,
        especificacoes: {
          Condição: dados.condicao === 'novo' ? 'Novo, com nota fiscal' : 'Seminovo revisado',
        },
      });
      setSalvo(`"${dados.nome}" cadastrado no catálogo.`);
    }
    setForm(FORM_VAZIO);
  }

  function excluir(p) {
    if (window.confirm(`Remover "${p.nome}" do catálogo?`)) {
      removerProduto(p.id);
      if (form.id === p.id) setForm(FORM_VAZIO);
    }
  }

  return (
    <section className="container admin">
      <div className="admin__topo">
        <h1>Painel do lojista</h1>
        <p className="admin__aviso">
          Modo demonstração: os produtos cadastrados ficam em memória e voltam ao catálogo
          original ao recarregar a página. Conecte um banco/API para salvar de verdade.
        </p>
      </div>

      {/* FORMULÁRIO DE CADASTRO/EDIÇÃO */}
      <form className="admin__form" onSubmit={salvar}>
        <h2>{editando ? `Editando: ${form.nome}` : 'Cadastrar produto'}</h2>

        <div className="admin__campos">
          <label className="campo campo--cheio">
            Nome do produto
            <input name="nome" value={form.nome} onChange={aoMudar} required placeholder="iPhone 15 Pro 256GB" />
          </label>

          <label className="campo">
            Categoria
            <select name="categoria" value={form.categoria} onChange={aoMudar}>
              {CATEGORIAS.map((c) => (
                <option key={c.id} value={c.id}>{c.nome}</option>
              ))}
            </select>
          </label>

          <label className="campo">
            Condição
            <select name="condicao" value={form.condicao} onChange={aoMudar}>
              <option value="novo">Novo</option>
              <option value="seminovo">Seminovo</option>
            </select>
          </label>

          <label className="campo campo--curto">
            Preço à vista (R$)
            <input type="number" name="preco" min="0" step="0.01" value={form.preco} onChange={aoMudar} required />
          </label>

          <label className="campo campo--curto">
            Estoque
            <input type="number" name="estoque" min="0" value={form.estoque} onChange={aoMudar} required />
          </label>

          <label className="campo">
            Cores <span className="campo__opcional">(separadas por vírgula)</span>
            <input name="cores" value={form.cores} onChange={aoMudar} placeholder="Preto, Prateado, Azul" />
          </label>

          <label className="campo campo--cheio">
            Fotos do produto <span className="campo__opcional">(uma URL por linha — sem foto, a loja usa o placeholder)</span>
            <textarea
              name="imagens"
              rows="3"
              value={form.imagens}
              onChange={aoMudar}
              placeholder={'https://.../foto-frente.jpg\nhttps://.../foto-verso.jpg'}
            />
          </label>

          <label className="campo campo--cheio">
            Descrição
            <textarea name="descricao" rows="3" value={form.descricao} onChange={aoMudar} placeholder="Texto curto de venda que aparece na página do produto." />
          </label>

          <label className="admin__destaque">
            <input type="checkbox" name="destaque" checked={form.destaque} onChange={aoMudar} />
            <span>Mostrar na Home (produto em destaque)</span>
          </label>
        </div>

        <div className="admin__acoes">
          <button type="submit" className="btn btn--primario">
            {editando ? 'Salvar alterações' : 'Cadastrar produto'}
          </button>
          {editando && (
            <button type="button" className="btn btn--fantasma" onClick={() => setForm(FORM_VAZIO)}>
              Cancelar edição
            </button>
          )}
        </div>

        {salvo && <p className="admin__salvo" role="status">{salvo}</p>}
      </form>

      {/* LISTAGEM DO CATÁLOGO */}
      <div className="admin__lista">
        <h2>Catálogo ({produtos.length} produtos)</h2>
        <div className="admin__tabela-scroll">
          <table className="admin__tabela">
            <thead>
              <tr>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Condição</th>
                <th>Preço</th>
                <th>Estoque</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((p) => (
                <tr key={p.id} className={p.estoque <= 0 ? 'admin__linha--esgotado' : ''}>
                  <td className="admin__nome">
                    {p.nome}
                    {p.destaque && <span className="admin__tag">destaque</span>}
                  </td>
                  <td>{CATEGORIAS.find((c) => c.id === p.categoria)?.nome || p.categoria}</td>
                  <td>{p.condicao === 'novo' ? 'Novo' : 'Seminovo'}</td>
                  <td>{formatBRL(precoDe(p))}</td>
                  <td>{p.estoque}</td>
                  <td className="admin__botoes">
                    <button type="button" onClick={() => preencherParaEditar(p)}>Editar</button>
                    <button type="button" className="admin__excluir" onClick={() => excluir(p)}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
