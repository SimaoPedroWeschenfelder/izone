// ============================================================
//  ESTADO GLOBAL DE PRODUTOS
//
//  Fonte única de verdade do catálogo. O Admin altera este
//  estado e a loja inteira reflete na hora (tudo em memória).
//
//  >>> PONTO DE MIGRAÇÃO FUTURA (API/banco real) <<<
//  Para conectar um backend, troque o useState inicial por um
//  fetch no carregamento e faça as funções abaixo chamarem sua
//  API (POST/PUT/DELETE) antes de atualizar o estado local.
//  As assinaturas podem continuar as mesmas.
// ============================================================

import { createContext, useContext, useState } from 'react';
import PRODUTOS_INICIAIS from '../data/produtos.js';
import { gerarId } from '../utils/format.js';

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [produtos, setProdutos] = useState(PRODUTOS_INICIAIS);

  function adicionarProduto(dados) {
    const novo = {
      imagem: null,
      cores: null,
      armazenamentos: null,
      destaque: false,
      ...dados,
      id: dados.id || gerarId(dados.nome),
    };
    setProdutos((atual) => [novo, ...atual]);
    return novo;
  }

  function atualizarProduto(id, dados) {
    setProdutos((atual) =>
      atual.map((p) => (p.id === id ? { ...p, ...dados } : p))
    );
  }

  function removerProduto(id) {
    setProdutos((atual) => atual.filter((p) => p.id !== id));
  }

  function buscarPorId(id) {
    return produtos.find((p) => p.id === id) || null;
  }

  return (
    <ProductContext.Provider
      value={{ produtos, adicionarProduto, atualizarProduto, removerProduto, buscarPorId }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProdutos() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProdutos deve ser usado dentro de <ProductProvider>');
  return ctx;
}
