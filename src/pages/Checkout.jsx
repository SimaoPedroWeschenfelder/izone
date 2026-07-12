// =====================================================================
// CHECKOUT — a compra acontece AQUI, no site (não no WhatsApp).
// Formulário de dados + resumo do pedido + PONTO PREPARADO para
// integrar o gateway de pagamento no futuro (ver comentário abaixo).
// =====================================================================

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCarrinho } from '../context/CartContext.jsx';
import { formatBRL, parcelaTexto, gbTexto } from '../utils/format.js';
import { LOJA } from '../config.js';

const FORM_INICIAL = {
  nome: '',
  email: '',
  telefone: '',
  cep: '',
  endereco: '',
  numero: '',
  complemento: '',
  cidade: '',
  uf: '',
};

const PAGAMENTOS = [
  { id: 'pix', nome: 'Pix', detalhe: 'aprovação na hora' },
  { id: 'cartao', nome: 'Cartão de crédito', detalhe: `até ${LOJA.parcelas}x sem juros` },
  { id: 'boleto', nome: 'Boleto', detalhe: 'compensa em até 2 dias úteis' },
];

export default function Checkout() {
  const { itens, subtotal, limparCarrinho } = useCarrinho();
  const [form, setForm] = useState(FORM_INICIAL);
  const [pagamento, setPagamento] = useState('pix');
  const [pedido, setPedido] = useState(null);

  function aoMudar(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function finalizarPedido(e) {
    e.preventDefault();

    // ================================================================
    // >>> PONTO DE INTEGRAÇÃO DO GATEWAY DE PAGAMENTO <<<
    //
    // Hoje o pedido é apenas SIMULADO (modo demonstração).
    // Quando a loja for real, o fluxo entra exatamente aqui:
    //
    //  1. Enviar { itens, form, pagamento } para o SEU backend.
    //     (Nunca crie cobranças com chaves secretas no front-end.)
    //  2. O backend cria a cobrança no gateway escolhido:
    //     - Mercado Pago: POST /checkout/preferences  → devolve init_point
    //     - Stripe:       checkout.sessions.create()  → devolve url
    //     - PagBank:      POST /orders (Pix/cartão)   → devolve QR/link
    //  3. Redirecionar o cliente: window.location.href = urlDoGateway
    //  4. Confirmar o pagamento via WEBHOOK no backend e só então
    //     dar baixa no estoque e notificar o cliente.
    //
    // Tudo que o gateway precisa já está pronto nas variáveis:
    //   itens (carrinho) · form (cliente/endereço) · pagamento (método)
    // ================================================================

    const numero = 'IZ-' + Date.now().toString().slice(-6);
    setPedido({ numero, total: subtotal, nome: form.nome, pagamento });
    limparCarrinho();
  }

  // Pedido confirmado (simulação)
  if (pedido) {
    return (
      <section className="container checkout checkout--confirmado">
        <div className="checkout__confirmacao">
          <div className="checkout__check" aria-hidden="true">✓</div>
          <h1>Pedido {pedido.numero} registrado!</h1>
          <p>
            Obrigado, {pedido.nome.split(' ')[0] || 'cliente'}. Total de{' '}
            <strong>{formatBRL(pedido.total)}</strong> via{' '}
            {PAGAMENTOS.find((p) => p.id === pedido.pagamento)?.nome}.
          </p>
          <p className="checkout__aviso-demo">
            Esta loja está em modo demonstração — nenhum pagamento foi processado. Quando o
            gateway for conectado, o cliente pagará nesta etapa.
          </p>
          <Link className="btn btn--primario" to="/">Voltar à loja</Link>
        </div>
      </section>
    );
  }

  // Carrinho vazio: nada para pagar
  if (itens.length === 0) {
    return (
      <section className="container checkout checkout--vazio">
        <h1>Nada por aqui ainda</h1>
        <p>Adicione produtos ao carrinho para finalizar uma compra.</p>
        <Link className="btn btn--primario" to="/catalogo">Ir ao catálogo</Link>
      </section>
    );
  }

  return (
    <section className="container checkout">
      <h1>Checkout</h1>

      <form className="checkout__grade" onSubmit={finalizarPedido}>
        <div className="checkout__form">
          <fieldset>
            <legend>Seus dados</legend>
            <div className="checkout__campos">
              <label className="campo campo--cheio">
                Nome completo
                <input name="nome" value={form.nome} onChange={aoMudar} required autoComplete="name" />
              </label>
              <label className="campo">
                E-mail
                <input type="email" name="email" value={form.email} onChange={aoMudar} required autoComplete="email" />
              </label>
              <label className="campo">
                Telefone / WhatsApp
                <input name="telefone" value={form.telefone} onChange={aoMudar} required autoComplete="tel" placeholder="(51) 9 9999-9999" />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Endereço de entrega</legend>
            <div className="checkout__campos">
              <label className="campo campo--curto">
                CEP
                <input name="cep" value={form.cep} onChange={aoMudar} required autoComplete="postal-code" placeholder="00000-000" />
              </label>
              <label className="campo campo--cheio">
                Endereço
                <input name="endereco" value={form.endereco} onChange={aoMudar} required autoComplete="street-address" />
              </label>
              <label className="campo campo--curto">
                Número
                <input name="numero" value={form.numero} onChange={aoMudar} required />
              </label>
              <label className="campo">
                Complemento <span className="campo__opcional">(opcional)</span>
                <input name="complemento" value={form.complemento} onChange={aoMudar} />
              </label>
              <label className="campo">
                Cidade
                <input name="cidade" value={form.cidade} onChange={aoMudar} required autoComplete="address-level2" />
              </label>
              <label className="campo campo--curto">
                UF
                <input name="uf" value={form.uf} onChange={aoMudar} required maxLength="2" placeholder="RS" />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Pagamento</legend>
            <div className="checkout__pagamentos">
              {PAGAMENTOS.map((p) => (
                <label key={p.id} className={`checkout__pagamento ${pagamento === p.id ? 'checkout__pagamento--ativo' : ''}`}>
                  <input
                    type="radio"
                    name="pagamento"
                    value={p.id}
                    checked={pagamento === p.id}
                    onChange={() => setPagamento(p.id)}
                  />
                  <span className="checkout__pagamento-nome">{p.nome}</span>
                  <span className="checkout__pagamento-detalhe">{p.detalhe}</span>
                </label>
              ))}
            </div>
            <p className="checkout__nota">
              A cobrança real é ativada quando o gateway de pagamento for conectado — o ponto de
              integração já está preparado e documentado no código (src/pages/Checkout.jsx).
            </p>
          </fieldset>
        </div>

        {/* RESUMO DO PEDIDO */}
        <aside className="checkout__resumo">
          <h2>Resumo do pedido</h2>
          <ul className="checkout__itens">
            {itens.map((item) => (
              <li key={item.chave}>
                <span>
                  {item.quantidade}× {item.nome}
                  {(item.cor || item.gb) && (
                    <em>
                      {[item.cor, item.gb ? gbTexto(item.gb) : null].filter(Boolean).join(' · ')}
                    </em>
                  )}
                </span>
                <span>{formatBRL(item.preco * item.quantidade)}</span>
              </li>
            ))}
          </ul>
          <div className="checkout__linha">
            <span>Subtotal</span>
            <span>{formatBRL(subtotal)}</span>
          </div>
          <div className="checkout__linha">
            <span>Frete</span>
            <span>a combinar</span>
          </div>
          <div className="checkout__linha checkout__linha--total">
            <span>Total</span>
            <span>{formatBRL(subtotal)}</span>
          </div>
          <p className="checkout__parcela">ou {parcelaTexto(subtotal)}</p>
          <button type="submit" className="btn btn--primario btn--grande btn--bloco">
            Confirmar pedido
          </button>
          <Link to="/carrinho" className="checkout__voltar">← Voltar ao carrinho</Link>
        </aside>
      </form>
    </section>
  );
}
