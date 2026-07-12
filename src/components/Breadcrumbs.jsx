// Trilha de navegação (breadcrumbs) usada no catálogo e no produto

import { Link } from 'react-router-dom';

export default function Breadcrumbs({ trilha }) {
  return (
    <nav className="breadcrumbs" aria-label="Você está em">
      {trilha.map((item, i) => {
        const ultimo = i === trilha.length - 1;
        return (
          <span key={i} className="breadcrumbs__item">
            {ultimo || !item.para ? (
              <span aria-current={ultimo ? 'page' : undefined}>{item.rotulo}</span>
            ) : (
              <Link to={item.para}>{item.rotulo}</Link>
            )}
            {!ultimo && <span className="breadcrumbs__sep">/</span>}
          </span>
        );
      })}
    </nav>
  );
}
