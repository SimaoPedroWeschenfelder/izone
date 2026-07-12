// =====================================================================
// GALERIA DE FOTOS DO PRODUTO
//
// Estrutura suportada em cada produto (src/data/produtos.js):
//
//   imagem: 'https://...'            ← 1 foto (formato antigo, ainda vale)
//   imagens: ['url1', 'url2', ...]   ← galeria geral (várias fotos)
//   imagensPorCor: {                 ← opcional: fotos ESPECÍFICAS por cor.
//     'Titânio Natural': ['url1', 'url2'],   Ao selecionar a cor na página
//     'Titânio Azul': 'url-unica',           do produto, a galeria troca.
//   }
//
// Prioridade: imagensPorCor[cor] → imagens → imagem → [] (placeholder)
// =====================================================================

export function galeriaDoProduto(produto, cor = null) {
  if (!produto) return [];
  if (cor && produto.imagensPorCor && produto.imagensPorCor[cor]) {
    const porCor = [].concat(produto.imagensPorCor[cor]).filter(Boolean);
    if (porCor.length) return porCor;
  }
  if (produto.imagens?.length) return produto.imagens.filter(Boolean);
  if (produto.imagem) return [produto.imagem];
  return [];
}
