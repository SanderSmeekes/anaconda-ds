import { html, render } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { follow, header, stories } from './commonroom.js';
import museum from '../blocks/images/museum.svg';
import ticket from '../components/media/ticket.mp4';
import start from '../components/media/ticket.jpg';
import './stories.css';

const card = ({ id, image, title, text, when }) => html`
  <ana-card variant="plain">
    <img slot="media" src=${image} alt="" />
    <h3 slot="heading"><a class="ana-link ana-link-card" href=${`#${id}`}>${title}</a></h3>
    <p>${text}</p>
    <p class="ana-text-sm-regular muted">${when}</p>
  </ana-card>
`;

const topics = ['Design', 'People', 'Technology'];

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

export const storiesPage = (chosen = []) => {
  const [first, ...rest] = stories;
  const shown = rest.filter(({ topic }) => !chosen.length || chosen.includes(topic));
  const choose = ({ currentTarget }) => render(storiesPage(currentTarget.value), currentTarget.closest('.stories').parentElement);
  return html`
    <div class="stories" @click=${follow}>
      ${header('', 'stories')}
      <main class="overview">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">Stories</h1>
        <div class="top">
          <ana-card variant="plain">
            <img slot="media" src=${first.image} alt="" />
            <h2 slot="heading" class="ana-text-3xl-semibold"><a class="ana-link ana-link-card" href="#museum">${first.title}</a></h2>
            <p class="ana-text-lg-regular">${first.text}</p>
            <p class="ana-text-sm-regular muted">${first.when}</p>
          </ana-card>
          <ana-card class="short-news">
            <h2 slot="heading">Short news</h2>
            <ana-timeline>
              ${[
                ['10:42', 'The spring newsletter goes out on 3 March', 'spring'],
                ['09:15', 'The photo library now has 412 photos', 'photos'],
                ['Yesterday', 'Two new people in the design team', 'team'],
                ['Monday', 'We are closed from 24 December to 1 January', 'closed'],
              ].map(([time, title, id]) => html`<ana-timeline-item time=${time} heading=${title} href=${`#${id}`}></ana-timeline-item>`)}
            </ana-timeline>
          </ana-card>
        </div>
        <section class="more-stories" aria-labelledby="more-stories">
          <div class="choose">
            <h2 class="ana-text-2xl-semibold" id="more-stories">More stories</h2>
            <ana-filter label="Topics" .value=${chosen} @change=${choose}>
              ${topics.map((topic) => html`<ana-filter-option label=${topic} value=${topic} count=${rest.filter((story) => story.topic === topic).length}></ana-filter-option>`)}
            </ana-filter>
            <p class="ana-text-sm-regular muted" role="status">${shown.length} ${shown.length === 1 ? 'story' : 'stories'}</p>
          </div>
          <div class="grid">${repeat(shown, ({ id }) => id, card)}</div>
        </section>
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
};

const museumStory = ({ title, topic }) => ({
  title,
  topic,
  introduction: 'We took three steps out of the form, and more people finished it. The hardest part was not the design. It was asking who needed each question.',
  body: html`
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
  `,
});

// Only one story is written. The others show their drawing and the first lines.
const otherStory = ({ image, title, text, topic }) => ({
    title,
    topic,
    introduction: text,
    body: html`
      <ana-media><img src=${image} alt="" /></ana-media>
      <div class="ana-prose"><p>This is an example, so the rest of this story is not here. <a class="ana-link" href="#museum">A museum ticket in two steps</a> is a complete one.</p></div>
    `,
});

export const articlePage = (id = 'museum') => {
  const story = stories.find((one) => one.id === id);
  const { title, topic, introduction, body } = id === 'museum' ? museumStory(story) : otherStory(story);
  const same = stories.filter((one) => one.topic === topic && one !== story);
  const more = [...same, ...stories.filter((one) => one !== story && !same.includes(one))].slice(0, 3);
  return html`
  <div class="stories article" @click=${follow}>
    ${header('', 'stories')}
    <main>
      <article>
        <header>
          <ana-breadcrumb>
            <ana-breadcrumb-item label="Stories" href="#stories"></ana-breadcrumb-item>
            <ana-breadcrumb-item label=${title}></ana-breadcrumb-item>
          </ana-breadcrumb>
          <h1 class="ana-text-3xl-semibold" tabindex="-1">${title}</h1>
          <p class="ana-text-xl-regular muted">${introduction}</p>
          <div class="writer">
            <ana-avatar label="Robin de Vries" aria-hidden="true"></ana-avatar>
            <div>
              <p class="ana-text-sm-semibold">Robin de Vries</p>
              <p class="ana-text-sm-regular muted">${story.when}</p>
            </div>
          </div>
        </header>

        ${body}
      </article>

      <section class="more" aria-labelledby="more-stories">
        <div>
          <h2 class="ana-text-2xl-semibold" id="more-stories">More about ${topic.toLowerCase()}</h2>
          <div class="grid">${more.map(card)}</div>
          <p class="ana-text-md-semibold"><a class="ana-link" href="#stories">All stories</a></p>
        </div>
      </section>
    </main>
  </div>
`;
};
