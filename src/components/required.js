// What every field with `required` shares. The browser stops the form, and the error shows below the field, not in a bubble.
export class RequiredController {
  /**
   * @param host The component.
   * @param missing Says if nothing is filled in or chosen.
   * @param message What the error says.
   * @param anchor The control inside that the browser points to.
   */
  constructor(host, { missing, message, anchor }) {
    Object.assign(this, { host, missing, message, anchor });
    host.addController(this);
    host.addEventListener('invalid', this.handleInvalid);
  }

  hostUpdated() {
    const { host } = this;
    const empty = host.required && !host.disabled && this.missing();
    host.internals.setValidity(empty ? { valueMissing: true } : {}, empty ? this.message : '', empty ? this.anchor() : undefined);
    // Filled in now, so the error goes away. An error that the page set itself stays.
    if (!empty && this.shown && host.error === this.shown) {
      this.shown = '';
      host.error = '';
    }
  }

  handleInvalid = (event) => {
    const { host } = this;
    event.preventDefault();
    if (!host.error) host.error = this.shown = this.message;
    // Only the first field that is wrong gets the focus.
    const first = [...(host.internals.form?.elements ?? [])].find((element) => element.matches(':invalid'));
    if (first === host) host.focus();
  };
}
