import { addressPage, cartPage, contactPage, deliveryPage, newOrder, paymentPage, thanksPage } from './checkout.js';
import { productPage } from './product.js';
import { shopPage } from './shop.js';

export default {
  title: 'Templates/Shop',
  id: 'templates-checkout',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** Not a part of the checkout itself, but the place where it starts. Try it: add something, and go to the cart. */
export const Shop = { name: 'All products', render: () => shopPage({ ...newOrder('account'), lines: {} }) };

/** One product. Try it: change the number, and open what you want to know. */
export const Product = { render: () => productPage({ ...newOrder('account'), lines: {} }, 'print') };

/** Start here. It is one flow, so you can walk from the cart to the thank you page. Try it: take something out, and put it back. */
export const Cart = { render: () => cartPage(newOrder()) };

/** One field, and you go on as a guest. Try it: log in with any email address and password, and you have saved addresses. */
export const Contact = { name: 'Checkout: contact', render: () => contactPage(newOrder()) };

/** With an account. Every address is a card. Try it: choose Another address. */
export const Address = { name: 'Checkout: address', render: () => addressPage(newOrder('account')) };

/** A guest has no saved addresses, so there is only the form. */
export const AddressAsGuest = { name: 'Checkout: address as a guest', render: () => addressPage({ ...newOrder(), who: 'guest', email: 'robin@example.com' }) };

/** The price next to it changes with your choice. Try it: pick it up yourself. */
export const Delivery = { name: 'Checkout: delivery', render: () => deliveryPage(newOrder('account')) };

/** Everything you chose, with a way back to each part. The button says what you pay. */
export const Payment = { name: 'Checkout: payment', render: () => paymentPage(newOrder('account')) };

/** As a guest, so you also see the card to make an account. */
export const ThankYou = { name: 'Checkout: thank you', render: () => thanksPage(newOrder('guest')) };
