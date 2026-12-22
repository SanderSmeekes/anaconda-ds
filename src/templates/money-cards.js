import { html, nothing } from 'lit';
import { homePage, link, say, shell, update } from './money.js';
import { limits, newMoney, periods, wholeMoney } from './money-data.js';

const settings = {
  contactless: { label: 'Contactless payments', help: 'Hold your card or phone near the machine.' },
  online: { label: 'Online payments', help: 'In shops and apps on the internet.' },
  abroad: { label: 'International payments', help: 'Outside the countries with the euro.' },
};

/** Your two cards: the details, what each one may do, and how much. Every change works right away. */
export const cardsPage = (state = newMoney()) => {
  const change = (element, kind, changes) => update(element, state, cardsPage, { cards: { ...state.cards, [kind]: { ...state.cards[kind], ...changes } } });
  const spent = (kind) =>
    state.transactions.filter((one) => one.with === kind && one.status !== 'declined' && one.day >= periods.month.since).reduce((sum, { amount }) => sum - amount, state.cards[kind].spent);

  const askReset = (kind) => ({ currentTarget }) => (update(currentTarget, state, cardsPage, { resetting: kind }).querySelector('[data-part="reset"]').open = true);
  const close = ({ currentTarget }) => (currentTarget.closest('ana-modal').open = false);
  const normal = (kind) => Object.fromEntries(Object.entries(limits[kind]).map(([id, limit]) => [id, limit.normal]));
  const reset = ({ currentTarget }) => {
    const kind = state.resetting;
    const old = state.cards;
    currentTarget.closest('ana-modal').open = false;
    say(currentTarget, state, cardsPage, `The limits of your ${old[kind].name.toLowerCase()} are normal again.`, { cards: { ...old, [kind]: { ...old[kind], limits: normal(kind) } } }, { cards: old });
  };

  const view = ([kind, card]) => {
    const toggle = (key) => ({ currentTarget }) => change(currentTarget, kind, { [key]: currentTarget.checked });
    const slide = (id) => ({ currentTarget }) => change(currentTarget, kind, { limits: { ...card.limits, [id]: currentTarget.value } });
    return html`
      <ana-tab label=${card.name.split(' ')[0]}>
        <div class="panels">
          <div class="column">
            <ana-card>
              <h2 slot="heading">${card.name}</h2>
              <ana-badge slot="end" tone=${card.frozen ? 'info' : 'positive'}>${card.frozen ? 'Frozen' : 'Active'}</ana-badge>
              <ana-list>
                <ana-list-item><p>Number</p><span slot="end" class="digits">${card.shown ? card.number : `•••• ${card.number.slice(-4)}`}</span></ana-list-item>
                <ana-list-item><p>Valid until</p><span slot="end" class="digits">${card.shown ? card.until : '••/••'}</span></ana-list-item>
                <ana-list-item><p>Security code</p><span slot="end" class="digits">${card.shown ? card.code : '•••'}</span></ana-list-item>
              </ana-list>
              <ana-button slot="actions" variant="secondary" icon=${card.shown ? 'hide' : 'show'} @click=${({ currentTarget }) => change(currentTarget, kind, { shown: !card.shown })}>
                ${card.shown ? 'Hide details' : 'Show details'}
              </ana-button>
            </ana-card>
            <ana-card>
              <h2 slot="heading">Limits</h2>
              ${Object.entries(limits[kind]).map(
                ([id, { label, min, max, step }]) => html`
                  <ana-slider
                    label=${label}
                    help=${id === 'month' ? `You spent ${wholeMoney(spent(kind))} this month.` : ''}
                    end=${wholeMoney(card.limits[id])}
                    min=${min}
                    max=${max}
                    step=${step}
                    .value=${card.limits[id]}
                    @input=${slide(id)}
                  ></ana-slider>
                `,
              )}
              <ana-button slot="actions" variant="secondary" @click=${askReset(kind)}>Reset limits</ana-button>
            </ana-card>
          </div>
          <div class="column">
            <ana-card>
              <h2 slot="heading">What it can do</h2>
              <ana-list>
                <ana-switch placement="end" label="Freeze card" help="Nobody can pay with it, until you turn this off." .checked=${card.frozen} @change=${toggle('frozen')}></ana-switch>
                ${Object.entries(settings).map(
                  ([key, { label, help }]) => html`
                    <ana-switch placement="end" label=${label} help=${card.frozen ? 'Not while the card is frozen.' : help} .checked=${card[key]} ?disabled=${card.frozen} @change=${toggle(key)}></ana-switch>
                  `,
                )}
              </ana-list>
            </ana-card>
          </div>
        </div>
      </ana-tab>
    `;
  };

  const { resetting } = state;
  return shell(
    state,
    cardsPage,
    html`
      <div class="title">
        <ana-breadcrumb>
          <ana-breadcrumb-item label="Your money" href="#home" @click=${link(state, homePage)}></ana-breadcrumb-item>
          <ana-breadcrumb-item label="Your cards"></ana-breadcrumb-item>
        </ana-breadcrumb>
        <h1 class="ana-text-3xl-semibold" tabindex="-1">Your cards</h1>
      </div>
      <ana-tabs label="Your cards">${Object.entries(state.cards).map(view)}</ana-tabs>
      <ana-modal data-part="reset" heading="Reset limits?">
        ${resetting
          ? html`
              <p>These are the normal limits for your ${state.cards[resetting].name.toLowerCase()}:</p>
              <ana-list>
                ${Object.values(limits[resetting]).map(({ label, normal: amount }) => html`<ana-list-item><p>${label}</p><span slot="end" class="digits">${wholeMoney(amount)}</span></ana-list-item>`)}
              </ana-list>
            `
          : nothing}
        <ana-button slot="actions" @click=${reset}>Reset limits</ana-button>
        <ana-button slot="actions" variant="ghost" @click=${close}>Keep my limits</ana-button>
      </ana-modal>
    `,
  );
};
