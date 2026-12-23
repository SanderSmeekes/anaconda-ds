import { LitElement, css, nothing } from 'lit';

/**
 * One step in an `ana-stepper`. The stepper draws it, and knows if it is done.
 *
 * @element ana-step
 * @rule The `label` MUST say what the step is about, in one to three words, like "Address" or "Day and time". The title of the step is the question.
 * @keyboard none - It does nothing on its own. The stepper has the keys.
 */
export class AnaStep extends LitElement {
  static properties = {
    label: {},
    help: {},
  };

  static styles = css`
    :host {
      display: none;
    }
  `;

  constructor() {
    super();
    /** The name of the step. */
    this.label = '';
    /** One short line below the name. You only see it when the stepper is vertical. */
    this.help = '';
  }

  updated() {
    this.closest('ana-stepper')?.requestUpdate();
  }

  render() {
    return nothing;
  }
}

customElements.define('ana-step', AnaStep);
