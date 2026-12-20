import type { Page } from '../types';

export const core: Page[] = [
  {
    slug: '',
    title: 'EBI UNITED — transport, energy and investment in Egypt and the UAE',
    description:
      'EBI UNITED moves freight and people by land, sea and air, and works across transport, energy, technology and investment as one group, under one standard of delivery.',
    eyebrow: 'United for Growth',
    h1: 'One group. Four sectors. United for Growth.',
    lede:
      'Shipping, logistics, transportation, energy, technology and financial services, delivered under one accountable standard across Egypt and the UAE.',
    blocks: [
      {
        type: 'sectors',
        heading: 'What the group does',
        intro: 'Six areas of work, one set of commitments.',
        items: [
          {
            title: 'Sea and air freight',
            text: 'Vessels chartered for a single project when the cargo calls for it, and air freight on the same movement.',
            href: '/sectors/transportation',
          },
          {
            title: 'Transport and logistics',
            text: 'Goods and people moved by road between port, warehouse and site, with the paperwork and the schedule handled.',
            href: '/sectors/transportation',
          },
          {
            title: 'Energy',
            text: 'Field studies, recovery projects, equipment supply, and engineering and maintenance for oil, gas and power.',
            href: '/sectors/energy',
          },
          {
            title: 'Technology and communications',
            text: 'Platforms, applications and automation systems, built by the group for its own operations and for clients.',
            href: '/technology',
          },
          {
            title: 'Project investment',
            text: 'Capital and development for construction, infrastructure and technology ventures.',
            href: '/sectors/investment',
          },
          {
            title: 'Rehladone',
            text: 'A scheduled shared-transport platform connecting passengers and drivers.',
            href: '/rehladone',
          },
        ],
      },
      {
        type: 'entities',
        heading: 'Companies',
        intro:
          'EBI UNITED is the group brand. Each company below runs its own field and answers for its own contracts.',
        items: [
          {
            name: 'EBI Transport & Logistics',
            legalName: 'E B I for Transportation and Logistics Services',
            location: 'Cairo, Egypt',
            text: 'Freight and passenger transport, logistics and vessel chartering, including contracts for oil and gas cargo.',
            href: '/transport-logistics',
            meta: 'Egypt',
          },
          {
            name: 'EBI Smart Investments',
            legalName: 'E B I Smart Investment L.L.C',
            location: 'Dubai, United Arab Emirates',
            text: 'Holding and investment across construction, infrastructure and technology.',
            href: '/smart-investments',
            meta: 'Licence 944507',
          },
        ],
      },
      {
        type: 'prose',
        heading: 'Why one standard',
        paragraphs: [
          'A group that charters vessels, moves cargo, develops energy projects and invests capital is judged on one thing: whether what it promised is what happened. That is why both companies are presented under one standard — one way of quoting, one way of reporting, one way of answering when something goes wrong.',
          'The legal names stay where they belong, on contracts, invoices, licences and customs papers. EBI UNITED sits above them as the group brand, so that a client, a bank or a ministry meets one identity and can follow it to the company that signs.',
        ],
      },
      {
        type: 'facts',
        heading: 'The group today',
        items: [
          { label: 'Founded', value: '2020', note: 'As recorded in the company profile.' },
          { label: 'Operating companies', value: 'Two' },
          { label: 'Group brand', value: 'EBI UNITED' },
        ],
      },
      {
        type: 'notice',
        tone: 'pending',
        text: 'Photography of the fleet, the warehouse and the port is being produced. Until it exists, this site shows reserved frames rather than stock images of someone else’s operation.',
      },
      {
        type: 'cta',
        heading: 'Start with the company that fits the work.',
        text: 'Transportation and logistics for freight, passengers and vessel chartering. Smart investment for holding and investment activity. Either route reaches the group.',
        primary: { label: 'Contact the group', href: '/contact' },
        secondary: { label: 'See the evidence', href: '/evidence' },
      },
    ],
  },
  {
    slug: 'group',
    title: 'The group — what it coordinates, and how it is organised',
    description:
      'How EBI UNITED coordinates shipping, logistics, energy, technology and investment, and how the work is organised and decided.',
    eyebrow: 'The group',
    h1: 'The group behind the sectors.',
    lede:
      'EBI UNITED is the group brand. Shipping, logistics, energy, technology and investment are run as connected fields, with one standard for how work is proposed, delivered and reported. How that is organised, and who decides what, is set out below.',
    blocks: [            {
        type: 'media',
        caption: 'A team around a boardroom table, city windows behind them.',
        alt: 'Five colleagues at a boardroom table with a city view behind them.',
        src: 'img/boardroom-meeting.webp',
        provenance: 'Stock photograph, shown until the group’s own photograph is shot.',
        focal: '50% 28%',
        ratio: '16/9',
      },
      {
        type: 'prose',
        heading: 'How the group is built',
        paragraphs: [
          'There are two layers, and keeping them apart is deliberate. The brand layer is EBI UNITED: one name, one place to start a conversation. The operating layer is the two companies that sign the contracts and appear on invoices and customs papers.',
          'That structure protects what each company has already built: its own registration, its own record, its own name. Neither has to be renamed for the group to be understood.',
          'The group’s stated scope covers shipping, logistics, transportation, oil and energy, technology and financial services.',
        ],
      },      {
        type: 'facts',
        heading: 'At a glance',
        items: [
          { label: 'Group brand', value: 'EBI UNITED' },
          { label: 'Founded', value: '2020', note: 'As recorded in the company profile.' },
          { label: 'Egypt', value: 'Transportation and Logistics' },
          { label: 'United Arab Emirates', value: 'Smart Investment' },
          { label: 'Shared capability', value: 'Technology and communications' },
        ],
      },      {
        type: 'entities',
        heading: 'Companies',
        items: [
          {
            name: 'EBI Transport & Logistics',
            legalName: 'E B I for Transportation and Logistics Services',
            text: 'Transport, shipping and logistics services, including ship chartering and oil and gas shipping contracts.',
            href: '/transport-logistics',
          },
          {
            name: 'EBI Smart Investments',
            legalName: 'E B I Smart Investment L.L.C',
            text: 'Holding and investment activity across construction, infrastructure and technology.',
            href: '/smart-investments',
          },
        ],
      },      {
        type: 'prose',
        heading: 'How decisions are taken',
        paragraphs: [
          'Each company runs its own operations and answers for its own contracts. The group sets the standard both work to: how a proposal is written, how a commitment is recorded, how a delay is reported before the client has to ask.',
          'Anything that binds the group financially is decided by the company that signs it. This site does not describe an ownership structure beyond that.',
        ],
      },      {
        type: 'notice',
        tone: 'pending',
        text: 'Board and leadership names, and the group’s registered holding entity, are not published yet. Both are marked for confirmation before the site goes on a public domain.',
        tbc: 'leadership',
      },      {
        type: 'prose',
        heading: 'In the group’s own words',
        paragraphs: [
          'The group describes itself as working on business services and solutions: intelligent platforms, applications, marine services, and strategic project investment. Since its founding in 2020 the stated aim has been to answer the needs of contemporary markets with electronic solutions and smart systems, and to keep sustainable practice at the front of its operations.',
          'That is the description the group gives of itself. It does not put numbers behind it: no headcount, no revenue, no fleet size, no client list. Those are listed as open items on the evidence page rather than estimated here.',
        ],
      },      {
        type: 'prose',
        heading: 'Mission and vision',
        paragraphs: [
          'The mission: to deliver solutions across energy, technology and logistics, and through innovation and partnership to help clients reach operational excellence while contributing to sustainable and inclusive economic growth.',
          'The vision: to be a global authority in next-generation digital services and intelligent systems, with integrated solutions that drive social impact, economic growth and environmental responsibility across local and international markets.',
        ],
      },      {
        type: 'cta',
        heading: 'Questions about the group?',
        text: 'Institutional, partnership and supplier enquiries all reach the same office first.',
        primary: { label: 'Contact', href: '/contact' },
        secondary: { label: 'Investor information', href: '/investors' },
      },
    ],
  },
  {
    slug: 'transport-logistics',
    theme: 'egypt',
    title: 'EBI Transport & Logistics — Egypt',
    description:
      'EBI Transport & Logistics, Cairo: freight and passenger transport by land, sea and air, vessel chartering for individual projects, shipping contracts for oil and gas, and logistics across Egypt.',
    eyebrow: 'Egypt · Operating company',
    h1: 'EBI Transport & Logistics',
    lede:
      'Transport and logistics from Cairo: goods and people moved by road, sea and air, vessel chartering built around individual projects, and long experience in shipping contracts for the oil and gas industry.',
    blocks: [      {
        type: 'media',
        caption: 'A container ship alongside, cranes ranged along the quay.',
        alt: 'Container stacks under gantry cranes with a container vessel alongside.',
        src: 'img/container-ship-berth.webp',
        provenance: 'Stock photograph, shown until a chartered vessel is shot.',
        focal: '50% 60%',
        placeholder:
          'A vessel alongside at Alexandria with cargo handling in frame, or the yard with trucks loading — daylight, wide, the group’s own equipment.',
        ratio: '16/9',
      },      {
        type: 'prose',
        heading: 'What the company does',
        paragraphs: [
          'The company moves goods and equipment by road, sea and air, and arranges the vessels that carry them. Chartering is handled project by project: the cargo, the route, the port and the timing decide the vessel, rather than a fixed schedule deciding what can be carried.',
          'Most of that work sits in the oil and gas supply chain, where a missed sailing is a stopped operation. The company’s record there is the reason clients keep coming back to it for the next contract.',
        ],
      },      {
        type: 'cards',
        heading: 'Services',
        columns: 3,
        items: [
          {
            title: 'Vessel chartering',
            text: 'Vessel selection and charter for a single project or a repeat route, alongside road and air freight on the same movement, with the terms and documents that go with it.',
          },
          {
            title: 'Transport and shipping contracts',
            text: 'Contract carriage for oil and gas cargo, planned around loading windows and site requirements.',
          },
          {
            title: 'Logistics coordination',
            text: 'The parts between the port and the site: scheduling, handling, and the paperwork that lets cargo move.',
          },
        ],
      },      {
        type: 'facts',
        heading: 'The company',
        items: [
          { label: 'Legal name', value: 'E B I for Transportation and Logistics Services' },
          { label: 'Base', value: 'Cairo, Egypt' },
          { label: 'Focus', value: 'Shipping, transport and logistics' },
          { label: 'Group', value: 'EBI UNITED' },
        ],
      },      {
        type: 'notice',
        tone: 'pending',
        text: 'Fleet details, vessel classes, annual tonnage and the Egyptian commercial registration number are not published here yet. They are the first items to add once the company confirms the figures — a number with no source behind it is worse than no number.',
        tbc: 'transport-fleet',
      },      {
        type: 'prose',
        heading: 'The division’s own description',
        paragraphs: [
          'Transportation and logistics is presented as moving goods and resources reliably: ship chartering customised for individual projects, with the right vessel for each task, and transportation and shipping contracts for the oil and gas industry. The stated priorities are efficiency and reliability — a supply chain that runs on time.',
        ],
      },      {
        type: 'cta',
        heading: 'Shipping or moving something?',
        text: 'Send the cargo, the route and the date. The answer comes back with a vessel and a price, or with the reason it cannot be done.',
        primary: { label: 'Contact Transportation and Logistics', href: '/contact' },
        secondary: { label: 'Shipping and chartering', href: '/sectors/transportation' },
      },
    ],
  },
  {
    slug: 'smart-investments',
    theme: 'uae',
    title: 'EBI Smart Investments — Dubai',
    description:
      'EBI Smart Investments, Dubai: holding and investment activity across construction, infrastructure and technology. Licence 944507.',
    eyebrow: 'United Arab Emirates · Operating company',
    h1: 'EBI Smart Investments',
    lede:
      'Holding and investment from Dubai, in construction, infrastructure and technology, alongside the group’s operating companies.',
    blocks: [      {
        type: 'media',
        caption: 'Glass towers and a construction crane over a financial district.',
        alt: 'Glass towers and a construction crane seen over a city financial district.',
        src: 'img/financial-district.webp',
        provenance: 'Stock photograph, shown until one of the group’s projects is shot.',
        focal: '50% 60%',
        placeholder:
          'A site under construction in Dubai with the group’s work visible in frame, or the office with the project record open on the table — daylight, wide, no stock imagery.',
        ratio: '16/9',
      },      {
        type: 'prose',
        heading: 'What the company does',
        paragraphs: [
          'The Dubai company holds and invests. Its licence covers holding and subsidiary management in trade, transport, contracting and finance, which is the structure the group uses to take a position in a project rather than only bid for the work.',
          'In practice that means partnering with operators who have the project and the local knowledge, and bringing capital, structure and the group’s own capability to it.',
        ],
      },      {
        type: 'list',
        heading: 'How the company works',
        items: [
          {
            title: 'It invests alongside an operator',
            text: 'A stake in a running business or a defined project, not a passive position in an index.',
          },
          {
            title: 'It stays inside the sectors the group knows',
            text: 'Construction, infrastructure and technology — fields where the group can read the risk and add something beyond money.',
          },
          {
            title: 'It keeps the group’s name on the outcome',
            text: 'The same standard applies to an investment as to a shipment: if the group is behind it, the group answers for it.',
          },
        ],
      },      {
        type: 'facts',
        heading: 'The company',
        items: [
          { label: 'Legal name', value: 'E B I Smart Investment L.L.C' },
          { label: 'Licence', value: '944507', note: 'Dubai licence register.' },
          { label: 'Base', value: 'Dubai, United Arab Emirates' },
          { label: 'Activity', value: 'Holding and investment' },
        ],
      },      {
        type: 'notice',
        tone: 'pending',
        text: 'The current portfolio is not published. Holdings will be listed here once the company decides which positions it is willing to name in public.',
        tbc: 'investment-portfolio',
      },      {
        type: 'prose',
        heading: 'Investment activity',
        paragraphs: [
          'The group invests in strategic projects across construction, infrastructure and technology, partnering with clients to fund and develop scalable ventures. The measure it sets itself is sustainable growth and long-term impact.',
        ],
      },      {
        type: 'cta',
        heading: 'A project that needs a partner?',
        text: 'Send the outline: what it is, where it sits, what is already committed and what is missing.',
        primary: { label: 'Contact Smart Investment', href: '/contact' },
        secondary: { label: 'Project investment', href: '/sectors/investment' },
      },
    ],
  },
  {
    slug: 'technology',
    title: 'Technology and communications — a shared capability',
    description:
      'The group’s technology capability: digital platforms, applications and automation systems, including the Rehladone shared-transport platform.',
    eyebrow: 'Shared capability',
    h1: 'Technology and communications',
    lede:
      'Platforms, applications and systems built for operators. This is the group’s digital capability, not a separate company.',
    blocks: [            {
        type: 'media',
        caption: 'An operator with a headset at a desk of screens.',
        alt: 'A person wearing a headset working at a control desk lit by monitors.',
        src: 'img/control-room.webp',
        provenance: 'Stock photograph, shown until the group’s own photograph is shot.',
        focal: '45% 55%',
        ratio: '16/9',
      },
      {
        type: 'prose',
        heading: 'Built to run operations, not to demo',
        paragraphs: [
          'The group builds the systems it needs to run its own companies, then offers the same work to clients with a comparable problem: a fleet to schedule, a site to monitor, a process that still runs on paper and a phone call.',
          'That order matters. A platform that has to survive a real operating day is specified differently from one built for a pitch, and the difference shows up in the first month.',
        ],
      },      {
        type: 'cards',
        heading: 'What the capability covers',
        columns: 3,
        items: [
          {
            title: 'Digital platforms',
            text: 'Multi-sided platforms that connect supply and demand, with the scheduling, pricing and settlement logic that makes them work.',
          },
          {
            title: 'Business applications',
            text: 'Applications that replace a spreadsheet and a group chat, built around the process the team actually follows.',
          },
          {
            title: 'Digital automation',
            text: 'Monitoring and automation for energy and industrial operations, including data capture from equipment and the reporting that follows.',
          },
        ],
      },      {
        type: 'prose',
        heading: 'Rehladone',
        paragraphs: [
          'Rehladone is the clearest example of the capability in public: a shared-transport platform that connects passengers and drivers around scheduled trips, priced so that the trip costs the passenger less and still pays the driver.',
        ],
      },      {
        type: 'prose',
        heading: 'The division',
        paragraphs: [
          'Technology and communications builds digital platforms for individuals and organisations, to simplify how they work and to serve the community around them. The work starts from the user and from an implementation that is responsible environmentally, treating social impact and operational efficiency as one goal rather than a trade-off.',
          'The division is delivered across both companies rather than as a separate entity, which is why it appears on this site as a capability and not as a company.',
        ],
      },      {
        type: 'cta',
        heading: 'See the platform',
        text: 'How Rehladone is built and who it is for.',
        primary: { label: 'Rehladone', href: '/rehladone' },
        secondary: { label: 'Energy services', href: '/sectors/energy' },
      },
    ],
  },
];
