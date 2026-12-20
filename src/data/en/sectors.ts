import type { Page } from '../types';

export const sectors: Page[] = [
  {
    slug: 'sectors',
    title: 'Sectors — logistics, energy, technology, investment',
    description:
      'The four areas EBI UNITED works in: transportation and logistics, energy, technology and communications, and project investment.',
    eyebrow: 'Sectors',
    h1: 'Four sectors, working as one group.',
    lede:
      'The group works where goods, energy and capital move. Each sector below says what is actually done, and where to go next.',
    blocks: [      {
        type: 'media',
        caption: 'Container stacks and berths seen from above, a channel between them.',
        alt: 'An aerial view of a container terminal with stacked containers and a water channel.',
        src: 'img/port-terminal-aerial.webp',
        provenance: 'Stock photograph, shown until the group’s own photograph is shot.',
        focal: '50% 50%',
        ratio: '16/9',
        placeholder: 'A terminal where the group’s own cargo is handled.',
      },
      {
        type: 'sectors',
        items: [
          {
            title: 'Transportation and logistics',
            text: 'Freight by sea, air and road, coordinated between port, warehouse and site, with the documents that let it move.',
            href: '/sectors/transportation',
          },
          {
            title: 'Energy',
            text: 'Field and reservoir studies, recovery projects, equipment supply, EPCC and maintenance.',
            href: '/sectors/energy',
          },
          {
            title: 'Technology and communications',
            text: 'Platforms, applications and digital automation for operators.',
            href: '/technology',
          },
          {
            title: 'Project investment',
            text: 'Holding and investment in construction, infrastructure and technology.',
            href: '/sectors/investment',
          },
        ],
      },
    ],
  },  {
    slug: 'sectors/transportation',
    title: 'Transportation and logistics',
    description:
      'Freight by sea, air and road, and logistics coordination: moving goods, equipment and people between port, warehouse and site, with the documents handled.',
    eyebrow: 'Sector',
    h1: 'Transportation and logistics',
    lede:
      'A load moved by the mode that fits it, and the distance between port, warehouse and site kept short. Chartering, road and air freight, and the paperwork that lets them move.',
    blocks: [
      {
        type: 'media',
        caption: 'Trucks queued between container stacks in a freight yard.',
        alt: 'Trucks and container stacks in a freight yard, with a gantry crane in the distance.',
        src: 'img/trucks-yard.webp',
        provenance: 'Stock photograph, shown until the group’s own photograph is shot.',
        focal: '50% 55%',
        ratio: '16/9',
        placeholder: 'A vessel the group has chartered, at berth.',
      },
      {
        type: 'prose',
        heading: 'What is handled',
        paragraphs: [
          'Transport is arranged around the delivery date rather than the departure date: what has to be on site, when the site can receive it, and which documents the gate will ask for.',
          'Logistics coordination covers what sits between the two: handling at the port, storage, sequencing of deliveries so that a site is not holding what it cannot yet install, and the paperwork that travels with the cargo.',
        ],
      },
      {
        type: 'cards',
        heading: 'Services',
        columns: 3,
        items: [
          { title: 'Road transport', text: 'Movement of goods and equipment, planned to the receiving window.' },
          { title: 'Port handling', text: 'Collection, clearance coordination and staging before onward movement.' },
          { title: 'Delivery sequencing', text: 'Getting material to site in the order the work needs it, not all at once.' },
        ],
      },
      {
        type: 'notice',
        tone: 'pending',
        text: 'Vehicle count, fleet types and warehouse capacity are not published yet. They will be added with figures the company confirms, not estimates.',
      },
      {
        type: 'prose',
        heading: 'The chartering and contract side',
        paragraphs: [
          'The group’s transport and logistics work runs on two things. Each movement is built around the load: a vessel chartered for a single project when the cargo calls for it, and road or air freight on the same job when that is what the route needs. Alongside it sit transportation and shipping contracts for the oil and gas industry, where the group’s stated priorities are efficiency and reliability, and where a missed sailing is a stopped operation.',
        ],
      },
      {
        type: 'prose',
        heading: 'How a charter is put together',
        paragraphs: [
          'Every enquiry starts with four facts: what is moving, from where to where, when it has to arrive, and what the cargo needs on board. Those four decide the vessel class, the route and the laycan before anyone discusses a rate.',
          'From there the work is the contract: the charter party, the loading and discharge terms, the documents the port will ask for, and the person who answers the phone when a berth moves by two days.',
        ],
      },
      {
        type: 'list',
        heading: 'Where the experience sits',
        items: [
          {
            title: 'Oil and gas cargo',
            text: 'Shipping contracts inside the oil and gas supply chain, where equipment and materials are on a critical path.',
          },
          {
            title: 'Project chartering',
            text: 'One-off movements where the vessel is chosen for a single load rather than a fixed liner schedule.',
          },
          {
            title: 'Repeat routes',
            text: 'The same movement done again, with the terms already agreed and the documents on file.',
          },
        ],
      },
      {
        type: 'prose',
        heading: 'What a charter is for',
        paragraphs: [
          'Chartering is offered project by project: the cargo, the route, the port and the timing decide the vessel, not a fixed schedule deciding what can be carried. The same division holds transportation and shipping contracts for the oil and gas industry, which is where most of the group’s shipping experience sits.',
        ],
      },
      {
        type: 'cta',
        heading: 'Move something',
        text: 'Tell us what is moving, where it has to be, and when the site can receive it.',
        primary: { label: 'Contact', href: '/contact' },
      },
    ],
  },
  {
    slug: 'sectors/energy',
    title: 'Energy — oil, gas and power services',
    description:
      'Energy services from EBI UNITED: field development, enhanced oil recovery, equipment supply, EPCC and maintenance, oilfield chemicals and power generation.',
    eyebrow: 'Sector',
    h1: 'Energy: oil, gas and power.',
    lede:
      'Technical work across the field life — from the study that decides where to drill, to the chemicals that keep the flow going, to the plant that turns it into power.',
    blocks: [      {
        type: 'media',
        caption: 'An engineer in a hard hat beside coated pipe sections on a site.',
        alt: 'An engineer in a white hard hat standing beside large coated pipe sections on a site.',
        src: 'img/pipeline-inspection.webp',
        provenance: 'Stock photograph, shown until the group’s own photograph is shot.',
        focal: '50% 40%',
        ratio: '4/3',
        placeholder: 'A site where the group’s energy work is delivered.',
      },      {
        type: 'prose',
        heading: 'Two halves of the same operation',
        paragraphs: [
          'The energy division works on the upstream side and the power side. Upstream is where the reservoir is understood and produced; power is where generation, infrastructure and automation are built and maintained.',
          'The two are usually sold separately by different companies. Here they sit under one division, which matters when a project needs both a field study and the electrical infrastructure to go with it.',
        ],
      },      {
        type: 'list',
        heading: 'Power generation and automation',
        items: [
          {
            title: 'Power generation',
            text: 'Construction and maintenance of power plants, energy infrastructure and electrical systems for industrial and government clients.',
          },
          {
            title: 'Digital automation',
            text: 'Monitoring and automation platforms that improve how an energy operation is run, measured and reported.',
          },
        ],
      },      {
        type: 'list',
        heading: 'Field, reservoir and production',
        items: [
          {
            title: 'Field and reservoir technical consultancy',
            text: 'Field development plan and field development feasibility review studies (FDP/FFR), reserve estimation by OOIP, and production enhancement.',
          },
          {
            title: 'Enhanced oil recovery (IOR/EOR)',
            text: 'Thermal and chemical EOR projects, and nanotechnology applications.',
          },
          {
            title: 'Equipment and materials supply',
            text: 'Artificial lift systems, completion tools, thermal wellheads, and surface instrumentation.',
          },
          {
            title: 'EPCC and infrastructure maintenance',
            text: 'Full EPCC for pipelines and facilities, plus operations and maintenance flowline integrity services.',
          },
          {
            title: 'Chemicals and sustainability',
            text: 'Manufacture of oilfield chemicals, bioremediation, and industrial wastewater treatment.',
          },
        ],
      },      {
        type: 'notice',
        tone: 'pending',
        text: 'Certifications, partner names and reference projects for the energy division are not listed yet. They will be added only where the client or partner has agreed to be named.',
      },      {
        type: 'prose',
        heading: 'Where this sits',
        paragraphs: [
          'These lines belong to the group’s energy division. The profile does not say which of the group’s companies contracts them, which certifications the division holds, or where the work has been delivered — so that is on the evidence page as an open item, not filled in here.',
        ],
      },      {
        type: 'cta',
        heading: 'Energy enquiry',
        text: 'A field study, a recovery project, a plant, or the automation on top of it.',
        primary: { label: 'Contact', href: '/contact' },
        secondary: { label: 'The group', href: '/group' },
      },
    ],
  },
  {
    slug: 'sectors/investment',
    title: 'Project investment',
    description:
      'Project investment: holding and investment in construction, infrastructure and technology ventures.',
    eyebrow: 'Sector',
    h1: 'Project investment',
    lede:
      'Capital, structure and the group’s own operating capability, brought to ventures in construction, infrastructure and technology.',
    blocks: [      {
        type: 'media',
        caption: 'Glass towers seen from street level, looking up.',
        alt: 'Glass office towers photographed from street level, looking up at their facades.',
        src: 'img/glass-towers.webp',
        provenance: 'Stock photograph, shown until the group’s own photograph is shot.',
        focal: '50% 45%',
        ratio: '4/3',
        placeholder: 'A building the group has invested in.',
      },      {
        type: 'prose',
        heading: 'The approach',
        paragraphs: [
          'The group invests where it can do more than write a cheque. That means projects inside the sectors it already operates in, with a partner who runs the day-to-day and a structure that defines who decides what before the money moves.',
          'It also means a longer view than a fund’s cycle: an investment that the group’s own companies can serve — moving its materials, building its systems, maintaining its plant — is worth more to the group than one that only produces a return.',
        ],
      },      {
        type: 'list',
        heading: 'Where the group invests',
        items: [
          { title: 'Construction', text: 'Projects with a defined scope and a credible contractor.' },
          { title: 'Infrastructure', text: 'Assets that serve a region and need patient capital.' },
          { title: 'Technology', text: 'Platforms and systems with a route to revenue, including the group’s own.' },
        ],
      },      {
        type: 'prose',
        heading: 'What the group invests in',
        paragraphs: [
          'The group invests in strategic projects in construction, infrastructure and technology. The stated approach is collaboration and foresight: partnering with clients to fund and develop scalable ventures, with sustainable growth and long-term impact as the measure rather than a quick exit.',
        ],
      },      {
        type: 'cta',
        heading: 'Bring a project',
        text: 'The outline first: what it is, where it sits, what is committed, what is missing.',
        primary: { label: 'Contact Smart Investment', href: '/contact' },
        secondary: { label: 'Project investment', href: '/sectors/investment' },
      },
    ],
  },
  {
    slug: 'rehladone',
    title: 'Rehladone — scheduled shared transport',
    description:
      'Rehladone is a shared-transport platform connecting passengers and drivers on scheduled trips, built and operated by the EBI group.',
    eyebrow: 'Platform',
    h1: 'Rehladone',
    lede:
      'A shared-transport platform built around scheduled trips: cheaper for the passenger, worthwhile for the driver, and predictable for both.',
    blocks: [      {
        type: 'prose',
        heading: 'The idea',
        paragraphs: [
          'Most ride-hailing is priced by the minute and decided at the last moment. Rehladone works the other way: trips are scheduled in advance, seats are shared, and the price is set before anyone gets in the car.',
          'That suits the daily journey — the commute, the university run, the regular hospital visit — better than a meter does. The passenger knows the cost and the departure time. The driver knows the route and the load before starting.',
        ],
      },      {
        type: 'list',
        heading: 'What the platform does',
        items: [
          { title: 'Scheduled trips', text: 'Departures planned ahead rather than requested on demand.' },
          { title: 'Shared seats', text: 'More than one passenger on the same route, which is what makes the price lower.' },
          { title: 'Savings on both sides', text: 'A lower fare for the passenger and a fuller, more predictable day for the driver.' },
        ],
      },      {
        type: 'notice',
        tone: 'pending',
        text: 'The app store links, coverage cities and launch date are not published on this site yet. They will be added when the operating company confirms them.',
      },      {
        type: 'prose',
        heading: 'As the profile describes it',
        paragraphs: [
          'Rehladone is a social digital platform for shared transportation, connecting passengers and drivers around scheduled trips. The proposition is built on three things the profile names: savings, flexibility and safety — a lower cost for the passenger, and a more affordable arrangement for the driver.',
        ],
      },      {
        type: 'cta',
        heading: 'Technology behind the platform',
        text: 'Rehladone is built on the group’s own digital capability.',
        primary: { label: 'Technology', href: '/technology' },
        secondary: { label: 'Contact', href: '/contact' },
      },
    ],
  },
  {
    slug: 'evidence',
    title: 'Evidence — licences, entities and what can be verified',
    description:
      'What EBI UNITED can evidence today: the companies, the Dubai licence number, the offices, and what is still to be published.',
    eyebrow: 'Evidence',
    h1: 'What can be checked today.',
    lede:
      'A group is trusted for what can be verified, not for what it says about itself. This page lists what is verifiable now, and what is still missing.',
    blocks: [      {
        type: 'facts',
        heading: 'Verifiable now',
        items: [
          { label: 'Egypt', value: 'Transportation and Logistics' },
          { label: 'United Arab Emirates', value: 'Smart Investment' },
          { label: 'Group brand', value: 'EBI UNITED' },
          { label: 'Dubai licence', value: '944507', note: 'Dubai licence register.' },
          { label: 'Founded', value: '2020', note: 'As recorded in the company profile.' },
        ],
      },      {
        type: 'prose',
        heading: 'Still to be published',
        paragraphs: [
          'Three things would make this page what it should be, and none of them can be invented: the names of clients who have agreed to be named, the certifications the companies actually hold, and reference projects with a date and a scope.',
          'They are listed below as open items rather than filled with something plausible. A visitor can tell the difference, and so can a procurement team.',
        ],
      },      {
        type: 'list',
        heading: 'Open items',
        items: [
          { title: 'Client references', text: 'Names and projects, with each client’s written agreement.' },
          { title: 'Certifications', text: 'ISO and sector certifications, with certificate numbers and issuing bodies.' },
          { title: 'Project record', text: 'Selected contracts with dates, scope and outcome.' },
          { title: 'Egyptian registration', text: 'The commercial registration number and tax registration for the Egyptian company.' },
          { title: 'Leadership', text: 'Board and management names, once the group decides to publish them.' },
        ],
      },      {
        type: 'prose',
        heading: 'The document this site is built from',
        paragraphs: [
          'The copy here comes from the group’s 2026 company profile: the about text, the mission and vision, the service areas, the Rehladone platform, and the Dubai contact details. It is the only public document the group has given us to work from.',
          'That sets the boundary. A claim that is in the document appears on this site. A claim that is not in it does not, however ordinary it would be for a company to make it — and where a page needs a figure the document does not carry, the page says so rather than filling the gap.',
        ],
      },      {
        type: 'facts',
        heading: 'What the document covers',
        items: [
          { label: 'Document', value: 'Company profile, 2026', note: 'Nine pages.' },
          { label: 'Sections', value: 'About, mission and vision, services, Rehladone, contact' },
          { label: 'Contact route', value: '+971 55 724 3353', note: 'info@ebiunited.com' },
          { label: 'Website', value: 'ebiunited.com' },
        ],
      },      {
        type: 'cta',
        heading: 'Need a document we have not published?',
        text: 'Licences, registration certificates and references can be provided directly for a tender or a due-diligence file.',
        primary: { label: 'Request documents', href: '/contact' },
        secondary: { label: 'Investor information', href: '/investors' },
      },
    ],
  },
  {
    slug: 'investors',
    title: 'Investor relations',
    description:
      'Investor information for EBI UNITED: group structure, investment approach, and the route for institutional enquiries.',
    eyebrow: 'Investors',
    h1: 'Investor relations',
    lede:
      'How the group is structured, what it invests in, and who to speak to about a position, a partnership or a project.',
    blocks: [      {
        type: 'media',
        caption: 'Towers and a construction crane over a financial district.',
        alt: 'Glass towers and a construction crane seen over a city financial district.',
        src: 'img/financial-district.webp',
        provenance: 'Stock photograph, shown until the group’s own photograph is shot.',
        focal: '50% 45%',
        ratio: '16/9',
        placeholder: 'The group’s own figures, presented where an investor can check them.',
      },
      {
        type: 'prose',
        heading: 'The structure in one paragraph',
        paragraphs: [
          'EBI UNITED is the group brand. The operating work sits in the companies named on the group page: transportation and logistics covers freight and passenger transport by land, sea and air; smart investment covers holding and investment activity. Technology and communications are delivered as a shared capability across both rather than as a separate entity.',
        ],
      },
      {
        type: 'cards',
        heading: 'For investors',
        columns: 2,
        items: [
          { title: 'Group profile', text: 'The company profile document, in English and Arabic, is being rebuilt on the current identity and will be downloadable here.', pending: true },
          { title: 'Governance', text: 'Board composition, decision rights and reporting lines will be published once the group confirms them.', pending: true },
        ],
      },
      {
        type: 'prose',
        heading: 'Enquiries',
        paragraphs: [
          'Institutional enquiries, partnership proposals and due-diligence requests go to the group and are routed from there. Documents that cannot be published — licences, registration certificates, references — are provided directly under an NDA where one is needed.',
        ],
      },
      {
        type: 'cta',
        heading: 'Speak to the group',
        text: 'One route in, whatever the question.',
        primary: { label: 'Contact', href: '/contact' },
        secondary: { label: 'Evidence', href: '/evidence' },
      },
    ],
  },
  {
    slug: 'contact',
    title: 'Contact EBI UNITED — Cairo and Dubai',
    description:
      'Contact EBI UNITED: transportation and logistics for shipping, chartering and freight, smart investment for investment and group enquiries.',
    eyebrow: 'Contact',
    h1: 'Two offices, one route in.',
    lede:
      'Tell us which company the enquiry belongs to, or send it to the group and it will be routed.',
    blocks: [      {
        type: 'media',
        caption: 'A reception desk in an empty, light office entrance.',
        alt: 'An empty office reception with a wooden desk and glass partitions.',
        src: 'img/office-reception.webp',
        provenance: 'Stock photograph, shown until the group’s own photograph is shot.',
        focal: '50% 55%',
        ratio: '3/2',
        placeholder: 'The group’s reception, once the address is published.',
      },
      {
        type: 'cards',
        heading: 'Offices',
        columns: 2,
        items: [
          {
            title: 'Dubai office',
            text: 'Investment, holding activity and group enquiries.\n+971 55 724 3353\ninfo@ebiunited.com',
            tag: 'United Arab Emirates',
          },
          {
            title: 'Cairo office',
            text: 'Freight, passengers, chartering and logistics.\n49 Abbas El Akkad Street, Nasr City, Cairo\n+20 115 085 9031',
            tag: 'Egypt',
          },
        ],
      },
      {
        type: 'prose',
        heading: 'What to send',
        paragraphs: [
          'For a charter or a movement: the cargo, the ports, the dates and the volume. For a project or an investment: what it is, where it sits, what is committed and what is missing. For a tender or due diligence: the document list and the deadline.',
          'A short, specific first message gets a useful answer. A general introduction gets a general one.',
        ],
      },
      {
        type: 'form',
        heading: 'Send an enquiry',
        intro:
          'Pick the topic and the message is addressed to the field that handles it — transportation and logistics for freight, passengers and energy; smart investment for investment, technology and group enquiries.',
        note:
          'This form composes the message in your own email app and sends it from your address. Nothing is stored on this site, which is why it works without a server or a third-party form service. A form that posts directly to the group can replace it later without changing this page.',
      },
    ],
  },
  {
    slug: 'legal/privacy',
    title: 'Privacy notice',
    description: 'How EBI UNITED handles personal data collected through this website.',
    eyebrow: 'Legal',
    h1: 'Privacy notice',
    updated: '2026-12-18',
    blocks: [
      {
        type: 'notice',
        tone: 'pending',
        text: 'Draft. This notice describes what the site does today. It must be reviewed against Egyptian and UAE data-protection law, and against the group’s registered details, before the site is published on a public domain.',
      },
      {
        type: 'prose',
        heading: 'What this site collects',
        paragraphs: [
          'This site sets no advertising cookies and runs no third-party tracking scripts. It loads its fonts and images from its own server, so reading a page does not send a request to another company.',
          'If you email the address on the contact page, the message and the address it came from are held by the office that receives it, for as long as it takes to answer and to keep a record of the enquiry.',
        ],
      },
      {
        type: 'prose',
        heading: 'Your rights',
        paragraphs: [
          'You can ask what personal data the group holds about you, ask for a copy, ask for a correction, or ask for it to be deleted. Write to info@ebiunited.com and say what you want; the request is answered by the office that holds the data.',
        ],
      },
      {
        type: 'prose',
        heading: 'Controller',
        paragraphs: [
          'The company responsible for the data depends on which office you dealt with: E B I Smart Investment L.L.C in Dubai, or E B I for Transportation and Logistics Services in Cairo. Registered details for both are being added to this page.',
        ],
      },
    ],
  },
  {
    slug: 'legal/terms',
    title: 'Terms of use',
    description: 'The terms on which this website is provided.',
    eyebrow: 'Legal',
    h1: 'Terms of use',
    updated: '2026-12-18',
    blocks: [
      {
        type: 'notice',
        tone: 'pending',
        text: 'Draft. To be reviewed with the group’s legal adviser, including the governing law and the registered details of each company, before publication on a public domain.',
      },
      {
        type: 'prose',
        heading: 'This site is information, not an offer',
        paragraphs: [
          'Everything on this site describes the group and its companies. It is not an offer to sell, a solicitation to invest, or a commitment to provide a service. Any engagement is governed by the contract signed with the relevant company, not by these pages.',
        ],
      },
      {
        type: 'prose',
        heading: 'Accuracy',
        paragraphs: [
          'The group keeps this site as accurate as it can, and corrects errors when they are found. Figures, service lists and availability can change without notice. Where a detail is not yet confirmed it is marked as such rather than presented as fact.',
        ],
      },
      {
        type: 'prose',
        heading: 'Content and marks',
        paragraphs: [
          'The text, the identity and the marks on this site belong to the group. You may read, quote and link to the site; you may not present its content as your own or use the marks without written permission.',
        ],
      },
    ],
  },
  {
    slug: 'legal/cookies',
    title: 'Cookies',
    description: 'What this website stores in your browser.',
    eyebrow: 'Legal',
    h1: 'Cookies',
    updated: '2026-12-18',
    blocks: [
      {
        type: 'prose',
        heading: 'What is stored',
        paragraphs: [
          'This site uses no advertising or analytics cookies. It stores one preference: the language you last chose, so that the next page you open is in the same language. That value stays in your browser and is not sent anywhere.',
          'If analytics or a consent banner is added later, this page will list what is set, what it is for, and how long it lasts, before it goes live.',
        ],
      },
      {
        type: 'prose',
        heading: 'Removing it',
        paragraphs: [
          'Clearing site data in your browser removes the stored language preference. Nothing else is kept.',
        ],
      },
    ],
  },
];
