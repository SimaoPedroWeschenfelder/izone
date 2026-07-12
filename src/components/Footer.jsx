// Rodapé com informações da loja e link discreto para o painel admin

import { Link } from 'react-router-dom';
import { LOJA } from '../config.js';
import { CATEGORIAS } from '../data/produtos.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__col footer__col--marca">
          <p className="footer__logo">
            <span className="footer__logo-i">i</span>
            {LOJA.nome.replace(/^i/i, '')}
          </p>
          <p className="footer__slogan">{LOJA.slogan}</p>
          <p className="footer__meta">{LOJA.regiao}</p>
        </div>

        <div className="footer__col">
          <h4>Categorias</h4>
          {CATEGORIAS.map((c) => (
            <Link key={c.id} to={`/catalogo?categoria=${c.id}`}>{c.nome}</Link>
          ))}
        </div>

        <div className="footer__col">
          <h4>Atendimento</h4>
          <a href={`https://wa.me/${LOJA.whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp (suporte)
          </a>
          <a href={`mailto:${LOJA.email}`}>{LOJA.email}</a>
          <a href="#" onClick={(e) => e.preventDefault()}>{LOJA.instagram}</a>
        </div>

        <div className="footer__col">
          <h4>A loja</h4>
          <Link to="/catalogo">Catálogo completo</Link>
          <Link to="/catalogo?condicao=seminovo">Seminovos com garantia</Link>
          <Link to="/admin">Área do lojista</Link>
        </div>
      </div>
      <div className="footer__base">
        <p>© {new Date().getFullYear()} {LOJA.nome}. Loja demonstrativa — produtos e preços ilustrativos.</p>
      </div>
    </footer>
  );
}
