import { html, render } from 'lit';
import { countOf, money, products } from './checkout.js';
import { page } from './commonroom.js';

/** Everything you can buy. Adding something does not take you to the cart, so you can go on. */
export const shopPage = (order, added = '') => {
  const add = (id) => ({ currentTarget }) => {
    order.lines = { ...order.lines, [id]: Math.min((order.lines[id] ?? 0) + 1, 9) };
    const root = currentTarget.closest('.commonroom').parentElement;
    render(shopPage(order, id), root);
    root.querySelector('ana-toast').open = true;
  };
  const count = countOf(order);

  return page(
    html`
      <div class="title-row">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">Shop</h1>
        <a class="ana-link ana-text-md-semibold" href="#cart">Cart, ${count} ${count === 1 ? 'product' : 'products'}</a>
      </div>
      <div class="panels shop">
        ${Object.entries(products).map(
          ([id, { name, text, price, image }]) => html`
            <ana-card>
              <img slot="media" src=${image} alt="" />
              <h2 slot="heading">${name}</h2>
              <p class="muted">${text}</p>
              <p class="ana-text-md-semibold">${money(price)}</p>
              <ana-button slot="actions" variant="secondary" @click=${add(id)}>Add to cart<span class="hidden">: ${name}</span></ana-button>
            </ana-card>
          `,
        )}
      </div>
      <ana-toast>
        ${added ? `${products[added].name} is in your cart.` : ''}
        <a slot="actions" class="ana-link ana-text-sm-semibold" href="#cart">Go to cart</a>
      </ana-toast>
    `,
    '',
    'shop',
  );
};
