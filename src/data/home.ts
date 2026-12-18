import type { Locale } from './types';

/** The home page: complete content, composed section by section. */
export const home = {
  en: {
    eyebrow: 'Egypt · United Arab Emirates',
    h1: ['One group.', 'Six sectors.', 'One standard.'],
    lede:
      'EBI UNITED is the group brand for EBI Transport & Logistics in Egypt and EBI Smart Investments in the UAE — shipping, logistics, transportation, energy, technology and financial services, delivered under one accountable standard.',
    cta: 'Start a conversation',
    cta2: 'See the evidence',
    facts: [
      { k: 'Founded', v: '2020' },
      { k: 'Operating companies', v: 'Two' },
      { k: 'Countries', v: 'Egypt · UAE' },
      { k: 'Group brand', v: 'EBI UNITED' },
    ],
    heroFrame: {
      ratio: '21/9',
      note: 'A project cargo vessel alongside at Alexandria — the group’s own operation, shot at dawn, low angle.',
      alt: 'Reserved for a photograph of a cargo vessel at berth',
    },
    about: {
      label: 'The group',
      h2: 'A group of two licensed companies, working from Cairo and Dubai.',
      p1:
        'Easy Business Interactions has worked since 2020 across business services and solutions: intelligent platforms and applications, marine services, and strategic project investment.',
      p2:
        'Two licensed companies do the work. EBI Transport & Logistics in Cairo moves goods, charters vessels and runs shipping contracts for the oil and gas industry. EBI Smart Investments in Dubai holds and invests in construction, infrastructure and technology. Technology and communications are delivered as a shared capability across both rather than as a separate company.',
      frame: {
        ratio: '3/4',
        note: 'Portrait: a loading operation on the quay, people and equipment in the frame, not an empty dock.',
        alt: 'Reserved for a portrait photograph of a port loading operation',
      },
    },
    sectorsLabel: 'The sectors',
    sectorsIntro: 'Five sectors and one platform. Each one says what is actually done, and where to go next.',
    sectors: [
      {
        n: '01',
        name: 'Shipping and chartering',
        line: 'Vessel chartering shaped around a single project — the cargo, the route, the port and the timing decide the ship.',
        href: '/sectors/shipping',
        variant: 'media-start',
        frame: {
          ratio: '4/3',
          note: 'A vessel at anchor, taken from the water or the quay, so the scale of the hull reads.',
          alt: 'Reserved for a photograph of a chartered vessel',
        },
      },
      {
        n: '02',
        name: 'Transport and logistics',
        line: 'Road transport and logistics coordination between port, warehouse and site, with the paperwork that lets cargo move.',
        href: '/sectors/transport',
        variant: 'type-only',
      },
      {
        n: '03',
        name: 'Energy',
        line: 'Field and reservoir studies, recovery projects, equipment supply, EPCC and maintenance — for oil, gas and power.',
        href: '/sectors/energy',
        variant: 'media-end',
        frame: {
          ratio: '3/2',
          note: 'A wellhead or a plant at work, in daylight — equipment in service, not a stock rig silhouette.',
          alt: 'Reserved for a photograph of energy equipment in service',
        },
      },
      {
        n: '04',
        name: 'Technology and communications',
        line: 'Platforms, applications and automation built for operators — including the group’s own.',
        href: '/technology',
        variant: 'offset',
      },
      {
        n: '05',
        name: 'Project investment',
        line: 'Capital and development for construction, infrastructure and technology ventures, alongside an operator.',
        href: '/sectors/investment',
        variant: 'wide',
        frame: {
          ratio: '21/9',
          note: 'A site under construction, mid-build, with the group’s work visible in it.',
          alt: 'Reserved for a photograph of a project under construction',
        },
      },
    ],
    companiesLabel: 'The two companies',
    companies: [
      {
        name: 'EBI Transport & Logistics',
        legal: 'E B I for Transportation and Logistics Services',
        place: 'Cairo, Egypt',
        scope: 'Licensed in Egypt. Shipping, transport and logistics, including ship chartering and oil and gas shipping contracts.',
        href: '/transport-logistics',
        entity: 'egypt',
      },
      {
        name: 'EBI Smart Investments',
        legal: 'E B I Smart Investment L.L.C',
        place: 'Dubai, United Arab Emirates · licence 944507',
        scope: 'Licensed in Dubai for holding and subsidiary management in trade, transport, contracting and finance.',
        href: '/smart-investments',
        entity: 'uae',
      },
    ],
    platform: {
      label: 'The sixth',
      h2: 'Rehladone',
      text:
        'A shared-transport platform built around scheduled trips: seats are shared, the price is set before anyone gets in the car, and the trip costs the passenger less while still paying the driver.',
      href: '/rehladone',
      cta: 'See the platform',
      frame: {
        ratio: '9/16',
        note: 'Two phones in the hand, the app open on a scheduled trip — a real screen, not a mockup floating on a gradient.',
        alt: 'Reserved for a photograph of the Rehladone app in use',
      },
    },
    standard: {
      label: 'The standard',
      h2: 'One standard, and what can be checked.',
      p1:
        'A group that charters vessels, moves cargo, develops energy projects and invests capital is judged on one thing: whether what it promised is what happened. That is why both companies are presented under one standard — one way of quoting, one way of reporting, one way of answering when something goes wrong.',
      p2:
        'The legal names stay where they belong, on contracts, invoices, licences and customs papers. EBI UNITED sits above them, so a client, a bank or a ministry meets one identity and can follow it to the company that signs.',
      evidence: [
        { k: 'Egypt', v: 'E B I for Transportation and Logistics Services, Cairo' },
        { k: 'United Arab Emirates', v: 'E B I Smart Investment L.L.C, licence 944507' },
        { k: 'Group brand', v: 'EBI UNITED' },
        { k: 'Founded', v: '2020' },
      ],
      note:
        'Client references, certifications and the project record are being published as each is confirmed — not filled in with something plausible in the meantime.',
      frame: {
        ratio: '3/2',
        note: 'The operations room or the yard office: where the commitments are actually tracked.',
        alt: 'Reserved for a photograph of an operations room',
      },
    },
    close: {
      h2: ['Start with the company', 'that fits the work.'],
      text: 'For shipping, transport and logistics, the Cairo office. For investment and holding activity, Dubai. Either route reaches the group.',
      cta: 'Contact the group',
      phone: '+971 55 724 3353',
      email: 'info@ebicompany.com',
    },
  },
  ar: {
    eyebrow: 'مصر · الإمارات العربية المتحدة',
    h1: ['مجموعة واحدة.', 'ستة قطاعات.', 'معيار واحد.'],
    lede:
      'إي بي آي يونايتد هي العلامة الجامعة لشركة إي بي آي للنقل والخدمات اللوجستية في مصر، وشركة إي بي آي سمارت للاستثمار في الإمارات — شحن ولوجستيات ونقل وطاقة وتقنية وخدمات مالية، بمعيار واحد للمساءلة.',
    cta: 'ابدأ حديثًا',
    cta2: 'الأدلة',
    facts: [
      { k: 'التأسيس', v: '2020' },
      { k: 'الشركات التشغيلية', v: 'شركتان' },
      { k: 'البلدان', v: 'مصر · الإمارات' },
      { k: 'العلامة الجامعة', v: 'إي بي آي يونايتد' },
    ],
    heroFrame: {
      ratio: '21/9',
      note: 'سفينة حمولات مشروع على الرصيف في الإسكندرية — من عمليات المجموعة نفسها، عند الفجر، بزاوية منخفضة.',
      alt: 'موضع محجوز لصورة سفينة شحن على الرصيف',
    },
    about: {
      label: 'المجموعة',
      h2: 'مجموعة من شركتين مرخّصتين، تعملان من القاهرة ودبي.',
      p1:
        'تعمل إيزي بزنس إنتراكشنز منذ 2020 في خدمات وحلول الأعمال: منصات وتطبيقات ذكية، وخدمات بحرية، واستثمار مشروعات استراتيجية.',
      p2:
        'والعمل تنفّذه شركتان مرخّصتان. إي بي آي للنقل والخدمات اللوجستية في القاهرة تنقل البضائع وتستأجر السفن وتدير عقود شحن لقطاع النفط والغاز. وإي بي آي سمارت للاستثمار في دبي تحمل وتستثمر في المقاولات والبنية التحتية والتقنية. أما التقنية والاتصالات فتُقدَّم كقدرة مشتركة بين الشركتين لا كشركة منفصلة.',
      frame: {
        ratio: '3/4',
        note: 'صورة رأسية: عملية تحميل على الرصيف، بأشخاص ومعدات في الإطار، لا رصيف فارغ.',
        alt: 'موضع محجوز لصورة رأسية لعملية تحميل في ميناء',
      },
    },
    sectorsLabel: 'القطاعات',
    sectorsIntro: 'خمسة قطاعات ومنصة واحدة. كل واحد منها يقول ما يُنفَّذ فعلًا، وأين تذهب بعد ذلك.',
    sectors: [
      {
        n: '01',
        name: 'الشحن واستئجار السفن',
        line: 'استئجار سفن يُبنى على كل مشروع على حدة — الحمولة وخط السير والميناء والموعد هي التي تحدد السفينة.',
        href: '/sectors/shipping',
        variant: 'media-start',
        frame: {
          ratio: '4/3',
          note: 'سفينة في المرسى، مصوّرة من الماء أو من الرصيف، ليقرأ حجم البدن.',
          alt: 'موضع محجوز لصورة سفينة مستأجرة',
        },
      },
      {
        n: '02',
        name: 'النقل والخدمات اللوجستية',
        line: 'نقل بري وتنسيق لوجستي بين الميناء والمستودع والموقع، مع الأوراق التي تسمح للبضاعة بالتحرك.',
        href: '/sectors/transport',
        variant: 'type-only',
      },
      {
        n: '03',
        name: 'الطاقة',
        line: 'دراسات الحقول والمكامن، ومشروعات الاستخلاص، وتوريد المعدات، والهندسة والصيانة — للنفط والغاز والكهرباء.',
        href: '/sectors/energy',
        variant: 'media-end',
        frame: {
          ratio: '3/2',
          note: 'رأس بئر أو محطة في العمل، في ضوء النهار — معدة في الخدمة، لا ظلّ برج جاهز.',
          alt: 'موضع محجوز لصورة معدات طاقة في الخدمة',
        },
      },
      {
        n: '04',
        name: 'التقنية والاتصالات',
        line: 'منصات وتطبيقات وأتمتة تُبنى للمشغّلين — ومنها ما تبنيها المجموعة لنفسها.',
        href: '/technology',
        variant: 'offset',
      },
      {
        n: '05',
        name: 'استثمار المشروعات',
        line: 'رأس مال وتطوير في المقاولات والبنية التحتية والتقنية، بالشراكة مع مشغّل.',
        href: '/sectors/investment',
        variant: 'wide',
        frame: {
          ratio: '21/9',
          note: 'موقع تحت الإنشاء، في منتصف العمل، ويظهر فيه عمل المجموعة.',
          alt: 'موضع محجوز لصورة مشروع تحت الإنشاء',
        },
      },
    ],
    companiesLabel: 'الشركتان',
    companies: [
      {
        name: 'إي بي آي للنقل والخدمات اللوجستية',
        legal: 'E B I for Transportation and Logistics Services',
        place: 'القاهرة، مصر',
        scope: 'مرخّصة في مصر. الشحن والنقل والخدمات اللوجستية، ومنها استئجار السفن وعقود شحن النفط والغاز.',
        href: '/transport-logistics',
        entity: 'egypt',
      },
      {
        name: 'إي بي آي سمارت للاستثمار',
        legal: 'E B I Smart Investment L.L.C',
        place: 'دبي، الإمارات العربية المتحدة · رخصة 944507',
        scope: 'مرخّصة في دبي لأنشطة القابضة وإدارة الشركات التابعة في التجارة والنقل والمقاولات والتمويل.',
        href: '/smart-investments',
        entity: 'uae',
      },
    ],
    platform: {
      label: 'السادس',
      h2: 'رحلادون',
      text:
        'منصة نقل مشترك تُبنى حول رحلات مجدولة: المقاعد تُشارك، والسعر يُحدد قبل أن يستقل أحد السيارة، فتصبح الرحلة أرخص للراكب ومُجدية للسائق.',
      href: '/rehladone',
      cta: 'شاهد المنصة',
      frame: {
        ratio: '9/16',
        note: 'هاتفان في اليد، والتطبيق مفتوح على رحلة مجدولة — شاشة حقيقية، لا نموذج معلّق على خلفية متدرجة.',
        alt: 'موضع محجوز لصورة تطبيق رحلادون أثناء الاستخدام',
      },
    },
    standard: {
      label: 'المعيار',
      h2: 'معيار واحد، وما يمكن التحقق منه.',
      p1:
        'المجموعة التي تستأجر سفنًا وتنقل بضائع وتطوّر مشروعات طاقة وتستثمر رأس مال، يُحكم عليها بشيء واحد: هل ما وعدت به هو ما حدث. ولهذا تُعرض الشركتان بمعيار واحد — طريقة واحدة في عرض السعر، وطريقة واحدة في التقارير، وطريقة واحدة في الرد عندما يحدث خلل.',
      p2:
        'الأسماء القانونية تبقى في مواضعها: على العقود والفواتير والتراخيص وأوراق الجمارك. وإي بي آي يونايتد تعلوها، فيقابل العميل أو البنك أو الجهة الحكومية هوية واحدة يستطيع تتبّعها إلى الشركة التي توقّع.',
      evidence: [
        { k: 'مصر', v: 'E B I for Transportation and Logistics Services، القاهرة' },
        { k: 'الإمارات', v: 'E B I Smart Investment L.L.C، رخصة 944507' },
        { k: 'العلامة الجامعة', v: 'إي بي آي يونايتد' },
        { k: 'التأسيس', v: '2020' },
      ],
      note:
        'مراجع العملاء والشهادات وسجل المشروعات تُنشر كل واحدة عند تأكيدها — ولا تُملأ في الأثناء بشيء معقول.',
      frame: {
        ratio: '3/2',
        note: 'غرفة العمليات أو مكتب الساحة: حيث تُتابع الالتزامات فعلًا.',
        alt: 'موضع محجوز لصورة غرفة عمليات',
      },
    },
    close: {
      h2: ['ابدأ من الشركة', 'التي تناسب العمل.'],
      text: 'للشحن والنقل والخدمات اللوجستية: مكتب القاهرة. للاستثمار والأنشطة القابضة: دبي. وأي مسار منهما يصل إلى المجموعة.',
      cta: 'تواصل مع المجموعة',
      phone: '+971 55 724 3353',
      email: 'info@ebicompany.com',
    },
  },
} as const;

export type HomeContent = (typeof home)[Locale];
