import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Content/Prose',
  id: 'components-prose',
  tags: ['!autodocs', 'draft'],
};

const stay = (event) => event.preventDefault();

export const Default = {
  render: () => html`
    <div class="ana-prose">
      <h2>The form asked too much</h2>
      <p>
        We looked at 20 people who bought a ticket. Half of them stopped at the same question.
        <a class="ana-link" href="#test" @click=${stay}>Read how we did the test</a>.
      </p>
      <h3>What we took out</h3>
      <ul>
        <li>A phone number that nobody ever used.</li>
        <li>A second page, only to check the first one.</li>
        <li>An account you had to make <strong>before</strong> you could pay.</li>
      </ul>
      <blockquote>
        I only wanted to see a painting.
        <footer>A visitor, in the first test</footer>
      </blockquote>
      <p>After that, the form had two steps. More people finished it, and fewer people called the desk.</p>
    </div>
  `,
};
