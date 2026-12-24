import { html } from 'lit';
import '../index.js';
import './commonroom.css';
import { cockle, knit, moons, tide } from './home-drawings.js';
import './home.css';

export default {
  title: 'Templates/Home',
  // The address stays the same, so old links still work.
  id: 'experiments-bento',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

// The links go nowhere, because there is only one page.
const stay = (event) => event.target.closest('a') && event.preventDefault();

const page = ({ brand, links, title, text, bento }) => html`
  <div class="commonroom" @click=${stay}>
    <ana-app-header brand=${brand} href="#home">${links.map((link) => html`<ana-nav-item slot="links" label=${link} href="#${link}"></ana-nav-item>`)}</ana-app-header>
    <main>
      <div class="title">
        <h1 class="ana-text-3xl-semibold">${title}</h1>
        <p class="ana-text-lg-regular muted">${text}</p>
      </div>
      ${bento}
    </main>
  </div>
`;

// Tiles that go somewhere have this, because next to each other they look the same as the ones that do not.
const goes = html`<ana-icon slot="end" icon="next"></ana-icon>`;

/**
 * For a site with something to read. Every tile shows its subject: today's tide is a drawing of today, and the shell is so close that you can count the rings.
 *
 * Low Water, the beach and the people do not exist. It is always Thursday 24 December 2026, 10:45.
 */
export const AContentSite = {
  name: 'A content site',
  render: () =>
    page({
      brand: 'Low Water',
      links: ['Stories', 'Tides', 'Finds'],
      title: 'One beach, walked every day',
      text: 'What the sea leaves behind in Marram Bay, twice a day.',
      bento: html`
        <ana-bento class="bento" layout="start">
          <ana-card>
            <h2 slot="heading"><a class="ana-link ana-link-card" href="#today">Low water is at 14:20 today</a></h2>
            ${goes}
            <p>You can walk to the wreck from 12:50 to 15:50. Take boots, because the last part stays wet.</p>
            ${tide({ now: 10.75 })}
          </ana-card>
          <ana-card>
            <p class="ana-text-4xl-semibold">6.4 <span class="ana-text-3xl-semibold">m</span></p>
            <p class="muted at-the-end">between high and low water today. That is a house with two floors.</p>
          </ana-card>
          <ana-card>
            <h2 slot="heading"><a class="ana-link ana-link-card" href="#cockle">Count the winters on a cockle</a></h2>
            ${goes}
            <p>It stops growing in the cold, and that leaves a dark ring. This one had three.</p>
            ${cockle()}
          </ana-card>
          <ana-card>
            <h2 slot="heading"><a class="ana-link ana-link-card" href="#moon">The biggest tide is on Saturday</a></h2>
            ${goes}
            <p class="muted">Two days after the full moon.</p>
            <div class="at-the-end">${moons([0.72, 0.82, 0.91, 0.97, 1])}</div>
          </ana-card>
          <ana-card>
            <figure>
              <blockquote class="ana-text-2xl-semibold">“The sea gives the beach back twice a day. I only have to be on time.”</blockquote>
              <figcaption class="ana-text-sm-regular muted">Ida Marsh, walks here since 1988</figcaption>
            </figure>
          </ana-card>
          <ana-card>
            <h2 slot="heading">New this week</h2>
            <ana-list>
              <ana-list-item><p><a class="ana-link" href="#bottle">A bottle from 1931, with the cork still in</a></p><span slot="end" class="ana-text-sm-regular muted">Wednesday</span></ana-list-item>
              <ana-list-item><p><a class="ana-link" href="#foam">Why the foam is brown in spring</a></p><span slot="end" class="ana-text-sm-regular muted">Tuesday</span></ana-list-item>
              <ana-list-item><p><a class="ana-link" href="#boot">Eleven left boots, and no right one</a></p><span slot="end" class="ana-text-sm-regular muted">Monday</span></ana-list-item>
            </ana-list>
          </ana-card>
        </ana-bento>
      `,
    }),
};

/**
 * For someone who does a job for you. Robin repairs knitted things, so the tiles are about trust, price and waiting.
 *
 * Loose Threads and the people do not exist. It is always Monday 11 January 2027.
 */
export const ASiteForAService = {
  name: 'A site for a service',
  render: () =>
    page({
      brand: 'Loose Threads',
      links: ['Prices', 'How it works', 'About Robin'],
      title: 'A hole in your favourite sweater? I knit it closed.',
      text: 'Send it with the post, or bring it to my kitchen table in Utrecht.',
      bento: html`
        <ana-bento class="bento" layout="end">
          <ana-card>
            <p class="ana-text-4xl-semibold">212</p>
            <p class="muted at-the-end">holes closed last year. Most of them were elbows.</p>
          </ana-card>
          <ana-card>
            <p class="ana-text-4xl-semibold">1 <span class="ana-text-3xl-semibold">week</span></p>
            <p class="muted at-the-end">for a small repair, from the day that I get it.</p>
          </ana-card>
          <ana-card>
            <h2 slot="heading"><a class="ana-link ana-link-card" href="#colour">A repair that you may see</a></h2>
            ${goes}
            <p>I can match the wool, or choose a colour that shows where the hole was.</p>
            ${knit()}
          </ana-card>
          <ana-card>
            <figure>
              <blockquote class="ana-text-2xl-semibold">“My grandmother made it in 1974. Now it has her stitches and Robin’s.”</blockquote>
              <figcaption class="ana-text-sm-regular muted">Tess, green cardigan</figcaption>
            </figure>
          </ana-card>
          <ana-card>
            <h2 slot="heading">What it costs</h2>
            <ana-list>
              <ana-list-item><p>Small repair</p><span slot="end">€18.00</span></ana-list-item>
              <ana-list-item><p>Big repair</p><span slot="end">€42.00</span></ana-list-item>
              <ana-list-item><p>Full repair</p><span slot="end">€95.00</span></ana-list-item>
            </ana-list>
          </ana-card>
          <ana-card>
            <h2 slot="heading">Is there room this week?</h2>
            <p>Yes, for two more. After that, your repair starts on Monday 18 January.</p>
            <ana-meter class="at-the-end" label="Repairs this week" end="4 of 6" percent="67"></ana-meter>
          </ana-card>
        </ana-bento>
      `,
    }),
};
