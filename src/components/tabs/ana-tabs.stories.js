import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Navigation/Tabs',
  id: 'components-tabs',
  component: 'ana-tabs',
  subcomponents: { 'ana-tab': 'ana-tab' },
  tags: ['draft'],
  args: { label: 'Project' },
  render: ({ label }) => html`
    <ana-tabs label=${label} style="max-width: 560px">
      <ana-tab label="Overview"><p>3 pages to review before 12 January.</p></ana-tab>
      <ana-tab label="Photos"><p>38 of 412 photos still need a description.</p></ana-tab>
      <ana-tab label="People"><p>Robin de Vries and Sam Bakker work on this project.</p></ana-tab>
    </ana-tabs>
  `,
};

export const Default = {};

/** Start with another tab open. */
export const OtherTabFirst = {
  name: 'Another tab is open',
  render: ({ label }) => html`
    <ana-tabs label=${label} style="max-width: 560px">
      <ana-tab label="Overview"><p>3 pages to review before 12 January.</p></ana-tab>
      <ana-tab label="Photos" open><p>38 of 412 photos still need a description.</p></ana-tab>
      <ana-tab label="People"><p>Robin de Vries and Sam Bakker work on this project.</p></ana-tab>
    </ana-tabs>
  `,
};

/** The tabs do not fit, so the row fades out where there is more. Press the button, swipe, or use the arrow keys. */
export const MoreThanFits = {
  name: 'More than fits',
  args: { label: 'Bills per year' },
  render: ({ label }) => html`
    <ana-tabs label=${label} style="max-width: 390px">
      ${[2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018].map(
        (year) => html`
          <ana-tab label=${year}>
            <ana-accordion variant="card">
              <ana-accordion-item help=${`Paid on 1 December ${year}`}>
                <h3 slot="heading">December ${year}</h3>
                <p>Pro, monthly: €8.00</p>
              </ana-accordion-item>
              <ana-accordion-item help=${`Paid on 1 November ${year}`}>
                <h3 slot="heading">November ${year}</h3>
                <p>Pro, monthly: €8.00</p>
              </ana-accordion-item>
            </ana-accordion>
          </ana-tab>
        `,
      )}
    </ana-tabs>
  `,
};
