// Botão flutuante de SUPORTE via WhatsApp.
// Atenção: é só atendimento — a compra acontece no checkout do site.

import { LOJA } from '../config.js';

export default function WhatsappButton() {
  const url = `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(LOJA.mensagemWhatsapp)}`;
  return (
    <a
      className="whats-btn"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o suporte no WhatsApp"
      title="Suporte via WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L4 29l7.3-2.2c1.9 1 4 1.6 6.2 1.6h.5c6.6 0 12-5.3 12-11.9C30 8.3 24.6 3 18 3h-2zm.1 2.4h1.8c5.3.1 9.6 4.4 9.6 9.6 0 5.3-4.4 9.6-9.7 9.6h-.4c-2 0-3.9-.6-5.6-1.7l-.4-.3-4.3 1.3 1.3-4.1-.3-.4c-1.3-1.8-2-3.9-2-6.1 0-5.2 4.3-9.5 9.6-9.6l.4-.3zm-4 4.9c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.6 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 2-.8 2.2-1.6.3-.8.3-1.5.2-1.6-.1-.1-.3-.2-.7-.4l-2.4-1.1c-.3-.1-.6-.2-.8.2-.2.3-.9 1.1-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.2.1-.5 0-.7l-1.1-2.6c-.2-.6-.5-.6-.7-.6h-.7z" />
      </svg>
    </a>
  );
}
