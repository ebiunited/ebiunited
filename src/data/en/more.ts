import type { Page } from '../types';

export const more: Page[] = [
  {
    slug: 'insights',
    title: 'Insights — operational and market notes',
    description:
      'Short notes from the group’s operating companies on shipping, logistics, energy and investment in Egypt and the UAE.',
    eyebrow: 'Insights',
    h1: 'Notes from the work.',
    lede:
      'Short pieces written by the people running the operations: what changed in a route, a market or a contract, and what it means for a client.',
    blocks: [
      {
        type: 'prose',
        heading: 'What will be published here',
        paragraphs: [
          'Not commentary for its own sake. The useful version of this page is three or four notes a year, each one specific enough to act on: a change in port handling, a shift in charter rates on a route the group runs, a lesson from a project that went differently than planned.',
          'Anything published here carries the name of the person who wrote it and the company they work for. A group that will not sign its own observations should not publish them.',
        ],
      },
      {
        type: 'notice',
        tone: 'pending',
        text: 'No notes have been published yet. The first ones are being written by the Cairo and Dubai teams; nothing is being posted to fill the page in the meantime.',
      },
      {
        type: 'list',
        heading: 'Planned first notes',
        items: [
          { title: 'Chartering in a tight market', text: 'How vessel availability changes what a project schedule can promise.' },
          { title: 'Moving equipment into a live site', text: 'Sequencing deliveries when the site cannot store what it has not yet installed.' },
          { title: 'What a field study actually decides', text: 'Where the money is committed in an upstream project, and where it is still reversible.' },
        ],
      },
      {
        type: 'cta',
        heading: 'Something specific you want covered?',
        text: 'Send the question. If it is one other clients are asking too, it becomes a note.',
        primary: { label: 'Contact', href: '/contact' },
        secondary: { label: 'Sectors', href: '/sectors' },
      },
    ],
  },
  {
    slug: 'careers',
    title: 'Careers at EBI UNITED',
    description:
      'Working at EBI UNITED: the two operating companies in Egypt and the UAE, what they hire for, and how to send an application when nothing is advertised.',
    eyebrow: 'Careers',
    h1: 'Work where the cargo actually moves.',
    lede:
      'The group hires in Egypt and the UAE, across shipping and logistics, energy services, technology and finance. Openings are posted here as they open.',
    blocks: [
      {
        type: 'notice',
        tone: 'pending',
        text: 'There are no open vacancies at present. Rather than list roles that do not exist, this page stays empty until a position is approved — then it appears here with the company, the location and the reporting line.',
      },
      {
        type: 'prose',
        heading: 'Sending an application anyway',
        paragraphs: [
          'Speculative applications are read. Send a CV and two lines on what you have done that is relevant to the work — a route you ran, a plant you maintained, a system you shipped — to info@ebicompany.com, and put the role or discipline in the subject line.',
          'Applications go to the company that would employ you: EBI Transport & Logistics in Cairo, or EBI Smart Investments in Dubai. Say which one in your message.',
        ],
      },
      {
        type: 'list',
        heading: 'What the group hires for',
        items: [
          { title: 'Shipping and logistics', text: 'Chartering, freight coordination, port and customs handling.' },
          { title: 'Energy services', text: 'Field and reservoir engineering, equipment supply, EPCC and maintenance.' },
          { title: 'Technology', text: 'Platform and application engineering, automation and data.' },
          { title: 'Finance and administration', text: 'Contract, treasury and holding-company functions.' },
        ],
      },
      {
        type: 'cta',
        heading: 'No role listed that fits?',
        text: 'Write anyway. Say what you do and where you are.',
        primary: { label: 'Email the group', href: '/contact' },
        secondary: { label: 'The group', href: '/group' },
      },
    ],
  },
];
