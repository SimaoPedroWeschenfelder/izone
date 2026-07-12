// ============================================================
//  ESTADO GLOBAL DO CARRINHO
//
//  Itens vivem em memória (sem localStorage, por decisão de
//  projeto). Cada item = produto + variação (cor/armazenamento)
//  + quantidade. A "chave" do item combina essas variações para
//  que o mesmo iPhone em cores diferentes vire linhas separadas.
// ============================================================

import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

// Identifica unicamente produto + variação escolhida
function chaveDoItem(produtoId, cor, gb) {
  return [produtoId, cor || '-', gb || '-'].join('|');
}

export function CartProvider({ children }) {
  const [itens, setItens] = useState([]);

  function adicionarAoCarrinho(produto, { cor = null, gb = null, preco, quantidade = 1 }) {
    const chave = chaveDoItem(produto.id, cor, gb);
    setItens((atual) => {
      const existente = atual.find((i) => i.chave === chave);
      if (existente) {
        return atual.map((i) =>
          i.chave === chave ? { ...i, quantidade: i.quantidade + quantidade } : i
        );
      }
      return [
        ...atual,
        {
          chave,
          produtoId: produto.id,
          nome: produto.nome,
          categoria: produto.categoria,
          condicao: produto.condicao,
          imagem: produto.imagem,
          cor,
          gb,
          preco,
          quantidade,
        },
      ];
    });
  }

  function alterarQuantidade(chave, quantidade) {
    if (quantidade < 1) return;
    setItens((atual) => atual.map((i) => (i.chave === chave ? { ...i, quantidade } : i)));
  }

  function removerItem(chave) {
    setItens((atual) => atual.filter((i) => i.chave !== chave));
  }

  function limparCarrinho() {
    setItens([]);
  }

  const subtotal = useMemo(
    () => itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0),
    [itens]
  );

  const totalItens = useMemo(
    () => itens.reduce((soma, i) => soma + i.quantidade, 0),
    [itens]
  );

  return (
    <CartContext.Provider
      value={{ itens, subtotal, totalItens, adicionarAoCarrinho, alterarQuantidade, removerItem, limparCarrinho }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCarrinho() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCarrinho deve ser usado dentro de <CartProvider>');
  return ctx;
}
