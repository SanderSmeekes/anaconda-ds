import { addressPage, cartPage, deliveryPage, newOrder, paymentPage, thanksPage, whoPage } from './checkout.js';

export default {
  title: 'Templates/Checkout',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** Start here. It is one flow, so you can walk from the cart to the thank you page. Try it: take something out, and put it back. */
export const Cart = { render: () => cartPage(newOrder()) };

/** Any email address with any password works. With an account you have saved addresses, and as a guest you fill one in. */
export const AccountOrGuest = { name: 'Account or guest', render: () => whoPage(newOrder()) };

/** With an account. Every address is a card. Try it: choose Another address. */
export const Address = { render: () => addressPage(newOrder('account')) };

/** A guest has no saved addresses, so there is only the form. */
export const AddressAsGuest = { name: 'Address as a guest', render: () => addressPage({ ...newOrder(), who: 'guest' }) };

/** The price next to it changes with your choice. Try it: pick it up yourself. */
export const Delivery = { render: () => deliveryPage(newOrder('account')) };

/** Everything you chose, with a way back to each part. The button says what you pay. */
export const Payment = { render: () => paymentPage(newOrder('account')) };

/** As a guest, so you also see the card to make an account. */
export const ThankYou = { name: 'Thank you', render: () => thanksPage(newOrder('guest')) };
