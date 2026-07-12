// Utilitários de formatação e identificação
import { LOJA } from '../config.js'

export const formatBRL = (valor) =>
  Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const parcelaTexto = (valor) =>
  `${LOJA.parcelas}x de ${formatBRL(valor / LOJA.parcelas)} sem juros`

// Menor preço de um produto (considera variações de armazenamento, se houver)
export const precoDe = (p) =>
  p.armazenamentos?.length ? Math.min(...p.armazenamentos.map((a) => a.preco)) : p.preco

// Rótulo amigável de armazenamento (1024 vira "1 TB")
export const gbTexto = (gb) => (gb >= 1024 ? `${gb / 1024} TB` : `${gb} GB`)

// Gera um id/slug único a partir do nome (usado no cadastro do Admin)
export const gerarId = (nome) =>
  (nome || 'produto')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') +
  '-' +
  Math.random().toString(36).slice(2, 7)
