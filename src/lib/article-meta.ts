/* Search-result title and description for articles whose own headline or subtitle is too long for
   results (about 65 characters for a title, 160 for a description). The page itself keeps its full
   headline and subtitle; only the <title> and meta description use these. Add an entry when a new
   article's headline or subtitle goes over the limit. */
export const ARTICLE_META: Record<string, Partial<Record<"en" | "ru" | "uz", { title?: string; description?: string }>>> = {
  "hybrid-fuel-electricity-accounting": {
    en: {
      title: "Fuel and electricity for hybrid company cars: write-off rules",
      description:
        "Why applying two norms to the full mileage doubles consumption, how to check it with one formula, and what to write in the accounting policy.",
    },
    ru: { title: "Бензин и электричество для гибридов: как списывать расход" },
    uz: {
      title: "Gibrid avtomobillar: benzin va elektr sarfini hisobdan chiqarish",
      description:
        "Nega butun masofaga ikki meʼyor sarfni ikki baravar oshiradi, uni bitta formula bilan qanday tekshirish va hisob siyosatida nimani belgilash kerak.",
    },
  },
  "tashkent-international-financial-centre": {
    en: {
      title: "Tashkent International Financial Centre: the 2026 law",
      description:
        "Constitutional Law ZRU-1158 of 13 July 2026 creates the Tashkent International Financial Centre: legal structure, tax regime and comparison with DIFC and AIFC.",
    },
    ru: {
      title: "Ташкентский международный финансовый центр: закон 2026 года",
      description:
        "Конституционный закон № ЗРУ-1158 от 13 июля 2026 года учреждает Ташкентский международный финансовый центр: правовая основа, налоги, сравнение с DIFC и AIFC.",
    },
    uz: {
      title: "Toshkent xalqaro moliya markazi: 2026-yilgi qonun",
      description:
        "OʻRQ-1158-sonli Konstitutsiyaviy qonun (2026-yil 13-iyul) Toshkent xalqaro moliya markazini tashkil etadi: huquqiy asos, soliqlar, DIFC va AIFC bilan taqqoslash.",
    },
  },
  "product-safety-market-surveillance-uzbekistan": {
    en: {
      title: "Product safety and market surveillance laws in Uzbekistan",
      description:
        "Two laws signed on 18 December 2026 set who answers for the safety of goods sold in Uzbekistan and how the state checks them. In force from 20 December 2027.",
    },
    ru: {
      title: "Безопасность продукции и рыночный надзор в Узбекистане",
      description:
        "18 декабря 2026 года подписаны два закона: кто отвечает за безопасность товаров в Узбекистане и как государство проверяет их на рынке. В силе с 20 декабря 2027 года.",
    },
    uz: {
      title: "Oʻzbekistonda mahsulot xavfsizligi va bozor nazorati",
      description:
        "2026-yil 18-dekabrda ikki qonun imzolandi: tovarlar xavfsizligi uchun kim javob beradi va davlat ularni qanday tekshiradi. 2027-yil 20-dekabrdan kuchga kiradi.",
    },
  },
  "creative-industry-park-uzbekistan": {
    en: {
      title: "Creative Industry Park in Uzbekistan: tax benefits and rules",
      description:
        "Uzbekistan's Creative Industry Park: the legal framework, tax incentives for residents and support for creative businesses and professionals.",
    },
    ru: {
      title: "Креативный парк в Узбекистане: налоговые льготы резидентов",
      description:
        "Креативный парк Узбекистана: правовая база, налоговые льготы резидентов и меры поддержки для бизнеса и специалистов креативных индустрий.",
    },
    uz: {
      title: "Creative Industry Park: Oʻzbekistonda soliq imtiyozlari",
      description:
        "Oʻzbekistonning Kreativ industriyalar parki: huquqiy asos, rezidentlar uchun soliq imtiyozlari va qoʻllab-quvvatlash mexanizmlari.",
    },
  },
  "payroll-social-contributions": {
    en: {
      title: "Payroll and social contributions in Uzbekistan: employer duties",
      description:
        "A practical guide for employers in Uzbekistan: personal income tax, social tax, pension contributions, reporting and common compliance risks.",
    },
    ru: { title: "Зарплата и соцналог в Узбекистане: обязанности работодателя" },
    uz: {
      title: "Ish haqi va ijtimoiy badallar: ish beruvchi majburiyatlari",
      description:
        "Oʻzbekistonda ish beruvchilar uchun amaliy qoʻllanma: daromad soligʻi, ijtimoiy soliq, pensiya badallari va hisobot.",
    },
  },
  "licensing-procedures-uzbekistan": {
    ru: { title: "Лицензирование видов деятельности в Узбекистане: процедуры" },
    uz: { title: "Oʻzbekistonda faoliyatni litsenziyalash tartiblari" },
  },
  "accounting-law-uzbekistan": {
    ru: {
      description:
        "Практический обзор закона о бухгалтерском учёте в Узбекистане: кто обязан вести учёт, какая отчётность нужна и какие штрафы предусмотрены.",
    },
    uz: {
      title: "Oʻzbekistonda buxgalteriya hisobi toʻgʻrisidagi qonun",
      description:
        "Oʻzbekistonning buxgalteriya hisobi toʻgʻrisidagi qonuni: kim rioya qilishi shart, qanday hisobotlar talab etiladi va qanday jarimalar qoʻllaniladi.",
    },
  },
  "escrow-accounts-uzbekistan": {
    en: {
      description:
        "Escrow accounts in Uzbekistan: what the 2025–2026 reforms mean for buyers, sellers and developers.",
    },
    uz: { title: "Oʻzbekistonda escrow hisobvaraqlari: huquqiy mexanizmlar" },
  },
  "crypto-asset-service-providers-uzbekistan": {
    uz: { title: "Oʻzbekistonda kriptoaktiv xizmatlari: litsenziyalash" },
  },
  "llc-uzbekistan": {
    en: {
      description:
        "Since 22 July 2026 Uzbek LLCs work under a new law. What changed for owners and directors: capital, share sales, exit, profit, governance, approvals.",
    },
    ru: {
      description:
        "С 22 июля 2026 года ООО в Узбекистане работают по новому закону. Что изменилось: уставный фонд, продажа доли, выход, прибыль, управление, одобрение сделок.",
    },
    uz: {
      description:
        "2026 yil 22 iyuldan Oʻzbekistonda MChJlar yangi qonun boʻyicha ishlaydi. Nima oʻzgardi: ustav fondi, ulushni sotish, chiqish, foyda, boshqaruv va bitimlar.",
    },
  },
  "voluntary-liquidation-uzbekistan": {
    en: {
      description:
        "A practical walkthrough of simplified voluntary liquidation of companies in Uzbekistan after the 2019 reform and the 2025–2026 amendments.",
    },
    ru: {
      description:
        "Как проходит упрощённая добровольная ликвидация компании в Узбекистане после реформы 2019 года и изменений 2025–2026 годов.",
    },
    uz: {
      description:
        "2019-yilgi islohot va 2025–2026-yillardagi oʻzgarishlardan keyin Oʻzbekistonda kompaniyani ixtiyoriy tugatishning soddalashtirilgan tartibi.",
    },
  },
  "online-gambling-uzbekistan": {
    en: {
      description:
        "The regulatory framework and licensing requirements for online gambling, lottery and betting platforms in Uzbekistan, in force since 1 January 2025.",
    },
    uz: {
      description:
        "2025-yil 1-yanvardan amalda: Oʻzbekistonda onlayn qimor oʻyinlari, lotereya va bukmekerlik platformalari uchun tartibga solish va litsenziya talablari.",
    },
  },
  "representative-offices-uzbekistan": {
    en: {
      description:
        "A step-by-step guide to accrediting a foreign company's representative office in Uzbekistan: documents, timelines, state duty and ongoing obligations.",
    },
    ru: {
      description:
        "Пошаговое руководство по аккредитации представительства иностранной компании в Узбекистане: документы, сроки, госпошлина и текущие обязательства.",
    },
    uz: {
      description:
        "Oʻzbekistonda xorijiy kompaniya vakolatxonasini akkreditatsiya qilish: hujjatlar, muddatlar, davlat boji va doimiy majburiyatlar.",
    },
  },
  "special-economic-zones-uzbekistan": {
    ru: {
      description:
        "Налоговые, таможенные и правовые льготы участников специальных экономических зон (СЭЗ) в Узбекистане по действующему Налоговому кодексу.",
    },
    uz: {
      description:
        "Oʻzbekistonda maxsus iqtisodiy zonalar (MIZ) ishtirokchilari uchun amaldagi Soliq kodeksi boʻyicha soliq, bojxona va huquqiy imtiyozlar.",
    },
  },
  "islamic-finance-uzbekistan": {
    uz: {
      description:
        "Oʻzbekistonda islom moliyasi boʻyicha amaliy qoʻllanma: qonunchilik, ruxsat etilgan vositalar va MMTlar uchun majburiyatlar.",
    },
  },
};
