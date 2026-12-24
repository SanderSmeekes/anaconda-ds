import { appointmentPage, bookedVisit, cancelledPage, detailsPage, newVisit, treatmentPage, whenPage } from './appointments.js';

export default {
  title: 'Prototypes/The Good Cut',
  // The address stays the same, so old links still work.
  id: 'templates-appointments',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** Start here. It is one flow, so you can walk from the treatment to an appointment, and then change or cancel it. */
export const Treatment = { name: 'Book: treatment', render: () => treatmentPage(newVisit()) };

/** You only see times that are long enough. Try it: choose Tuesday, which has many times, or Another day and then a Sunday. */
export const DayAndTime = { name: 'Book: day and time', render: () => whenPage(newVisit({ treatment: 'cut', day: '2027-01-20' })) };

/** What you book is below the title. Try it: book without filling in anything. */
export const Details = { name: 'Book: your details', render: () => detailsPage(newVisit({ treatment: 'cut', day: '2027-01-20', time: '14:30' })) };

/** It is booked. The link in the email opens this page too. Try it: change the treatment to Highlights, which is too long for 16:00, or cancel. */
export const Appointment = { name: 'Your appointment', render: () => appointmentPage(bookedVisit()) };

/** After cancelling. Try it: book a new one, and your details are still there. */
export const Cancelled = { render: () => cancelledPage(bookedVisit()) };
