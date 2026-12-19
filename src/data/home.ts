import type { Locale } from './types';

/** The home page: complete content, composed section by section. */
export const home = {
  en: {
    eyebrow: 'Egypt · United Arab Emirates',
    h1: ['One group.', 'Five sectors.', 'One standard.'],
    lede:
      'EBI UNITED is the group brand for two licensed companies, one in Cairo and one in Dubai, that move goods, build projects and invest under one accountable standard.',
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
      note: 'A pumpjack working under open sky. Stock photograph, shown until the group’s own field image is shot.',
      alt: 'A yellow pumpjack working under a clear blue sky. Stock photograph.',
      src: 'img/hero-platform.webp',
      focal: '50% 45%',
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
        note: 'Two men in blue shirts shaking hands at a window, a yacht on the water behind them. Stock photograph, shown until the group’s own portrait is shot.',
        alt: 'Two men shaking hands at a window with a yacht on the water behind them. Stock photograph.',
        src: 'img/about-handshake.webp',
        focal: '50% 40%',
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
          note: 'A container terminal with an aircraft overhead. Stock photograph, shown until a chartered vessel is shot.',
          alt: 'Container stacks, gantry cranes and a container ship, with an aircraft above. Stock photograph.',
          src: 'img/shipping-terminal.webp',
          focal: '50% 50%',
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
          note: 'Two engineers walking between solar panels and a wind turbine. Stock photograph, shown until the group’s own energy work is shot.',
          alt: 'Two engineers in hard hats and high-visibility vests walking a solar and wind site. Stock photograph.',
          src: 'img/energy-site.webp',
          focal: '50% 50%',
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
          note: 'A city skyline at night in long exposure. Stock photograph, shown until one of the group’s projects is shot.',
          alt: 'A city skyline at night with light trails, in blue. Stock photograph.',
          src: 'img/investment-skyline.webp',
          focal: '50% 50%',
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
      label: 'The platform',
      h2: 'Rehladone',
      text:
        'A shared-transport platform built around scheduled trips: seats are shared, the price is set before anyone gets in the car, and the trip costs the passenger less while still paying the driver.',
      href: '/rehladone',
      cta: 'See the platform',
      frame: {
        ratio: '9/16',
        note: 'The Rehladone app on two phones: an Arabic sign-in screen and a trip search. Product mockup, not a photograph.',
        alt: 'The Rehladone app on two phones, showing an Arabic sign-in screen and a list of searched trips.',
        src: 'img/rehladone-mockup.webp',
        focal: '50% 50%',
        fit: 'contain',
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
        note: 'A director at the window of an office above the city. Stock photograph, shown until the group’s own room is shot.',
        alt: 'A man standing at a floor-to-ceiling window above a city, papers and glasses on the desk behind him. Stock photograph.',
        src: 'img/standard-office.webp',
        focal: '50% 50%',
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
    h1: ['مجموعة واحدة.', 'خمسة قطاعات.', 'معيار واحد.'],
    lede:
      'إي بي آي يونايتد هي العلامة الجامعة لشركتين مرخّصتين، واحدة في القاهرة وأخرى في دبي، تنقلان البضائع وتنفّذان المشروعات وتستثمران بمعيار واحد للمساءلة.',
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
      note: 'مضخة حقل تعمل تحت سماء مفتوحة. صورة جاهزة تُعرض حتى تتوفر صورة المجموعة الخاصة بالحقل.',
      alt: 'مضخة حقل صفراء تعمل تحت سماء زرقاء صافية. صورة جاهزة.',
      src: 'img/hero-platform.webp',
      focal: '50% 45%',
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
        note: 'رجلان بقميصين أزرقين يتصافحان عند نافذة، ويخت في الماء خلفهما. صورة جاهزة تُعرض حتى تتوفر صورة المجموعة الخاصة.',
        alt: 'رجلان يتصافحان عند نافذة يظهر خلفها يخت في الماء. صورة جاهزة.',
        src: 'img/about-handshake.webp',
        focal: '50% 40%',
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
          note: 'محطة حاويات وطائرة فوقها. صورة جاهزة تُعرض حتى تتوفر صورة سفينة مستأجرة.',
          alt: 'حاويات مكوّمة وأوناش جسر وسفينة حاويات، وطائرة في السماء. صورة جاهزة.',
          src: 'img/shipping-terminal.webp',
          focal: '50% 50%',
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
          note: 'مهندسان يسيران بين ألواح شمسية وتوربينة رياح. صورة جاهزة تُعرض حتى تتوفر صورة أعمال الطاقة للمجموعة.',
          alt: 'مهندسان بخوذتين وستّرتين عاكستين يسيران في موقع شمسي وريحي. صورة جاهزة.',
          src: 'img/energy-site.webp',
          focal: '50% 50%',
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
          note: 'أفق مدينة ليلًا في تعريض طويل. صورة جاهزة تُعرض حتى تتوفر صورة أحد مشروعات المجموعة.',
          alt: 'أفق مدينة ليلًا بخطوط ضوء زرقاء. صورة جاهزة.',
          src: 'img/investment-skyline.webp',
          focal: '50% 50%',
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
      label: 'المنصة',
      h2: 'رحلادون',
      text:
        'منصة نقل مشترك تُبنى حول رحلات مجدولة: المقاعد تُشارك، والسعر يُحدد قبل أن يستقل أحد السيارة، فتصبح الرحلة أرخص للراكب ومُجدية للسائق.',
      href: '/rehladone',
      cta: 'شاهد المنصة',
      frame: {
        ratio: '9/16',
        note: 'تطبيق رحلادون على هاتفين: شاشة تسجيل دخول بالعربية وقائمة رحلات بحث عنها المستخدم. نموذج عرض للمنتج، لا صورة فوتوغرافية.',
        alt: 'تطبيق رحلادون على هاتفين، يعرض شاشة تسجيل دخول بالعربية وقائمة رحلات.',
        src: 'img/rehladone-mockup.webp',
        focal: '50% 50%',
        fit: 'contain',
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
        note: 'مدير عند نافذة مكتب يطل على المدينة. صورة جاهزة تُعرض حتى تتوفر صورة المكان الخاص بالمجموعة.',
        alt: 'رجل يقف عند نافذة تمتد من الأرض إلى السقف تطل على مدينة، وأوراق ونظارة على المكتب خلفه. صورة جاهزة.',
        src: 'img/standard-office.webp',
        focal: '50% 50%',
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
