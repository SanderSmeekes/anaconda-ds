// What every field with `required` shares. The browser stops the form, and the error shows below the field, not in a bubble.
export class RequiredController {
  /**
   * @param host The component.
   * @param missing Says if nothing is filled in or chosen.
   * @param message Gives the error, in the language of the page.
   * @param wrong Gives an error if something is filled in that the field cannot use. This also counts without `required`.
   * @param anchor The control inside that the browser points to.
   */
  constructor(host, { missing, message, wrong = () => '', anchor }) {
    Object.assign(this, { host, missing, message, wrong, anchor });
    host.addController(this);
    host.addEventListener('invalid', this.handleInvalid);
  }

  hostUpdated() {
    const { host } = this;
    const wrong = host.isDisabled ? '' : this.wrong();
    const empty = !wrong && host.required && !host.isDisabled && this.missing();
    this.problem = wrong || (empty ? this.message() : '');
    host.internals.setValidity(wrong ? { badInput: true } : empty ? { valueMissing: true } : {}, this.problem, this.problem ? this.anchor() : undefined);
    // Filled in now, so the error goes away, or it says what is wrong now. An error that the page set itself stays.
    if (this.shown && this.problem !== this.shown && host.error === this.shown) host.error = this.shown = this.problem;
  }

  handleInvalid = (event) => {
    const { host } = this;
    event.preventDefault();
    if (!host.error) host.error = this.shown = this.problem;
    // Only the first field that is wrong gets the focus.
    const first = [...(host.internals.form?.elements ?? [])].find((element) => element.matches(':invalid'));
    if (first === host) host.focus();
  };
}
