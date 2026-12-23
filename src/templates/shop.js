import { html, nothing, render } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { money, products } from './checkout.js';
import { page } from './commonroom.js';
import './shop.css';

const kinds = [...new Set(Object.values(products).map(({ kind }) => kind))];

/** Puts products in the cart. More than nine of one thing is not possible. */
export const addTo = (order, id, count = 1) => {
  order.lines = { ...order.lines, [id]: Math.min((order.lines[id] ?? 0) + count, 9) };
};

/** `view` is how you see it: `close`, or at someone's `home`. */
export const picture = ({ kind, image }, slot, view = '') => html`<div slot=${slot ?? nothing} class="picture" data-kind=${kind} data-view=${view}><img src=${image} alt="" /></div>`;

/** Products next to each other. The whole card goes to the product, and the button puts one in the cart right away. */
export const productCards = (ids, add, isMain = true) =>
  repeat(
    ids,
    (id) => id,
    (id) => {
      const { name, text, price } = products[id];
      const link = html`<a class="ana-link ana-link-card" href=${`#product-${id}`}>${name}</a>`;
      return html`
        <ana-card>
          ${picture(products[id], 'media')}
          ${isMain ? html`<h2 slot="heading" class="ana-text-md-semibold">${link}</h2>` : html`<h3 slot="heading" class="ana-text-md-semibold">${link}</h3>`}
          <ana-tooltip slot="end" text="Add to cart"><ana-button size="sm" variant="secondary" icon="add" icon-only @click=${add(id)}>Add ${name} to cart</ana-button></ana-tooltip>
          <p class="ana-text-sm-regular muted">${text}</p>
          <p class="ana-text-md-regular">${money(price)}</p>
        </ana-card>
      `;
    },
  );

export const addedToast = (id) => html`
  <ana-toast>
    ${id ? `${products[id].name} is in your cart.` : ''}
    <a slot="actions" class="ana-link ana-text-sm-semibold" href="#cart">Go to cart</a>
  </ana-toast>
`;

/** Everything you can buy. Adding something does not take you to the cart, so you can go on. */
export const shopPage = (order, { chosen = [], added = '' } = {}) => {
  const update = (element, changes) => {
    const root = element.closest('.commonroom').parentElement;
    render(shopPage(order, { chosen, added, ...changes }), root);
    return root;
  };
  const choose = ({ currentTarget }) => update(currentTarget, { chosen: currentTarget.value });
  const add = (id) => ({ currentTarget }) => {
    addTo(order, id);
    update(currentTarget, { added: id }).querySelector('ana-toast').open = true;
  };
  const all = Object.keys(products);
  const shown = all.filter((id) => !chosen.length || chosen.includes(products[id].kind));

  return page(
    html`
      <div class="title">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">Shop</h1>
        <p class="ana-text-md-regular muted">Paper things, by the people who draw for Commonroom. At your door in two days.</p>
      </div>
      <div class="title-row">
        <ana-filter label="Kind" .value=${chosen} @change=${choose}>
          ${kinds.map((kind) => html`<ana-filter-option label=${kind} value=${kind} count=${all.filter((id) => products[id].kind === kind).length}></ana-filter-option>`)}
        </ana-filter>
        <p class="ana-text-sm-regular muted" role="status">${shown.length} ${shown.length === 1 ? 'product' : 'products'}</p>
      </div>
      <div class="products">${productCards(shown, add)}</div>
      ${addedToast(added)}
    `,
    '',
    'shop',
  );
};
