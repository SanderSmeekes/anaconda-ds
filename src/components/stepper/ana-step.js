import { LitElement, css, nothing } from 'lit';

/**
 * One step in an `ana-stepper`. The stepper draws it, and knows if it is done.
 *
 * @element ana-step
 * @rule The `label` MUST say what someone does in this step, in one to three words.
 * @keyboard none - A step only shows where you are, so the keyboard skips it.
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
