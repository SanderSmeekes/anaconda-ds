import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Actions/Link',
  id: 'components-link',
  tags: ['!autodocs', 'draft'],
};

const stay = (event) => event.preventDefault();

export const InText = {
  name: 'In a text',
  render: () => html`
    <p class="ana-text-md-regular" style="max-width: 48ch; margin: 0; color: var(--ana-color-text-default)">
      We use your address to send bills. <a class="ana-link" href="#privacy" @click=${stay}>Read how we keep it safe</a>, or ask us.
    </p>
  `,
};

/** On its own, it gets a text class for the size. */
export const OnItsOwn = {
  name: 'By itself',
  render: () => html`
    <div style="color: var(--ana-color-text-default)">
      <a class="ana-link ana-text-sm-semibold" href="#reset" @click=${stay}>Forgot your password?</a>
    </div>
  `,
};

/** In a banner, it takes the colour of the message. */
export const InABanner = {
  name: 'In a banner',
  render: () => html`
    <ana-banner tone="warning" style="max-width: 640px">
      <p>Your card expires this month.</p>
      <a slot="actions" class="ana-link ana-text-sm-semibold" href="#cards" @click=${stay}>Go to your cards</a>
    </ana-banner>
  `,
};
