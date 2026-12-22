import { html, render } from 'lit';
import '../index.js';
import './stories.css';
import museum from '../blocks/images/museum.svg';
import palette from '../blocks/images/palette.svg';
import plant from '../blocks/images/plant.svg';
import letters from '../blocks/images/letters.svg';
import boat from '../blocks/images/boat.svg';
import blocks from '../blocks/images/blocks.svg';
import mail from '../blocks/images/mail.svg';
import ticket from '../components/media/ticket.mp4';
import start from '../components/media/ticket.jpg';
import { logo } from '../blocks/images/commonroom.js';

export default {
  title: 'Templates/Stories',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

const stories = [
  { id: 'museum', topic: 'Design', image: museum, title: 'A museum ticket in two steps', text: 'We took three steps out of the form, and more people finished it.', when: '14 December 2026, 4 minutes' },
  { id: 'boat', topic: 'People', image: boat, title: 'A week of work on a boat', text: 'Six people, one table and no meetings. What we made, and what we missed.', when: '9 December 2026, 5 minutes' },
  { id: 'palette', topic: 'Design', image: palette, title: 'What we learned from using fewer colours', text: 'Choosing got faster, and pages started to look like one family.', when: '2 December 2026, 6 minutes' },
  { id: 'letters', topic: 'Design', image: letters, title: 'One font for everything', text: 'Two sizes do more than two fonts. Here is how we chose.', when: '27 November 2026, 4 minutes' },
  { id: 'grow', topic: 'Technology', image: plant, title: 'Let your design system grow slowly', text: 'Start with what you use every week. The rest can wait.', when: '20 November 2026, 3 minutes' },
  { id: 'blocks', topic: 'Technology', image: blocks, title: 'Build it from parts you already have', text: 'Before you make something new, look in the box.', when: '12 November 2026, 7 minutes' },
  { id: 'mail', topic: 'People', image: mail, title: 'Who answers your email?', text: 'Three people read every message. We sat with them for a day.', when: '4 November 2026, 5 minutes' },
];

const card = ({ id, image, title, text, when }) => html`
  <ana-card variant="plain">
    <img slot="media" src=${image} alt="" />
    <h3 slot="heading"><a class="ana-link ana-link-card" href=${`#${id}`}>${title}</a></h3>
    <p>${text}</p>
    <p class="ana-text-sm-regular muted">${when}</p>
  </ana-card>
`;

const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

// There is no server, so it looks in the stories above.
const find = ({ currentTarget: search }) => {
  const typed = plain(search.value.trim());
  const found = typed ? stories.filter(({ title }) => plain(title).includes(typed)) : [];
  render(
    found.map(
      ({ id, topic, image, title }) => html`
        <ana-search-result label=${title} help=${topic} src=${image} href=${`#${id}`}></ana-search-result>
      `,
    ),
    search,
  );
};

const header = html`
  <ana-app-header brand="Commonroom" context="Stories">
    ${logo}
    <ana-search slot="search" label="Search stories" @input=${find}></ana-search>
  </ana-app-header>
`;

const view = (label, list) => html`
  <ana-tab label=${label}><div class="grid">${list.map(card)}</div></ana-tab>
`;

const signUp = async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('ana-button');
  if (button.loading) return;
  button.loading = true;
  // There is no server, so this only waits a moment.
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const done = form.nextElementSibling;
  form.hidden = true;
  done.hidden = false;
  done.focus();
};

/** One story stands out, short news is next to it, and the rest is below. Choose a topic to see fewer. */
export const Overview = {
  render: () => {
    const [first, ...rest] = stories;
    return html`
      <div class="stories">
        ${header}
        <main class="overview">
          <h1 class="ana-text-3xl-semibold">Stories</h1>
          <div class="top">
            <ana-card variant="plain">
              <img slot="media" src=${first.image} alt="" />
              <h2 slot="heading" class="ana-text-3xl-semibold"><a class="ana-link ana-link-card" href="#museum">${first.title}</a></h2>
              <p class="ana-text-lg-regular">${first.text}</p>
              <p class="ana-text-sm-regular muted">${first.when}</p>
            </ana-card>
            <ana-card class="short-news">
              <h2 slot="heading">Short news</h2>
              <ana-list>
                ${[
                  ['10:42', 'The spring newsletter goes out on 3 March', 'spring'],
                  ['09:15', 'The photo library now has 412 photos', 'photos'],
                  ['Yesterday', 'Two new people in the design team', 'team'],
                  ['Monday', 'We are closed from 24 December to 1 January', 'closed'],
                ].map(
                  ([time, title, id]) => html`
                    <ana-list-item>
                      <p class="ana-text-sm-regular muted">${time}</p>
                      <p><a class="ana-link" href=${`#${id}`}>${title}</a></p>
                    </ana-list-item>
                  `,
                )}
              </ana-list>
            </ana-card>
          </div>
          <ana-tabs label="Stories per topic">
            ${view('All', rest)} ${['Design', 'People', 'Technology'].map((topic) => view(topic, stories.filter((story) => story.topic === topic)))}
          </ana-tabs>
          <ana-card>
            <h2 slot="heading">Get the best stories on Monday</h2>
            <form style="display: grid; gap: var(--ana-space-4); max-width: 400px" novalidate @submit=${signUp}>
              <ana-text-field label="Email" name="email" type="email" autocomplete="email" help="One email a week. You can stop at any time." required></ana-text-field>
              <div><ana-button type="submit">Sign up</ana-button></div>
            </form>
            <p tabindex="-1" hidden>You are signed up. The first email comes on Monday.</p>
          </ana-card>
        </main>
      </div>
    `;
  },
};

/** A page to read. The text has lines of about 70 letters, and the images are wider than the text. */
export const Article = {
  render: () => html`
    <div class="stories article">
      ${header}
      <main>
        <article>
          <header>
            <p class="ana-text-sm-semibold"><a class="ana-link" href="#design">Design</a></p>
            <h1 class="ana-text-3xl-semibold">A museum ticket in two steps</h1>
            <p class="ana-text-xl-regular muted">We took three steps out of the form, and more people finished it. The hardest part was not the design. It was asking who needed each question.</p>
            <div class="writer">
              <ana-avatar label="Robin de Vries" aria-hidden="true"></ana-avatar>
              <div>
                <p class="ana-text-sm-semibold">Robin de Vries</p>
                <p class="ana-text-sm-regular muted">14 December 2026, 4 minutes</p>
              </div>
            </div>
          </header>

          <ana-media caption="The new page shows the museum first, and the ticket second." credit="Drawing: Sam Bakker">
            <img src=${museum} alt="A drawing of a museum with four pillars, and a pink sun behind it." />
          </ana-media>

          <div class="ana-prose">
            <p>Buying a ticket for the museum took five steps. You chose a day, made an account, filled in your address, checked everything, and then you could pay. Most people came for one painting and one hour. They got a form that felt like moving house.</p>
            <p>So we sat next to 20 visitors and watched. We did not say much. Half of them stopped at the same place: the account.</p>
            <h2>Who needs this question?</h2>
            <p>We put every question from the form on the wall. Below each one, we wrote who used the answer, and what for. Some had three names. Some had none.</p>
            <ul>
              <li><strong>The phone number</strong> was for a list that nobody had opened since 2021.</li>
              <li><strong>The address</strong> was for a paper ticket. There are no paper tickets anymore.</li>
              <li><strong>The account</strong> was for people who come often. That is one in ten.</li>
            </ul>
            <p>Taking a question out sounds easy. But every question was once a good idea of someone who still works here. So we asked, and we listened, before we removed anything.</p>
            <blockquote>
              I only wanted to see a painting.
              <footer>A visitor, in the first test</footer>
            </blockquote>
            <h2>Two steps were enough</h2>
            <p>What was left fits on two pages. First you choose a day. Then you pay, and you get your ticket by email. If you want an account, you can make one after that, with one button.</p>
          </div>

          <ana-media caption="From the front page to a ticket. Press play to see both steps." credit="Video without sound: Sam Bakker">
            <video src=${ticket} poster=${start} controls playsinline preload="none" aria-label="A ticket goes into the museum, while the sun moves over it."></video>
          </ana-media>

          <div class="ana-prose">
            <h2>What we would do again</h2>
            <p>Start on the wall, and not on a screen. A list with names is harder to argue with than a design. And test it early, with people who are in a hurry. They are the best critics you can find.</p>
            <p>The form is not done. Groups still have to call us, and that is the next thing we want to fix. <a class="ana-link" href="#groups">Tell us how you book for a group</a>.</p>
          </div>
        </article>

        <section class="more" aria-labelledby="more-stories">
          <div>
            <h2 class="ana-text-2xl-semibold" id="more-stories">More about design</h2>
            <div class="grid">${stories.filter(({ id }) => ['palette', 'letters', 'grow'].includes(id)).map(card)}</div>
            <p class="ana-text-md-semibold"><a class="ana-link" href="#stories">All stories</a></p>
          </div>
        </section>
      </main>
    </div>
  `,
};
