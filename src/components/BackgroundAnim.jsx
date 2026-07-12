// Animação de fundo do hero: esferas de luz suaves (tons prata,
// azul-gelo e pérola) que flutuam lentamente atrás do conteúdo.
// É ambiente, não protagonista — e respeita prefers-reduced-motion
// (a pausa está no CSS, em styles/components.css).

export default function BackgroundAnim() {
  return (
    <div className="bg-anim" aria-hidden="true">
      <div className="bg-anim__orb bg-anim__orb--1" />
      <div className="bg-anim__orb bg-anim__orb--2" />
      <div className="bg-anim__orb bg-anim__orb--3" />
      <div className="bg-anim__sheen" />
    </div>
  );
}
