import { html, render } from 'lit';
import { money, products } from './checkout.js';
import { page } from './commonroom.js';
import { addTo, addedToast, picture, productCards } from './shop.js';

const madeOf = {
  Prints: 'Paper of 300 grams, made of old paper. It comes without a frame, in a strong tube.',
  Cards: 'Thick paper that you can write on with any pen. The envelopes are in the set.',
  Notebooks: 'A hard cover, and 120 pages of 100 grams. It stays open on every page.',
};

/** One product. What you need to choose is next to the picture, and what only some people want to know is below it. */
export const productPage = (order, id, { count = 1, added = '' } = {}) => {
  const product = products[id];
  const { name, text, price, kind, about } = product;
  const update = (element, changes) => {
    const root = element.closest('.commonroom').parentElement;
    render(productPage(order, id, { count, added, ...changes }), root);
    return root;
  };
  const change = (by) => ({ currentTarget }) => update(currentTarget, { count: count + by });
  const put = (other, amount) => ({ currentTarget }) => {
    addTo(order, other, amount);
    update(currentTarget, { added: other, count: 1 }).querySelector('ana-toast').open = true;
  };
  const others = Object.keys(products).filter((other) => other !== id);
  const also = [...others.filter((other) => products[other].kind === kind), ...others.filter((other) => products[other].kind !== kind)].slice(0, 3);

  return page(
    html`
      <ana-breadcrumb>
        <ana-breadcrumb-item label="Shop" href="#shop"></ana-breadcrumb-item>
        <ana-breadcrumb-item label=${name}></ana-breadcrumb-item>
      </ana-breadcrumb>
      <div class="product">
        ${picture(product)}
        <div class="buy">
          <div class="title">
            <h1 class="ana-text-3xl-semibold" tabindex="-1">${name}</h1>
            <p class="ana-text-md-regular muted">${text}</p>
          </div>
          <p class="ana-text-2xl-semibold">${money(price)}</p>
          <p class="ana-text-md-regular">${about}</p>
          <div class="many">
            <div class="amount" role="group" aria-label="How many">
              <ana-button variant="secondary" icon="less" icon-only ?disabled=${count === 1} @click=${change(-1)}>One less</ana-button>
              <span class="number ana-text-md-semibold" role="status">${count}</span>
              <ana-button variant="secondary" icon="add" icon-only ?disabled=${count > 8} @click=${change(1)}>One more</ana-button>
            </div>
            <ana-button @click=${put(id, count)}>Add to cart</ana-button>
          </div>
          <ana-accordion variant="inline">
            <ana-accordion-item><h2 slot="heading">What it is made of</h2><p>${madeOf[kind]}</p></ana-accordion-item>
            <ana-accordion-item><h2 slot="heading">Delivery</h2><p>Order before 22:00, and it comes on Thursday 24 December. Sending costs €3.95, or nothing if you pick it up.</p></ana-accordion-item>
            <ana-accordion-item><h2 slot="heading">Sending it back</h2><p>You have 30 days. You get your money back in a week.</p></ana-accordion-item>
          </ana-accordion>
        </div>
      </div>
      <section class="also" aria-labelledby="also">
        <h2 class="ana-text-2xl-semibold" id="also">Also nice</h2>
        <div class="products">${productCards(also, (other) => put(other, 1), false)}</div>
      </section>
      ${addedToast(added)}
    `,
    '',
    'shop',
  );
};
