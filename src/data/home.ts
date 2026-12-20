import type { Locale } from './types';

/** The home page: complete content, composed section by section. */
export const home = {
  en: {
    eyebrow: 'United for Growth',
    h1: ['One group.', 'Four sectors.', 'United for Growth.'],
    lede:
      'EBI UNITED moves freight and people by land, sea and air, builds and maintains power plants and energy infrastructure, runs its own digital platforms, and funds construction, infrastructure and technology ventures.',
    cta: 'Start a conversation',
    cta2: 'See the evidence',
    facts: [
      { k: 'Founded', v: '2020' },
      { k: 'Platform', v: 'Rehladone' },
      { k: 'Group brand', v: 'EBI UNITED' },
    ],
    heroFrame: {
      ratio: '21/9',
      note: 'A pumpjack working under open sky.',
      alt: 'A yellow pumpjack working under a clear blue sky.',
      src: 'img/hero-platform.webp',
      provenance: 'Stock photograph, shown until the group’s own field image is shot.',
      focal: '50% 45%',
    },
    about: {
      label: 'The group',
      h2: 'Vessels, power plants, platforms and projects, run to one standard.',
      p1:
        'The group moves goods: ships chartered for individual projects and chosen to fit the task, and the shipping contracts that carry oil and gas cargo.',
      p2:
        'It also builds and maintains power plants and energy infrastructure, supplies artificial lift, completion tools and oilfield chemicals, and runs reservoir studies and recovery projects. Where the work needs a platform, the group builds one, and it funds the construction, infrastructure and technology ventures around it.',
      frame: {
        ratio: '3/4',
        note: 'Two men in blue shirts shaking hands at a window, a yacht on the water behind them.',
        alt: 'Two men shaking hands at a window with a yacht on the water behind them.',
        src: 'img/about-handshake.webp',
        provenance: 'Stock photograph, shown until the group’s own portrait is shot.',
        focal: '50% 40%',
      },
    },
    responsible: {
      label: 'Responsibility',
      name: 'Ahmed Ali',
      role: 'The person responsible',
      line:
        'A group is only as good as the person who answers for it. Ahmed Ali carries that answer: when a vessel is late, a site is waiting, or a number does not add up, the call reaches him and it is answered.',
      portrait: {
        ratio: '3/4',
        label: 'Portrait to come',
        alt: 'A portrait of Ahmed Ali, the person responsible for the group.',
        provenance: 'Placeholder frame: awaiting a photograph of Ahmed Ali.',
      },
    },
    clientLogos: [
      { name: 'Zinati Beauty', file: 'logos/zina-mask.png', ratio: '1096 / 260', note: '' },
      { name: 'Arabian Village Trading', file: 'logos/avt-logo.svg', ratio: '766 / 166', note: '' },
      { name: 'FAV STAR', file: 'logos/favstar-mask.png', ratio: '944 / 231', note: '' },
      { name: 'Yumnat', file: 'logos/yumnat-mask.png', ratio: '1148 / 386', note: '' },
    ],
    clients: {
      label: 'Clients',
      h2: 'The record is being assembled.',
      line:
        'Who the group has worked for, in which sector and country. Each mark appears as that client agrees to be named, so the band starts empty and fills.',
      link: 'Clients and work',
      href: '/clients',
      entries: [
        { sector: 'Energy', country: 'Egypt' },
        { sector: 'Transportation and logistics', country: 'Egypt' },
        { sector: 'Energy', country: 'United Arab Emirates' },
        { sector: 'Project investment', country: 'United Arab Emirates' },
        { sector: 'Technology and communications', country: 'Egypt' },
      ],
    },
    sectorsLabel: 'The sectors',
    sectorsIntro: 'Four sectors and one platform. Each one says what is actually done, and where to go next.',
    sectors: [
      {
        n: '01',
        name: 'Transportation and logistics',
        line: 'Freight by road, sea and air, and passengers on scheduled routes, coordinated between port, warehouse and site — the load, the route and the receiving window decide how it moves.',
        href: '/sectors/transportation',
        variant: 'media-start',
        frame: {
          ratio: '4/3',
          note: 'A container terminal with an aircraft overhead.',
          alt: 'Container stacks, gantry cranes and a container ship, with an aircraft above.',
          src: 'img/shipping-terminal.webp',
          provenance: 'Stock photograph, shown until a chartered vessel is shot.',
          focal: '50% 50%',
        },
      },
      {
        n: '02',
        name: 'Energy',
        line: 'Field and reservoir studies, recovery projects, equipment supply, EPCC and maintenance — for oil, gas and power.',
        href: '/sectors/energy',
        variant: 'media-end',
        frame: {
          ratio: '3/2',
          note: 'Two engineers walking between solar panels and a wind turbine.',
          alt: 'Two engineers in hard hats and high-visibility vests walking a solar and wind site.',
          src: 'img/energy-site.webp',
          provenance: 'Stock photograph, shown until the group’s own energy work is shot.',
          focal: '50% 50%',
        },
      },
      {
        n: '03',
        name: 'Technology and communications',
        line: 'Platforms, applications and automation built for operators — including the group’s own.',
        href: '/technology',
        variant: 'offset',
        frame: {
          ratio: '3/2',
          note: 'An operator with a headset at a desk of screens.',
          alt: 'A person wearing a headset working at a control desk lit by monitors.',
          src: 'img/control-room.webp',
          provenance: 'Stock photograph, shown until one of the group’s own systems is shot.',
          focal: '45% 55%',
        },
      },
      {
        n: '04',
        name: 'Project investment',
        line: 'Capital and development for construction, infrastructure and technology ventures, alongside an operator.',
        href: '/sectors/investment',
        variant: 'wide',
        frame: {
          ratio: '21/9',
          note: 'A city skyline at night in long exposure.',
          alt: 'A city skyline at night with light trails, in blue.',
          src: 'img/investment-skyline.webp',
          provenance: 'Stock photograph, shown until one of the group’s projects is shot.',
          focal: '50% 50%',
        },
      },
    ],
    companiesLabel: 'Companies',
    companies: [
      {
        name: 'EBI Transport & Logistics',
        legal: 'E B I for Transportation and Logistics Services',
        scope: 'Freight and passenger transport by land, sea and air, including chartered vessels and oil and gas shipping contracts.',
        href: '/transport-logistics',
        entity: 'egypt',
      },
      {
        name: 'EBI Smart Investments',
        legal: 'E B I Smart Investment L.L.C',
        scope: 'Holding and subsidiary management in trade, transport, contracting and finance.',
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
        note: 'The Rehladone app on two phones: an Arabic sign-in screen and a trip search.',
        alt: 'The Rehladone app on two phones, showing an Arabic sign-in screen and a list of searched trips.',
        src: 'img/rehladone-mockup.webp',
        provenance: 'Product mockup supplied by Rehladone, not a photograph.',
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
        { k: 'Egypt', v: 'Transportation and Logistics' },
        { k: 'United Arab Emirates', v: 'Smart Investment' },
        { k: 'Group brand', v: 'EBI UNITED' },
        { k: 'Founded', v: '2020' },
      ],
      note:
        'Client references, certifications and the project record are being published as each is confirmed — not filled in with something plausible in the meantime.',
      frame: {
        ratio: '3/2',
        note: 'A director at the window of an office above the city.',
        alt: 'A man standing at a floor-to-ceiling window above a city, papers and glasses on the desk behind him.',
        src: 'img/standard-office.webp',
        provenance: 'Stock photograph, shown until the group’s own room is shot.',
        focal: '50% 50%',
      },
    },
    close: {
      h2: ['Start with the company', 'that fits the work.'],
      text: 'Transportation and logistics for shipping, chartering and freight. Smart investment for holding and investment activity. Either route reaches the group.',
      cta: 'Contact the group',
      phone: '+971 55 724 3353',
      email: 'info@ebiunited.com',
    },
  },
  ar: {
    eyebrow: 'إي بي آي يونايتد',
    h1: ['مجموعة واحدة.', 'أربعة قطاعات.', 'متحدون من أجل النمو.'],
    lede:
      'تنقل المجموعة البضائع والأفراد برًّا وبحرًا وجوًّا، وتبني محطات الطاقة والبنية التحتية وتتولّى صيانتها، وتدير منصات رقمية خاصة بها، وتُموّل مشروعات في التشييد والبنية التحتية والتقنية.',
    cta: 'ابدأ محادثة',
    cta2: 'اطّلع على الأدلة',
    facts: [
      { k: 'التأسيس', v: '2020' },
      { k: 'المنصة', v: 'رحلة دن' },
      { k: 'العلامة الجامعة', v: 'إي بي آي يونايتد' },
    ],
    heroFrame: {
      ratio: '21/9',
      note: 'مضخة حقل تعمل تحت سماء مفتوحة.',
      alt: 'مضخة حقل صفراء تعمل تحت سماء زرقاء صافية.',
      src: 'img/hero-platform.webp',
      provenance: 'Stock photograph, shown until the group’s own field image is shot.',
      focal: '50% 45%',
    },
    about: {
      label: 'المجموعة',
      h2: 'سفن ومحطات ومنصات ومشروعات، بمعيار واحد.',
      p1:
        'تنقل المجموعة البضائع والأفراد: شاحنات وسفن وطائرات، وسفن تُستأجر لكل مشروع على حدة بحسب المهمة، إلى جانب عقود الشحن التي تنقل شحنات النفط والغاز.',
      p2:
        'وتبني المجموعة محطات الطاقة والبنية التحتية وتتولّى صيانتها، وتورّد أنظمة الرفع الاصطناعي وأدوات إكمال الآبار وكيماويات الحقول، وتُعِدّ دراسات المكامن ومشروعات الاستخلاص المعزّز. وحين يحتاج العمل إلى منصة رقمية، تبنيها المجموعة، وتُموّل ما حولها من مشروعات التشييد والبنية التحتية والتقنية.',
      frame: {
        ratio: '3/4',
        note: 'رجلان بقميصين أزرقين يتصافحان عند نافذة، ويخت في الماء خلفهما.',
        alt: 'رجلان يتصافحان عند نافذة يظهر خلفها يخت في الماء.',
        src: 'img/about-handshake.webp',
        provenance: 'Stock photograph, shown until the group’s own portrait is shot.',
        focal: '50% 40%',
      },
    },
    responsible: {
      label: 'المسؤولية',
      name: 'أحمد علي',
      role: 'الشخص المسؤول',
      line:
        'المجموعة تُقاس بمن يجيب عنها. أحمد علي هو هذا الشخص: إذا تأخرت سفينة، أو توقف موقع، أو لم يستقم رقم، يصل الاتصال إليه ويأتي الجواب منه.',
      portrait: {
        ratio: '3/4',
        label: 'الصورة قريبًا',
        alt: 'صورة أحمد علي، الشخص المسؤول عن المجموعة.',
        provenance: 'إطار مؤقت: في انتظار صورة لأحمد علي.',
      },
    },
    clientLogos: [
      { name: 'Zinati Beauty', file: 'logos/zina-mask.png', ratio: '1096 / 260', note: '' },
      { name: 'Arabian Village Trading', file: 'logos/avt-logo.svg', ratio: '766 / 166', note: '' },
      { name: 'FAV STAR', file: 'logos/favstar-mask.png', ratio: '944 / 231', note: '' },
      { name: 'Yumnat', file: 'logos/yumnat-mask.png', ratio: '1148 / 386', note: '' },
    ],
    clients: {
      label: 'العملاء',
      h2: 'السجل قيد الإعداد.',
      line:
        'هذه أعمال المجموعة: مع من عملت، وفي أي قطاع وبلد. يُنشر كل شعار بعد موافقة صاحبه على ذكر اسمه، فيبدأ الشريط فارغًا ثم يمتلئ.',
      link: 'العملاء والأعمال',
      href: '/clients',
      entries: [
        { sector: 'الطاقة', country: 'مصر' },
        { sector: 'النقل والخدمات اللوجستية', country: 'مصر' },
        { sector: 'الطاقة', country: 'الإمارات العربية المتحدة' },
        { sector: 'استثمار المشروعات', country: 'الإمارات العربية المتحدة' },
        { sector: 'التقنية والاتصالات', country: 'مصر' },
      ],
    },
    sectorsLabel: 'القطاعات',
    sectorsIntro: 'أربعة قطاعات ومنصة واحدة. كل قطاع مذكور بما يُنفَّذ فيه فعلًا، ومنه إلى صفحته.',
    sectors: [
      {
        n: '01',
        name: 'النقل والخدمات اللوجستية',
        line: 'نقل بضائع وأفراد برًّا وبحرًا وجوًّا، منسَّق بين الميناء والمستودع والموقع — الحمولة وخط السير وموعد التسليم هي ما يحدد كيفية التحرك.',
        href: '/sectors/transportation',
        variant: 'media-start',
        frame: {
          ratio: '4/3',
          note: 'محطة حاويات وطائرة فوقها.',
          alt: 'حاويات مكوّمة وأوناش جسر وسفينة حاويات، وطائرة في السماء.',
          src: 'img/shipping-terminal.webp',
          provenance: 'Stock photograph, shown until a chartered vessel is shot.',
          focal: '50% 50%',
        },
      },
      {
        n: '02',
        name: 'الطاقة',
        line: 'دراسات الحقول والمكامن، ومشروعات الاستخلاص، وتوريد المعدات، والهندسة والصيانة — للنفط والغاز والكهرباء.',
        href: '/sectors/energy',
        variant: 'media-end',
        frame: {
          ratio: '3/2',
          note: 'مهندسان يسيران بين ألواح شمسية وتوربينة رياح.',
          alt: 'مهندسان بخوذتين وستّرتين عاكستين يسيران في موقع شمسي وريحي.',
          src: 'img/energy-site.webp',
          provenance: 'Stock photograph, shown until the group’s own energy work is shot.',
          focal: '50% 50%',
        },
      },
      {
        n: '03',
        name: 'التقنية والاتصالات',
        line: 'منصات وتطبيقات وأنظمة أتمتة تُبنى للمشغّلين — ومنها ما تبنيها المجموعة لنفسها.',
        href: '/technology',
        variant: 'offset',
        frame: {
          ratio: '3/2',
          note: 'مشغّلة بسمّاعة رأس أمام مكتب من الشاشات.',
          alt: 'شخص يضع سمّاعة رأس ويعمل أمام مكتب تحكم تضيئه الشاشات.',
          src: 'img/control-room.webp',
          provenance: 'Stock photograph, shown until one of the group’s own systems is shot.',
          focal: '45% 55%',
        },
      },
      {
        n: '04',
        name: 'استثمار المشروعات',
        line: 'رأس مال وتطوير في المقاولات والبنية التحتية والتقنية، بالشراكة مع مشغّل.',
        href: '/sectors/investment',
        variant: 'wide',
        frame: {
          ratio: '21/9',
          note: 'أفق مدينة ليلًا في تعريض طويل.',
          alt: 'أفق مدينة ليلًا بخطوط ضوء زرقاء.',
          src: 'img/investment-skyline.webp',
          provenance: 'Stock photograph, shown until one of the group’s projects is shot.',
          focal: '50% 50%',
        },
      },
    ],
    companiesLabel: 'الشركات',
    companies: [
      {
        name: 'إي بي آي للنقل والخدمات اللوجستية',
        legal: 'E B I for Transportation and Logistics Services',
        scope: 'نقل البضائع والأفراد برًّا وبحرًا وجوًّا، ومنه استئجار السفن وعقود شحن النفط والغاز.',
        href: '/transport-logistics',
        entity: 'egypt',
      },
      {
        name: 'إي بي آي سمارت للاستثمار',
        legal: 'E B I Smart Investment L.L.C',
        scope: 'أنشطة قابضة وإدارة شركات تابعة في التجارة والنقل والمقاولات والتمويل.',
        href: '/smart-investments',
        entity: 'uae',
      },
    ],
    platform: {
      label: 'المنصة',
      h2: 'رحلة دن',
      text:
        'منصة نقل مشترك مبنية على رحلات مجدولة: تُشارك المقاعد، ويُعرف السعر قبل أن يستقل أحد السيارة، فتكلّف الرحلة الراكب أقل وتظل مجدية للسائق.',
      href: '/rehladone',
      cta: 'تعرّف على المنصة',
      frame: {
        ratio: '9/16',
        note: 'تطبيق رحلة دن على هاتفين: شاشة تسجيل دخول بالعربية وقائمة رحلات بحث عنها المستخدم.',
        alt: 'تطبيق رحلة دن على هاتفين، يعرض شاشة تسجيل دخول بالعربية وقائمة رحلات.',
        src: 'img/rehladone-mockup.webp',
        provenance: 'Product mockup supplied by Rehladone, not a photograph.',
        focal: '50% 50%',
        fit: 'contain',
      },
    },
    standard: {
      label: 'المعيار',
      h2: 'معيار واحد، وكل ما فيه قابل للتحقق.',
      p1:
        'المجموعة التي تستأجر السفن وتنقل البضائع وتطوّر مشروعات الطاقة وتستثمر رأس المال تُحكم بشيء واحد: هل ما وعدت به هو ما حدث. ولذلك تُعرض الشركتان بالمعيار نفسه: طريقة واحدة في عرض السعر، وطريقة واحدة في التقارير، وطريقة واحدة في الرد حين يحدث خلل.',
      p2:
        'الأسماء القانونية تبقى في مواضعها: على العقود والفواتير والتراخيص وأوراق الجمارك. وفوقها اسم إي بي آي يونايتد، فيقابل العميل أو البنك أو الجهة الحكومية هوية واحدة يستطيع تتبّعها حتى الشركة التي توقّع.',
      evidence: [
        { k: 'مصر', v: 'النقل والخدمات اللوجستية' },
        { k: 'الإمارات', v: 'الاستثمار الذكي' },
        { k: 'العلامة الجامعة', v: 'إي بي آي يونايتد' },
        { k: 'التأسيس', v: '2020' },
      ],
      note:
        'تُنشر مراجع العملاء والشهادات وسجل المشروعات كل واحدة عند تأكيدها، ولا تُملأ في الأثناء بما يشبهها.',
      frame: {
        ratio: '3/2',
        note: 'مدير عند نافذة مكتب يطل على المدينة.',
        alt: 'رجل يقف عند نافذة تمتد من الأرض إلى السقف تطل على مدينة، وأوراق ونظارة على المكتب خلفه.',
        src: 'img/standard-office.webp',
        provenance: 'Stock photograph, shown until the group’s own room is shot.',
        focal: '50% 50%',
      },
    },
    close: {
      h2: ['ابدأ من الشركة', 'التي تناسب العمل.'],
      text: 'لنقل البضائع والأفراد مسار واحد، وللاستثمار والأنشطة القابضة مسار آخر، وكلاهما يصل إلى المجموعة.',
      cta: 'تواصل مع المجموعة',
      phone: '+971 55 724 3353',
      email: 'info@ebiunited.com',
    },
  },
} as const;

export type HomeContent = (typeof home)[Locale];
