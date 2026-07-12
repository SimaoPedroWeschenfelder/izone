// Cabeçalho fixo com navegação, busca simples por categoria e carrinho

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LOJA } from '../config.js';
import { CATEGORIAS } from '../data/produtos.js';
import { useCarrinho } from '../context/CartContext.jsx';

export default function Header() {
  const { totalItens } = useCarrinho();
  const [menuAberto, setMenuAberto] = useState(false);

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo" onClick={fecharMenu}>
          {/* O nome vem de src/config.js — troque lá para personalizar a loja */}
          <span className="header__logo-i">i</span>
          {LOJA.nome.replace(/^i/i, '')}
        </Link>

        <nav className={`header__nav ${menuAberto ? 'header__nav--aberto' : ''}`} aria-label="Principal">
          <NavLink to="/" end onClick={fecharMenu}>Início</NavLink>
          {CATEGORIAS.map((c) => (
            <NavLink key={c.id} to={`/catalogo?categoria=${c.id}`} onClick={fecharMenu}>
              {c.nome}
            </NavLink>
          ))}
        </nav>

        <div className="header__acoes">
          <Link to="/carrinho" className="header__carrinho" aria-label={`Carrinho com ${totalItens} itens`}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 7h12l1.2 12.2a1.5 1.5 0 0 1-1.5 1.8H6.3a1.5 1.5 0 0 1-1.5-1.8L6 7Z" />
              <path d="M9 9V6a3 3 0 0 1 6 0v3" />
            </svg>
            {totalItens > 0 && <span className="header__badge">{totalItens}</span>}
          </Link>
          <button
            className="header__hamburguer"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
            onClick={() => setMenuAberto((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
