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
        text: 'No notes have been published yet. The first ones are being written by the group’s teams; nothing is being posted to fill the page in the meantime.',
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
      'Working at EBI UNITED: the two operating companies, what they hire for, and how to send an application when nothing is advertised.',
    eyebrow: 'Careers',
    h1: 'Work where the cargo actually moves.',
    lede:
      'The group hires in Egypt and the UAE, across shipping and logistics, energy services, technology and finance. Openings are posted here as they open.',
    blocks: [      {
        type: 'media',
        caption: 'Colleagues talking around a table in a glass-walled office.',
        alt: 'A group of people talking around a table in a glass-walled office.',
        src: 'img/office-team-meeting.webp',
        provenance: 'Stock photograph, shown until the group’s own photograph is shot.',
        focal: '82% 50%',
        ratio: '3/2',
        placeholder: 'People at work in one of the group’s offices.',
      },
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
          'Applications go to the field that would employ you: transportation and logistics for shipping, transport and freight, smart investment for holding and investment. Say which in your message.',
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
  {
    slug: 'clients',
    title: 'Clients and work',
    description:
      'Who the group has worked for, by sector and country, with the scope of the work. Names are published as each client agrees to be named.',
    eyebrow: 'Clients',
    h1: 'The record, as it is being assembled.',
    lede:
      'Every row on this page is a place a real engagement will sit: the client, the sector, the country, the year and what the group did. Until a client agrees to be named, the row says so rather than inventing one.',
    blocks: [      {
        type: 'media',
        caption: 'Workers and a forklift between loaded racks in a warehouse.',
        alt: 'Warehouse workers and a forklift moving pallets between loaded racks.',
        src: 'img/warehouse-team.webp',
        provenance: 'Stock photograph, shown until the group’s own photograph is shot.',
        focal: '50% 50%',
        ratio: '3/2',
        placeholder: 'A client’s cargo moving through a warehouse the group runs.',
      },
      {
        type: 'prose',
        heading: 'What the record will hold',
        paragraphs: [
          'Five facts per engagement: who the client is, which sector the work sat in, the country it was delivered in, the year, and the scope in a sentence. That is enough for someone deciding whether the group has done their kind of work before, and it is the least a client should expect a supplier to be able to prove.',
          'Nothing is listed here that the group cannot put a document behind. Where a client has asked not to be named, the row will say that rather than describing the work in a way that identifies them anyway.',
        ],
      },
      {
        type: 'list',
        heading: 'The shape of the record',
        items: [
          { title: 'Energy — Egypt', text: 'Client, year and scope to be confirmed.' },
          { title: 'Transportation and logistics — Egypt', text: 'Client, year and scope to be confirmed.' },
          { title: 'Energy — United Arab Emirates', text: 'Client, year and scope to be confirmed.' },
          { title: 'Project investment — United Arab Emirates', text: 'Client, year and scope to be confirmed.' },
          { title: 'Technology and communications — Egypt', text: 'Client, year and scope to be confirmed.' },
        ],
      },
      {
        type: 'notice',
        tone: 'pending',
        text: 'No engagement is published here yet. The rows above are the structure, not a claim: they will carry names, years and scope as the group confirms each one in writing.',
      },
      {
        type: 'cta',
        heading: 'Work with the group',
        text: 'Tell us what the work is and where it sits. You will get an answer from the person responsible for it.',
        primary: { label: 'Contact', href: '/contact' },
      },
    ],
  },
];
