import type { LocalizedArticle } from "../publications";

const article: Record<string, LocalizedArticle> = {
  en: {
    subtitle: "Explore the specialized legal framework, significant tax incentives, and unique support mechanisms available for businesses and professionals within Uzbekistan's rapidly developing Creative Park.",
    author: "Advizen Legal Practice",
    readTime: "7 min read",
    inShort: {
      figures: [
        { value: "UP-61", label: "Presidential Decree of 26 March 2025 that established the Creative Park" },
        { value: "ZRU-970", label: "Law of 3 October 2024 \"On Creative Industry\" that defines which activities qualify" },
        { value: "50%", label: "Reduction of the PIT rate on employees' salaries and of the social tax rate (Tax Code, Art. 483)" },
        { value: "1 May 2025 – 1 Jan 2031", label: "Period during which the resident incentives apply" },
      ],
      points: [
        "Organisations and individuals that create and commercialise creative products, such as literature, applied arts and crafts, architecture and design, and fine arts, are the main candidates for Park residency.",
        "Residents are turnover tax payers regardless of their income (Tax Code, Art. 483) and can switch to the generally established tax procedure if that is more advantageous.",
        "Park residents can receive interest-free loans and grants, subject to certain conditions.",
        "The benefits are in force: Law No. ZRU-1104 of 25 December 2025 added them to Article 483 of the Tax Code.",
      ],
    },
    content: [
      {
        type: "p" as const,
        text: "Uzbekistan is actively cultivating a dynamic environment for innovation and artistic enterprise through the establishment of its Creative Park. This initiative represents a strategic move to foster growth, collaboration, and international integration within the creative economy. For businesses and professionals operating in this sector, understanding the distinct advantages of becoming a resident of this Park is crucial for strategic planning and accelerated development.",
      },
      { type: "h2" as const, text: "What is the Creative Park?" },
      {
        type: "p" as const,
        text: "The Creative Park, established under Presidential Decree No. UP-61 dated March 26, 2025 (the decree calls it the Creative Industries Park), is designed as a national hub to stimulate and support the creative economy. Beyond providing a physical space, its core objectives include creating favourable conditions for the development of diverse creative industries, attracting both local and foreign investments into the sector, and ensuring access to necessary resources and infrastructure for its residents.",
      },
      {
        type: "ul" as const,
        items: [
          "Developing a robust ecosystem to increase the turnover and export potential of creative products, including integration of electronic platforms into international markets",
          "Facilitating job creation, labour market analysis, and the continuous training and upskilling of creative professionals",
          "Promoting innovation and creativity across all related industries",
          "Establishing regional branches to expand reach and impact across Uzbekistan",
        ],
      },
      { type: "h2" as const, text: "Defining the creative industry: who can become a resident?" },
      {
        type: "p" as const,
        text: "According to Law No. ZRU-970 of October 3, 2024, \"On Creative Industry,\" the scope of creative industries is broadly defined. Entities and individuals engaged in the following fields and aiming to develop and commercialise creative products are the primary candidates for residency:",
      },
      {
        type: "ul" as const,
        items: [
          "Literary Creativity: authorship, content writing",
          "Applied Arts and Craftsmanship: traditional and contemporary crafts, design",
          "Architecture, Design, and Urban Planning: architectural services, urban development, landscape design",
          "Fine Arts: painting, sculpture, graphic arts",
          "Other Creative Activities: encompassing the creation, production, storage, distribution, and promotion of creative products",
        ],
      },
      { type: "h2" as const, text: "Tax, customs, and financial incentives" },
      {
        type: "p" as const,
        text: "A key driver for businesses to consider residency is the package of incentives in force from May 1, 2025 to January 1, 2031. The tax incentives are set out in Article 483 of the Tax Code, added by Law No. ZRU-1104 of December 25, 2025:",
      },
      {
        type: "ul" as const,
        items: [
          "Reduced Personal Income Tax (PIT): PIT on employees' salaries is paid at a rate reduced by 50%, i.e. 6% instead of the standard 12%, which raises take-home pay for the same gross salary",
          "Reduced Social Tax: social tax is paid at a rate reduced by 50%, i.e. 6% instead of the standard 12%, lowering the employer's cost of employment",
          "Turnover Tax Regime: residents are turnover tax payers regardless of the amount of income from sales of goods (services), with the option to switch to the generally established tax procedure if more advantageous",
          "Interest-Free Loans and Grants: provision of interest-free loans and grants for Park residents, subject to certain conditions, offering direct financial support for development and innovation",
        ],
      },
      {
        type: "blockquote" as const,
        text: "Tax Code, Art. 483 (unofficial translation): \"From 1 May 2025 to 1 January 2031, residents of the Creative Park pay personal income tax on their employees' income in the form of wages, as well as social tax, at tax rates reduced by 50 percent relative to the established tax rates, and are turnover tax payers regardless of the amount of income received from the sale of goods (services).\" The rule was added by Law No. ZRU-1104 of 25 December 2025, so the benefits apply in practice.",
      },
      { type: "h2" as const, text: "An ecosystem of support beyond financials" },
      {
        type: "p" as const,
        text: "Residents of the Creative Park also gain access to a supportive ecosystem designed to foster growth and innovation:",
      },
      {
        type: "ul" as const,
        items: [
          "Infrastructure Access: use of modern infrastructure and facilities within the Park",
          "Consulting Services: access to specialised consulting services to aid business development",
          "Programme Participation: opportunities to participate in programmes aimed at refining new ideas and improving creative output",
          "Networking: a dedicated environment for collaboration, knowledge sharing, and forging partnerships within the creative community",
          "Talent Development: benefit from initiatives focused on training and upskilling personnel in cutting-edge creative professions",
        ],
      },
    ],
    faq: [
      {
        question: "What tax incentives does Uzbekistan's Creative Park offer?",
        answer: "Residents of the Creative Park benefit from a 50% reduction in Personal Income Tax (PIT) rates for employees, a 50% reduction in Social Tax, access to a flexible turnover tax regime regardless of total income, and eligibility for interest-free loans and grants. The incentives apply from May 1, 2025 to January 1, 2031; the tax benefits are set out in Article 483 of the Tax Code.",
      },
      {
        question: "Who qualifies as a resident of Uzbekistan's Creative Park?",
        answer: "Residency is available to commercial organisations and individuals engaged in creative industries as defined by Law No. ZRU-970 of October 3, 2024. Eligible activities include literary creativity (authorship, content writing), applied arts and craftsmanship, architecture and design, urban planning, fine arts (painting, sculpture, graphic arts), and other activities involving the creation, production, distribution, and promotion of creative products.",
      },
      {
        question: "When was Uzbekistan's Creative Park established and when do the incentives apply?",
        answer: "The Creative Park was established under Presidential Decree No. UP-61 dated March 26, 2025. The incentives for residents apply from May 1, 2025 to January 1, 2031. Law No. ZRU-1104 of December 25, 2025 added the tax benefits to Article 483 of the Tax Code with the same period.",
      },
      {
        question: "Are the tax benefits of Uzbekistan's Creative Park currently in effect?",
        answer: "Yes. Law No. ZRU-1104 of December 25, 2025 added the benefits to Article 483 of the Tax Code. From May 1, 2025 to January 1, 2031, Creative Park residents pay PIT on employees' salaries and social tax at rates reduced by 50% (6% instead of 12%) and are turnover tax payers regardless of their income.",
      },
    ],
  },
  ru: {
    subtitle: "Узнайте о специализированной правовой базе, существенных налоговых льготах и уникальных механизмах поддержки, доступных для бизнеса и профессионалов в стремительно развивающемся Креативном парке Узбекистана.",
    author: "Юридическая практика Advizen",
    readTime: "7 мин чтения",
    inShort: {
      figures: [
        { value: "УП-61", label: "Указ Президента от 26 марта 2025 года о создании Креативного парка" },
        { value: "ЗРУ-970", label: "Закон от 3 октября 2024 года «О творческих индустриях», определяющий подходящие виды деятельности" },
        { value: "50%", label: "Снижение ставок НДФЛ с зарплат сотрудников и социального налога (ст. 483 НК)" },
        { value: "1 мая 2025 – 1 января 2031", label: "Период действия льгот для резидентов" },
      ],
      points: [
        "Основные кандидаты на резидентство Парка — юридические и физические лица, создающие и коммерциализирующие творческие продукты: литература, декоративно-прикладное искусство и ремёсла, архитектура и дизайн, изобразительное искусство.",
        "Резиденты являются плательщиками налога с оборота независимо от размера дохода (ст. 483 НК) и могут перейти на общеустановленный порядок налогообложения, если это выгоднее.",
        "Резидентам Парка при соблюдении определённых условий предоставляются беспроцентные займы и гранты.",
        "Льготы действуют: Закон № ЗРУ-1104 от 25 декабря 2025 года включил их в статью 483 Налогового кодекса.",
      ],
    },
    content: [
      {
        type: "p" as const,
        text: "Узбекистан активно формирует динамичную среду для инноваций и художественного предпринимательства путём создания Креативного парка. Эта инициатива представляет собой стратегический шаг к стимулированию роста, сотрудничества и международной интеграции в рамках креативной экономики. Для бизнеса и специалистов, работающих в этой сфере, понимание уникальных преимуществ резидентства в Парке имеет ключевое значение для стратегического планирования и ускоренного развития.",
      },
      { type: "h2" as const, text: "Что такое Креативный парк?" },
      {
        type: "p" as const,
        text: "Креативный парк, созданный Указом Президента № УП-61 от 26 марта 2025 года (в указе он назван «Парк творческих индустрий»), задуман как национальный центр для стимулирования и поддержки креативной экономики. Помимо предоставления физического пространства, его ключевые задачи включают создание благоприятных условий для развития разнообразных творческих индустрий, привлечение как отечественных, так и иностранных инвестиций в сектор, а также обеспечение резидентов необходимыми ресурсами и инфраструктурой.",
      },
      {
        type: "ul" as const,
        items: [
          "Развитие устойчивой экосистемы для увеличения оборота и экспортного потенциала творческих продуктов, включая интеграцию электронных платформ в международные рынки",
          "Содействие созданию рабочих мест, анализу рынка труда и непрерывному обучению и повышению квалификации творческих специалистов",
          "Содействие инновациям и творчеству во всех смежных отраслях",
          "Создание региональных филиалов для расширения охвата и воздействия по всему Узбекистану",
        ],
      },
      { type: "h2" as const, text: "Определение творческих индустрий: кто может стать резидентом?" },
      {
        type: "p" as const,
        text: "В соответствии с Законом № ЗРУ-970 от 3 октября 2024 года «О творческих индустриях» сфера творческих индустрий определена в широком смысле. Основными кандидатами на резидентство являются юридические лица и физические лица, занятые в следующих областях и стремящиеся к разработке и коммерциализации творческих продуктов:",
      },
      {
        type: "ul" as const,
        items: [
          "Литературное творчество: авторство, создание контента",
          "Декоративно-прикладное искусство и ремёсла: традиционные и современные ремёсла, дизайн",
          "Архитектура, дизайн и градостроительство: архитектурные услуги, городское развитие, ландшафтный дизайн",
          "Изобразительное искусство: живопись, скульптура, графика",
          "Иные виды творческой деятельности: охватывающие создание, производство, хранение, распространение и продвижение творческих продуктов",
        ],
      },
      { type: "h2" as const, text: "Налоговые, таможенные и финансовые льготы" },
      {
        type: "p" as const,
        text: "Ключевым стимулом для рассмотрения возможности резидентства является пакет льгот, действующий с 1 мая 2025 года до 1 января 2031 года. Налоговые льготы закреплены в статье 483 Налогового кодекса, куда их включил Закон № ЗРУ-1104 от 25 декабря 2025 года:",
      },
      {
        type: "ul" as const,
        items: [
          "Снижение ставки НДФЛ: НДФЛ с зарплат сотрудников уплачивается по ставке, сниженной на 50%, то есть 6% вместо стандартных 12%, поэтому при той же начисленной зарплате сотрудник получает на руки больше",
          "Снижение ставки социального налога: социальный налог уплачивается по ставке, сниженной на 50%, то есть 6% вместо стандартных 12%, что сокращает расходы работодателя на персонал",
          "Налог с оборота: резиденты являются плательщиками налога с оборота независимо от размера дохода от реализации товаров (услуг), с возможностью перехода на общеустановленный порядок налогообложения, если это более выгодно",
          "Беспроцентные займы и гранты: предоставление резидентам Парка беспроцентных займов и грантов при соблюдении определённых условий, обеспечивающих прямую финансовую поддержку развития и инноваций",
        ],
      },
      {
        type: "blockquote" as const,
        text: "Статья 483 Налогового кодекса: «С 1 мая 2025 года до 1 января 2031 года резиденты Креативного парка: уплачивают налог на доходы физических лиц по доходам своих работников в виде оплаты труда, а также социальный налог по налоговым ставкам, сниженным на 50 процентов по отношению к установленным налоговым ставкам; являются плательщиками налога с оборота независимо от размера дохода, полученного от реализации товаров (услуг)». Норму включил в кодекс Закон № ЗРУ-1104 от 25 декабря 2025 года, поэтому льготы применяются на практике.",
      },
      { type: "h2" as const, text: "Экосистема поддержки, выходящая за рамки финансовых льгот" },
      {
        type: "p" as const,
        text: "Резиденты Креативного парка также получают доступ к поддерживающей экосистеме, созданной для стимулирования роста и инноваций:",
      },
      {
        type: "ul" as const,
        items: [
          "Доступ к инфраструктуре: использование современной инфраструктуры и объектов Парка",
          "Консультационные услуги: доступ к специализированным консультационным услугам для содействия развитию бизнеса",
          "Участие в программах: возможность участия в программах, направленных на совершенствование новых идей и улучшение творческого результата",
          "Нетворкинг: специализированная среда для сотрудничества, обмена знаниями и установления партнёрских отношений в творческом сообществе",
          "Развитие талантов: использование инициатив, направленных на обучение и повышение квалификации персонала в передовых творческих профессиях",
        ],
      },
    ],
    faq: [
      {
        question: "Какие налоговые льготы дают резидентам Креативного парка в Узбекистане?",
        answer: "Резиденты Креативного парка пользуются снижением ставки НДФЛ на 50% для сотрудников, снижением ставки социального налога на 50%, доступом к гибкому режиму налога с оборота независимо от общего дохода, а также возможностью получения беспроцентных займов и грантов. Льготы действуют с 1 мая 2025 года до 1 января 2031 года; налоговые льготы закреплены в статье 483 Налогового кодекса.",
      },
      {
        question: "Кто может стать резидентом Креативного парка в Узбекистане?",
        answer: "Резидентство доступно коммерческим организациям и физическим лицам, занятым в творческих индустриях в соответствии с определением Закона № ЗРУ-970 от 3 октября 2024 года. Подходящие виды деятельности включают литературное творчество (авторство, создание контента), декоративно-прикладное искусство и ремёсла, архитектуру и дизайн, градостроительство, изобразительное искусство (живопись, скульптура, графика), а также иные виды деятельности, связанные с созданием, производством, распространением и продвижением творческих продуктов.",
      },
      {
        question: "Когда был создан Креативный парк в Узбекистане и с какого момента применяются льготы?",
        answer: "Креативный парк был создан Указом Президента № УП-61 от 26 марта 2025 года. Льготы для резидентов действуют с 1 мая 2025 года до 1 января 2031 года. Закон № ЗРУ-1104 от 25 декабря 2025 года включил налоговые льготы в статью 483 Налогового кодекса с тем же сроком.",
      },
      {
        question: "Действуют ли сейчас налоговые льготы Креативного парка в Узбекистане?",
        answer: "Да. Закон № ЗРУ-1104 от 25 декабря 2025 года включил льготы в статью 483 Налогового кодекса. С 1 мая 2025 года до 1 января 2031 года резиденты Креативного парка платят НДФЛ с зарплат сотрудников и социальный налог по ставкам, сниженным на 50% (6% вместо 12%), и являются плательщиками налога с оборота независимо от размера дохода.",
      },
    ],
  },
  uz: {
    subtitle: "Oʻzbekistonning tez rivojlanayotgan Kreativ industriyalar parki doirasida biznes va mutaxassislar uchun mavjud ixtisoslashtirilgan huquqiy tizim, muhim soliq imtiyozlari va noyob qoʻllab-quvvatlash mexanizmlarini oʻrganing.",
    author: "Advizen yuridik amaliyoti",
    readTime: "7 daqiqa oʻqish",
    inShort: {
      figures: [
        { value: "PF-61", label: "Kreativ industriyalar parkini tashkil etgan 2025-yil 26-martdagi Prezident Farmoni" },
        { value: "OʻRQ-970", label: "Mos faoliyat turlarini belgilovchi 2024-yil 3-oktabrdagi «Kreativ industriya toʻgʻrisida»gi Qonun" },
        { value: "50%", label: "Xodimlar ish haqidan olinadigan jismoniy shaxslardan olinadigan daromad soligʻi va ijtimoiy soliq stavkalarining kamayishi (Soliq kodeksi, 483-modda)" },
        { value: "2025-yil 1-may – 2031-yil 1-yanvar", label: "Rezidentlar uchun imtiyozlar amal qiladigan davr" },
      ],
      points: [
        "Kreativ mahsulotlarni yaratuvchi va tijoratlashtiruvchi yuridik va jismoniy shaxslar — adabiy ijod, amaliy sanʼat va hunarmandchilik, arxitektura va dizayn, tasviriy sanʼat sohalarida — Park rezidentligiga asosiy nomzodlardir.",
        "Rezidentlar daromadi miqdoridan qatʼi nazar aylanma soliq toʻlovchilari hisoblanadi (Soliq kodeksi, 483-modda) va zarur boʻlsa, umumbelgilangan soliq tartibiga oʻtishi mumkin.",
        "Park rezidentlariga muayyan shartlar asosida foizsiz kreditlar va grantlar beriladi.",
        "Imtiyozlar amalda: 2025-yil 25-dekabrdagi OʻRQ-1104-sonli Qonun ularni Soliq kodeksining 483-moddasiga kiritdi.",
      ],
    },
    content: [
      {
        type: "p" as const,
        text: "Oʻzbekiston Kreativ industriyalar parkini tashkil etish orqali innovatsiya va badiiy tadbirkorlik uchun dinamik muhitni faol ravishda shakllantirmoqda. Ushbu tashabbus kreativ iqtisodiyot doirasida oʻsish, hamkorlik va xalqaro integratsiyani ragʻbatlantirishga yoʻnaltirilgan strategik qadamni ifodalaydi. Ushbu sohada faoliyat yurituvchi biznes va mutaxassislar uchun Parkning rezidenti boʻlishning oʻziga xos afzalliklarini tushunish strategik rejalashtirish va jadallashtirilgan rivojlanish uchun muhim ahamiyatga ega.",
      },
      { type: "h2" as const, text: "Kreativ industriyalar parki nima?" },
      {
        type: "p" as const,
        text: "2025-yil 26-martdagi PF-61-sonli Prezident Farmoni bilan tashkil etilgan Kreativ industriyalar parki kreativ iqtisodiyotni ragʻbatlantirish va qoʻllab-quvvatlash uchun milliy markaz sifatida yaratilgan. Jismoniy makon taqdim etishdan tashqari, uning asosiy maqsadlari qatoriga xilma-xil kreativ industriyalarni rivojlantirish uchun qulay sharoit yaratish, sektorga mahalliy va xorijiy investitsiyalarni jalb qilish, hamda rezidentlarni zaruriy resurslar va infratuzilma bilan taʼminlash kiradi.",
      },
      {
        type: "ul" as const,
        items: [
          "Kreativ mahsulotlarning aylanmasini va eksport salohiyatini oshirish uchun mustahkam ekotizimni rivojlantirish, jumladan elektron platformalarni xalqaro bozorlarga integratsiya qilish",
          "Ish joylarini yaratishga koʻmaklashish, mehnat bozorini tahlil qilish va kreativ mutaxassislarni doimiy ravishda oʻqitish hamda malakasini oshirish",
          "Barcha tegishli sanoat tarmoqlarida innovatsiya va ijodkorlikni ragʻbatlantirish",
          "Butun Oʻzbekiston boʻylab taʼsir doirasini kengaytirish uchun mintaqaviy filiallar tashkil etish",
        ],
      },
      { type: "h2" as const, text: "Kreativ industriyalarni aniqlash: kim rezident boʻlishi mumkin?" },
      {
        type: "p" as const,
        text: "2024-yil 3-oktabrdagi «Kreativ industriya toʻgʻrisida»gi OʻRQ-970-sonli Qonunga muvofiq kreativ industriyalar doirasi keng maʼnoda belgilangan. Quyidagi sohalarda faoliyat yurituvchi va kreativ mahsulotlarni rivojlantirish hamda tijoratlashtirish maqsadidagi yuridik shaxslar va jismoniy shaxslar rezidentlikka asosiy nomzodlar hisoblanadi:",
      },
      {
        type: "ul" as const,
        items: [
          "Adabiy ijod: mualliflik, kontent yaratish",
          "Amaliy sanʼat va hunarmandchilik: anʼanaviy va zamonaviy hunarmandchilik, dizayn",
          "Arxitektura, dizayn va shaharni rejalashtirish: arxitektura xizmatlari, shahar taraqqiyoti, landshaft dizayni",
          "Tasviriy sanʼat: rassomlik, haykaltaroshlik, grafika sanʼati",
          "Boshqa ijodiy faoliyat turlari: kreativ mahsulotlarni yaratish, ishlab chiqarish, saqlash, tarqatish va targʻib qilishni oʻz ichiga oluvchi faoliyat",
        ],
      },
      { type: "h2" as const, text: "Soliq, bojxona va moliyaviy imtiyozlar" },
      {
        type: "p" as const,
        text: "Biznes uchun rezidentlikni koʻrib chiqishning asosiy omili — 2025-yil 1-maydan 2031-yil 1-yanvargacha amal qiladigan imtiyozlar toʻplamidir. Soliq imtiyozlari Soliq kodeksining 483-moddasida belgilangan, ularni 2025-yil 25-dekabrdagi OʻRQ-1104-sonli Qonun kiritgan:",
      },
      {
        type: "ul" as const,
        items: [
          "Jismoniy shaxslardan olinadigan daromad soligʻini kamaytirish: xodimlarning ish haqidan JShDS 50% ga kamaytirilgan stavkada, yaʼni standart 12% oʻrniga 6% stavkada toʻlanadi, shu sababli bir xil hisoblangan ish haqida xodim qoʻliga koʻproq oladi",
          "Ijtimoiy soliqni kamaytirish: ijtimoiy soliq 50% ga kamaytirilgan stavkada, yaʼni standart 12% oʻrniga 6% stavkada toʻlanadi, bu ish beruvchining xodimlarga xarajatlarini qisqartiradi",
          "Aylanma soliq: rezidentlar tovarlar (xizmatlar) realizatsiyasidan olingan daromad miqdoridan qatʼi nazar aylanma soliq toʻlovchilari hisoblanadi, zarur boʻlganda umumbelgilangan soliq tartibiga oʻtish imkoniyati mavjud",
          "Foizsiz kreditlar va grantlar: maʼlum shartlarga rioya etgan holda Park rezidentlariga beriladigan foizsiz kreditlar va grantlar rivojlanish va innovatsiyalarni bevosita moliyaviy qoʻllab-quvvatlaydi",
        ],
      },
      {
        type: "blockquote" as const,
        text: "Soliq kodeksining 483-moddasiga koʻra, 2025-yil 1-maydan 2031-yil 1-yanvargacha Park rezidentlari oʻz xodimlarining mehnat haqi koʻrinishidagi daromadlari boʻyicha jismoniy shaxslardan olinadigan daromad soligʻini, shuningdek ijtimoiy soliqni belgilangan soliq stavkalariga nisbatan 50 foizga kamaytirilgan stavkalarda toʻlaydi hamda tovarlar (xizmatlar) realizatsiyasidan olingan daromad miqdoridan qatʼi nazar aylanma soliq toʻlovchilari hisoblanadi. Ushbu norma Kodeksga 2025-yil 25-dekabrdagi OʻRQ-1104-sonli Qonun bilan kiritilgan, shuning uchun imtiyozlar amalda qoʻllaniladi.",
      },
      { type: "h2" as const, text: "Moliyaviy imtiyozlardan tashqari qoʻllab-quvvatlash ekotizimi" },
      {
        type: "p" as const,
        text: "Kreativ industriyalar parki rezidentlari oʻsish va innovatsiyalarni ragʻbatlantirish uchun yaratilgan qoʻllab-quvvatlash ekotizimiga ham kirish imkoniyatiga ega boʻladilar:",
      },
      {
        type: "ul" as const,
        items: [
          "Infratuzilmadan foydalanish: Park ichidagi zamonaviy infratuzilma va inshootlardan foydalanish",
          "Konsalting xizmatlari: biznesni rivojlantirishga koʻmaklashadigan ixtisoslashtirilgan konsalting xizmatlaridan foydalanish",
          "Dasturlarda ishtirok etish: yangi gʻoyalarni takomillashtirish va ijodiy natijalarni yaxshilashga qaratilgan dasturlarda ishtirok etish imkoniyatlari",
          "Tarmoq aloqalari: kreativ hamjamiyat doirasida hamkorlik, bilim almashish va sheriklik oʻrnatish uchun maxsus muhit",
          "Isteʼdodlarni rivojlantirish: ilgʻor ijodiy kasblar boʻyicha xodimlarni oʻqitish va malakasini oshirishga qaratilgan tashabbuslardan foydalanish",
        ],
      },
    ],
    faq: [
      {
        question: "Oʻzbekistonning Kreativ industriyalar parki qanday soliq imtiyozlari taklif etadi?",
        answer: "Kreativ industriyalar parki rezidentlari xodimlar uchun jismoniy shaxslardan olinadigan daromad soligʻi (JShDS) stavkalarini 50% ga kamaytirish, ijtimoiy soliqni 50% ga kamaytirish, jami daromadidan qatʼi nazar moslashuvchan aylanma soliq rejimidan foydalanish, shuningdek foizsiz kreditlar va grantlar olish imkoniyatidan bahramand boʻladilar. Imtiyozlar 2025-yil 1-maydan 2031-yil 1-yanvargacha amal qiladi; soliq imtiyozlari Soliq kodeksining 483-moddasida belgilangan.",
      },
      {
        question: "Oʻzbekistonning Kreativ industriyalar parki rezidenti boʻlish uchun kim munosib?",
        answer: "Rezidentlik 2024-yil 3-oktabrdagi OʻRQ-970-sonli Qonun taʼrifiga muvofiq kreativ industriyalarda faoliyat yurituvchi tijorat tashkilotlari va jismoniy shaxslar uchun mavjud. Mos faoliyat turlariga quyidagilar kiradi: adabiy ijod (mualliflik, kontent yaratish), amaliy sanʼat va hunarmandchilik, arxitektura va dizayn, shaharni rejalashtirish, tasviriy sanʼat (rassomlik, haykaltaroshlik, grafika sanʼati), shuningdek kreativ mahsulotlarni yaratish, ishlab chiqarish, tarqatish va targʻib qilish bilan bogʻliq boshqa faoliyat turlari.",
      },
      {
        question: "Oʻzbekistonning Kreativ industriyalar parki qachon tashkil etilgan va imtiyozlar qachondan amal qiladi?",
        answer: "Kreativ industriyalar parki 2025-yil 26-martdagi PF-61-sonli Prezident Farmoni bilan tashkil etilgan. Rezidentlar uchun imtiyozlar 2025-yil 1-maydan 2031-yil 1-yanvargacha amal qiladi. 2025-yil 25-dekabrdagi OʻRQ-1104-sonli Qonun soliq imtiyozlarini xuddi shu muddat bilan Soliq kodeksining 483-moddasiga kiritdi.",
      },
      {
        question: "Oʻzbekistonning Kreativ industriyalar parki soliq imtiyozlari hozir amal qiladimi?",
        answer: "Ha. 2025-yil 25-dekabrdagi OʻRQ-1104-sonli Qonun imtiyozlarni Soliq kodeksining 483-moddasiga kiritdi. 2025-yil 1-maydan 2031-yil 1-yanvargacha Park rezidentlari xodimlarning ish haqidan JShDS va ijtimoiy soliqni 50% ga kamaytirilgan stavkalarda (12% oʻrniga 6%) toʻlaydi hamda daromad miqdoridan qatʼi nazar aylanma soliq toʻlovchilari hisoblanadi.",
      },
    ],
  },
};

export default article;
