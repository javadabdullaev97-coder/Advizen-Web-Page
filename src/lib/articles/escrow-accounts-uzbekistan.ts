import type { LocalizedArticle } from "../publications";

const article: Record<string, LocalizedArticle> = {
  en: {
    subtitle: "What the 2025–2026 legislative reforms mean for buyers, sellers, and developers",
    author: "Advizen Legal Practice",
    readTime: "9 min read",
    inShort: {
      figures: [
        { value: "1 April 2026", label: "Start of notarial escrow for sales of real estate and of vehicles of categories M, N, O and G no older than 10 years" },
        { value: "9 December 2026", label: "The Senate unanimously approved the shared construction law with mandatory escrow; as of 17 December 2026 it awaits the President's signature" },
        { value: "≥ 10%", label: "Developer's own funds in the project cost under the new law, as reported; buyers' money may be raised only after at least 30% of construction is completed" },
        { value: "9 banks", label: "Banks with state participation whose notarial escrow fees are capped; private banks set their own tariffs" },
      ],
      points: [
        "Since 1 April 2026, sales of real estate, of vehicles of categories M, N, O and G no older than 10 years, and of special vehicles are paid through a notarial escrow account under a Presidential decree of 10 December 2025.",
        "The buyer pays the price in soum into an escrow account at a bank whose employee works at the notary's office. The seller receives the funds once the notary confirms the transaction.",
        "Mandatory escrow in shared construction (off-plan housing) is not in force. The Ministry of Justice confirmed this in January 2026. The new law was approved by the Senate on 9 December 2026 and, as of 17 December 2026, awaits the President's signature.",
        "As reported, the shared construction law will enter into force three months after signing and will apply only to projects whose construction permits are issued after that date.",
      ],
    },
    content: [
      {
        type: "p" as const,
        text: "Uzbekistan uses escrow in two settings, and their legal status differs. Notarial escrow for sales of real estate and qualifying vehicles has applied since April 1, 2026. Mandatory escrow in shared construction (off-plan housing) has been announced since 2025 but is not yet in force: as of 17 December 2026, the Senate has approved the law and it awaits the President's signature.",
      },
      { type: "h2" as const, text: "Background: why escrow?" },
      {
        type: "p" as const,
        text: "Buyers of off-plan apartments and other real estate used to pay developers and sellers directly, with little protection if the deal fell through. Escrow keeps the money at a bank until the transaction is completed. The Central Bank added the escrow account to the list of bank account types from November 12, 2025 (Instruction reg. No. 3420, as amended by reg. No. 3420-2).",
      },
      { type: "h2" as const, text: "Part 1: notarial escrow for real estate and vehicles (since April 1, 2026)" },
      {
        type: "p" as const,
        text: "From April 1, 2026, payment for real estate, for vehicles of categories M, N, O and G no older than 10 years, and for special vehicles goes through an escrow account. The basis is a Presidential decree of December 10, 2025. The buyer deposits the price in soum into an escrow account at a bank whose employee works at the notary's office. The notary confirms the transaction, and the seller then receives the funds. If the deal is cancelled, the money returns to the buyer. Escrow is not required for earlier housing investment contracts on which payments have already been made.",
      },
      { type: "h3" as const, text: "Fees" },
      {
        type: "p" as const,
        text: "There is no single fixed escrow fee. At the nine banks with state participation the fee is capped, and private banks set their own tariffs. Ask the bank for its current tariff before the transaction.",
      },
      { type: "h2" as const, text: "Part 2: escrow in shared construction (approved by the Senate, not yet signed)" },
      {
        type: "p" as const,
        text: "Presidential decree UP-11 of January 27, 2025 allowed developers to use escrow voluntarily from July 1, 2025 and planned an escrow-only model from January 1, 2026. That start did not take place. In January 2026, the Ministry of Justice said that reports of a January 1 start had no legal basis and that legislation had to be amended first.",
      },
      {
        type: "p" as const,
        text: "The Law «On the construction of apartment buildings and other real estate on the basis of shared participation» passed the Legislative Chamber on November 10, 2026, and the Senate approved it unanimously on December 9, 2026. As of December 17, 2026, it awaits the President's signature. According to media reports, it will enter into force three months after signing and will apply only to projects whose construction permits are obtained after it enters into force; projects with earlier permits are not covered.",
      },
      { type: "h3" as const, text: "What the law provides, as reported" },
      {
        type: "ul" as const,
        items: [
          "Buyers pay only into an escrow account at an authorised bank. The developer receives the money only after handing the flat over by act, and the bank's project loan is repaid from it first",
          "The developer's own funds must be at least 10% of the project cost; buyers' money may be raised only after at least 30% of construction is completed and the developer is registered in the Unified Information System",
          "Escrow funds cannot be seized or written off for the developer's debts, including in the developer's bankruptcy",
          "If the flat is not handed over on time, the buyer may refuse the contract without going to court; the bank returns the money within three working days after the termination is recorded in the system",
          "The buyer's right to the flat is registered when the contract is concluded, so after handover the apartment is registered directly to the buyer",
          "The minimum warranty on the main structures is 10 years",
          "A project becomes problematic if construction stops or handover is delayed without valid reasons for more than three months, or if the developer is declared insolvent",
        ],
      },
      {
        type: "p" as const,
        text: "These terms come from media reports (spot.uz, December 2026) on the text approved by the Senate. The text of the law has not been published yet, so check the signed law before relying on them.",
      },
      { type: "h2" as const, text: "Compliance considerations and key risks" },
      { type: "h3" as const, text: "Understating contract price" },
      {
        type: "p" as const,
        text: "Escrow funds must match the stated contract price and flow through a regulated bank, creating an evidentiary paper trail visible to tax authorities and financial intelligence units. Buyers who agree to declare a lower price expose themselves to potential liability under tax and anti-money laundering legislation.",
      },
      { type: "h3" as const, text: "Foreign currency transactions" },
      {
        type: "p" as const,
        text: "Real estate transactions in Uzbekistan are denominated in Uzbek som. Parties negotiating in USD must account for exchange rate movements between agreement signing and registration completion, as the escrow amount is fixed in som at the time of deposit.",
      },
      { type: "divider" as const },
      { type: "h2" as const, text: "Summary of key dates and rules" },
      {
        type: "ul" as const,
        items: [
          "November 12, 2025: the escrow account becomes a bank account type (Instruction reg. No. 3420-2)",
          "April 1, 2026: notarial escrow for sales of real estate and qualifying vehicles",
          "Escrow fees: capped at the nine banks with state participation; private banks set their own tariffs",
          "November 10, 2026: the Legislative Chamber passes the shared construction law",
          "December 9, 2026: the Senate approves it unanimously; as of December 17, 2026, it awaits the President's signature",
          "Under the new law, as reported: developer's own funds at least 10% of the project cost; buyers' money only after at least 30% of construction is completed",
          "As reported, the new law enters into force three months after signing and covers only construction permits issued after that",
        ],
      },
      {
        type: "sources",
        items: [
          { title: "Central Bank Instruction on opening bank accounts, reg. No. 3420", meta: "as amended by reg. No. 3420-2, in force from 12.11.2025", href: "https://lex.uz/docs/6379336" },
          { title: "Presidential decree of 10 December 2025", meta: "notarial escrow from 01.04.2026" },
          { title: "Presidential decree UP-11", meta: "27.01.2025" },
          {
            title: "Ministry of Justice: mandatory escrow in shared construction has not entered into force",
            meta: "spot.uz, 05.01.2026, in Russian",
            href: "https://www.spot.uz/ru/2026/01/05/escrow-delay/",
          },
          {
            title: "Legislative Chamber passes the law on shared construction",
            meta: "gazeta.uz, 10.11.2026, in Russian",
            href: "https://www.gazeta.uz/ru/2026/11/10/shared-equity-construction/",
          },
          {
            title: "Senate approves the law on escrow accounts in shared construction",
            meta: "spot.uz, 09.12.2026, in Russian",
            href: "https://www.spot.uz/ru/2026/12/09/shared-construction-senate/",
          },
          {
            title: "How escrow in shared construction will work: funding, refunds, warranty",
            meta: "spot.uz, 11.12.2026, in Russian",
            href: "https://www.spot.uz/ru/2026/12/11/escrow/",
          },
          {
            title: "Buyers to get escrow money back within 3 working days after termination",
            meta: "spot.uz, 09.12.2026, in Russian",
            href: "https://www.spot.uz/ru/2026/12/09/escrow-refund/",
          },
          {
            title: "How notarial escrow works and what banks charge",
            meta: "gazeta.uz, 28.03.2026, in Russian",
            href: "https://www.gazeta.uz/ru/2026/03/28/escrow/",
          },
        ],
      },
    ],
    faq: [
      {
        question: "When did escrow accounts become mandatory for real estate transactions in Uzbekistan?",
        answer: "From April 1, 2026, for sales of real estate, of vehicles of categories M, N, O and G no older than 10 years, and of special vehicles, under a Presidential decree of December 10, 2025. The price is paid into an escrow account and released to the seller after the notary confirms the transaction. Mandatory escrow in shared construction (off-plan housing) is not yet in force.",
      },
      {
        question: "How much does an escrow account cost for a property transaction in Uzbekistan?",
        answer: "There is no single fixed fee. At the nine banks with state participation the fee is capped, and private banks set their own tariffs. Check the bank's current tariff before the transaction.",
      },
      {
        question: "Is escrow mandatory for off-plan (shared construction) purchases in Uzbekistan?",
        answer: "Not yet. Decree UP-11 of January 27, 2025 planned an escrow-only model from January 1, 2026, but in January 2026 the Ministry of Justice said that this requirement had not entered into force. The Law on shared construction passed the Legislative Chamber on November 10, 2026, and the Senate approved it on December 9, 2026; as of December 17, 2026, it awaits the President's signature. As reported, it will enter into force three months after signing and apply only to projects whose construction permits are issued after that.",
      },
      {
        question: "Are escrow funds protected if a developer faces insolvency in Uzbekistan?",
        answer: "Under the shared construction law approved by the Senate, as reported by spot.uz, escrow funds cannot be seized or written off for the developer's debts, including in bankruptcy, and the developer receives buyers' money only after handing the flat over by act, once the bank's project loan is repaid. These rules are not in force yet: as of December 17, 2026, the law awaits the President's signature and will cover only projects with construction permits issued after it enters into force.",
      },
    ],
  },
  ru: {
    subtitle: "Что реформы законодательства 2025–2026 годов означают для покупателей, продавцов и застройщиков",
    author: "Юридическая практика Advizen",
    readTime: "9 мин чтения",
    inShort: {
      figures: [
        { value: "1 апреля 2026", label: "Начало нотариального эскроу при продаже недвижимости и транспортных средств категорий M, N, O и G не старше 10 лет" },
        { value: "9 декабря 2026", label: "Сенат единогласно одобрил Закон о долевом строительстве с обязательным эскроу; на 17 декабря 2026 года он ожидает подписи Президента" },
        { value: "≥ 10%", label: "Собственные средства застройщика от стоимости проекта по новому закону, по данным СМИ; деньги дольщиков можно привлекать только после выполнения не менее 30% строительства" },
        { value: "9 банков", label: "Банки с государственным участием, где комиссия за нотариальный эскроу ограничена; частные банки устанавливают тарифы сами" },
      ],
      points: [
        "С 1 апреля 2026 года продажа недвижимости, транспортных средств категорий M, N, O и G не старше 10 лет и спецтехники оплачивается через нотариальный эскроу-счёт по Указу Президента от 10 декабря 2025 года.",
        "Покупатель вносит цену в сумах на счёт эскроу в банке, сотрудник которого работает у нотариуса. Продавец получает средства после того, как нотариус подтвердит сделку.",
        "Обязательный эскроу в долевом строительстве не вступил в силу. Это подтвердил Минюст в январе 2026 года. Новый закон Сенат одобрил 9 декабря 2026 года, и на 17 декабря 2026 года он ожидает подписи Президента.",
        "По данным СМИ, Закон о долевом строительстве вступит в силу через три месяца после подписания и применится только к проектам, разрешения на строительство которых получены после этой даты.",
      ],
    },
    content: [
      {
        type: "p" as const,
        text: "В Узбекистане эскроу применяется в двух случаях, и их правовой статус различается. Нотариальный эскроу при продаже недвижимости и отдельных транспортных средств действует с 1 апреля 2026 года. Обязательный эскроу в долевом строительстве объявлен ещё в 2025 году, но в силу не вступил: на 17 декабря 2026 года закон одобрен Сенатом и ожидает подписи Президента.",
      },
      { type: "h2" as const, text: "Предпосылки: зачем нужен эскроу?" },
      {
        type: "p" as const,
        text: "Раньше покупатели строящихся квартир и иной недвижимости платили застройщикам и продавцам напрямую и почти не были защищены, если сделка срывалась. Эскроу удерживает деньги в банке до завершения сделки. Центральный банк включил эскроу-счёт в перечень видов банковских счетов с 12 ноября 2025 года (Инструкция рег. № 3420 в ред. рег. № 3420-2).",
      },
      { type: "h2" as const, text: "Часть 1: нотариальный эскроу для недвижимости и транспортных средств (с 1 апреля 2026 года)" },
      {
        type: "p" as const,
        text: "С 1 апреля 2026 года оплата недвижимости, транспортных средств категорий M, N, O и G не старше 10 лет и спецтехники проходит через счёт эскроу. Основание — Указ Президента от 10 декабря 2025 года. Покупатель вносит цену в сумах на счёт эскроу в банке, сотрудник которого работает у нотариуса. Нотариус подтверждает сделку, после чего продавец получает средства. Если сделка отменяется, деньги возвращаются покупателю. Эскроу не требуется по ранее заключённым договорам инвестирования в жильё, по которым платежи уже внесены.",
      },
      { type: "h3" as const, text: "Комиссии" },
      {
        type: "p" as const,
        text: "Единой фиксированной комиссии за эскроу нет. В девяти банках с государственным участием комиссия ограничена предельным размером, частные банки устанавливают тарифы сами. Действующий тариф стоит уточнить в банке до сделки.",
      },
      { type: "h2" as const, text: "Часть 2: эскроу в долевом строительстве (одобрен Сенатом, ещё не подписан)" },
      {
        type: "p" as const,
        text: "Указ Президента УП-11 от 27 января 2025 года разрешил застройщикам с 1 июля 2025 года использовать эскроу добровольно и предусмотрел переход только на эскроу с 1 января 2026 года. Этот переход не состоялся. В январе 2026 года Минюст заявил, что сообщения о старте 1 января не имеют под собой правовой основы и сначала нужно изменить законодательство.",
      },
      {
        type: "p" as const,
        text: "Закон «О строительстве многоквартирных домов и других объектов недвижимости на основе долевого участия» Законодательная палата приняла 10 ноября 2026 года, а Сенат единогласно одобрил 9 декабря 2026 года. На 17 декабря 2026 года он ожидает подписи Президента. По данным СМИ, закон вступит в силу через три месяца после подписания и применится только к проектам, разрешения на строительство которых получены после его вступления в силу; проекты с более ранними разрешениями под него не подпадают.",
      },
      { type: "h3" as const, text: "Что предусматривает закон, по сообщениям прессы" },
      {
        type: "ul" as const,
        items: [
          "Дольщик платит только на эскроу-счёт в уполномоченном банке. Застройщик получает деньги только после передачи квартиры по акту, и сначала из них гасится проектный кредит банка",
          "Собственные средства застройщика — не менее 10% стоимости проекта; деньги дольщиков можно привлекать только после выполнения не менее 30% объёма строительства и регистрации застройщика в Единой информационной системе",
          "Средства эскроу нельзя арестовать или списать по долгам застройщика, в том числе при его банкротстве",
          "Если квартиру не сдали в срок, дольщик вправе отказаться от договора без суда; банк возвращает деньги в течение трёх рабочих дней после внесения расторжения в систему",
          "Право дольщика на квартиру регистрируется ещё при заключении договора, поэтому после сдачи квартира оформляется сразу на дольщика",
          "Минимальный гарантийный срок на основные конструкции — 10 лет",
          "Объект признаётся проблемным, если стройка остановлена или сдача задержана без уважительных причин более чем на три месяца либо застройщик признан неплатёжеспособным",
        ],
      },
      {
        type: "p" as const,
        text: "Эти условия известны из сообщений СМИ (spot.uz, декабрь 2026 года) о тексте, одобренном Сенатом. Текст закона ещё не опубликован, поэтому перед тем как на них опираться, нужно сверить подписанный закон.",
      },
      { type: "h2" as const, text: "Вопросы соответствия и ключевые риски" },
      { type: "h3" as const, text: "Занижение цены договора" },
      {
        type: "p" as const,
        text: "Средства на счёте эскроу должны соответствовать заявленной цене договора и проходить через регулируемый банк, что создаёт документальный след, доступный налоговым органам и подразделениям финансовой разведки. Покупатели, соглашающиеся на указание заниженной цены, рискуют понести ответственность в соответствии с налоговым законодательством и законодательством о противодействии отмыванию денег.",
      },
      { type: "h3" as const, text: "Сделки в иностранной валюте" },
      {
        type: "p" as const,
        text: "Сделки с недвижимостью в Узбекистане номинируются в узбекских сумах. Стороны, ведущие переговоры в долларах США, должны учитывать колебания обменного курса между подписанием договора и завершением регистрации, поскольку сумма эскроу фиксируется в сумах на момент внесения.",
      },
      { type: "divider" as const },
      { type: "h2" as const, text: "Краткое изложение ключевых дат и правил" },
      {
        type: "ul" as const,
        items: [
          "12 ноября 2025 года: эскроу-счёт становится видом банковского счёта (Инструкция рег. № 3420-2)",
          "1 апреля 2026 года: нотариальный эскроу при продаже недвижимости и отдельных транспортных средств",
          "Комиссия за эскроу: ограничена в девяти банках с государственным участием, частные банки устанавливают тарифы сами",
          "10 ноября 2026 года: Законодательная палата приняла Закон о долевом строительстве",
          "9 декабря 2026 года: Сенат единогласно одобрил закон; на 17 декабря 2026 года он ожидает подписи Президента",
          "По новому закону, по данным СМИ: собственные средства застройщика не менее 10% стоимости проекта; деньги дольщиков — только после выполнения не менее 30% строительства",
          "По данным СМИ, новый закон вступит в силу через три месяца после подписания и применится только к разрешениям на строительство, полученным после этого",
        ],
      },
      {
        type: "sources",
        items: [
          { title: "Инструкция ЦБ о порядке открытия банковских счетов, рег. № 3420", meta: "в ред. рег. № 3420-2, в силе с 12.11.2025", href: "https://lex.uz/docs/6379336" },
          { title: "Указ Президента от 10 декабря 2025 года", meta: "нотариальный эскроу с 01.04.2026" },
          { title: "Указ Президента УП-11", meta: "27.01.2025" },
          {
            title: "Минюст: обязательный эскроу в долевом строительстве не вступил в силу",
            meta: "spot.uz, 05.01.2026",
            href: "https://www.spot.uz/ru/2026/01/05/escrow-delay/",
          },
          {
            title: "Законодательная палата приняла закон о долевом строительстве",
            meta: "gazeta.uz, 10.11.2026",
            href: "https://www.gazeta.uz/ru/2026/11/10/shared-equity-construction/",
          },
          {
            title: "Сенат одобрил закон об эскроу-счетах в сфере долевого строительства",
            meta: "spot.uz, 09.12.2026",
            href: "https://www.spot.uz/ru/2026/12/09/shared-construction-senate/",
          },
          {
            title: "Как будет работать эскроу в долевом строительстве: финансирование, возврат, гарантия",
            meta: "spot.uz, 11.12.2026",
            href: "https://www.spot.uz/ru/2026/12/11/escrow/",
          },
          {
            title: "Дольщикам будут возвращать деньги с эскроу-счёта за 3 рабочих дня после расторжения договора",
            meta: "spot.uz, 09.12.2026",
            href: "https://www.spot.uz/ru/2026/12/09/escrow-refund/",
          },
          {
            title: "Как работает нотариальный эскроу и сколько берут банки",
            meta: "gazeta.uz, 28.03.2026",
            href: "https://www.gazeta.uz/ru/2026/03/28/escrow/",
          },
        ],
      },
    ],
    faq: [
      {
        question: "С какого момента счета эскроу стали обязательными для сделок с недвижимостью в Узбекистане?",
        answer: "С 1 апреля 2026 года — для продажи недвижимости, транспортных средств категорий M, N, O и G не старше 10 лет и спецтехники, по Указу Президента от 10 декабря 2025 года. Цена вносится на счёт эскроу и перечисляется продавцу после того, как нотариус подтвердит сделку. Обязательный эскроу в долевом строительстве пока не вступил в силу.",
      },
      {
        question: "Сколько стоит открытие счёта эскроу для сделки с недвижимостью в Узбекистане?",
        answer: "Единой фиксированной комиссии нет. В девяти банках с государственным участием комиссия ограничена предельным размером, частные банки устанавливают тарифы сами. Действующий тариф стоит уточнить в банке до сделки.",
      },
      {
        question: "Обязателен ли эскроу при покупке строящегося жилья (долевое строительство) в Узбекистане?",
        answer: "Пока нет. Указ УП-11 от 27 января 2025 года предусматривал переход только на эскроу с 1 января 2026 года, но в январе 2026 года Минюст заявил, что это требование не вступило в силу. Закон о долевом строительстве Законодательная палата приняла 10 ноября 2026 года, Сенат одобрил 9 декабря 2026 года; на 17 декабря 2026 года он ожидает подписи Президента. По данным СМИ, закон вступит в силу через три месяца после подписания и применится только к проектам, разрешения на строительство которых получены после этого.",
      },
      {
        question: "Защищены ли средства на эскроу-счёте в случае несостоятельности застройщика в Узбекистане?",
        answer: "По Закону о долевом строительстве, одобренному Сенатом, средства эскроу, по данным spot.uz, нельзя арестовать или списать по долгам застройщика, в том числе при банкротстве, а застройщик получает деньги дольщиков только после передачи квартиры по акту и погашения проектного кредита банка. Эти нормы ещё не действуют: на 17 декабря 2026 года закон ожидает подписи Президента и охватит только проекты с разрешениями на строительство, полученными после его вступления в силу.",
      },
    ],
  },
  uz: {
    subtitle: "2025–2026-yilgi qonunchilik islohotlari xaridor, sotuvchi va qurilish kompaniyalari uchun nima anglatadi",
    author: "Advizen yuridik amaliyoti",
    readTime: "9 daqiqa oʻqish",
    inShort: {
      figures: [
        { value: "2026-yil 1-aprel", label: "Koʻchmas mulk hamda M, N, O va G toifalaridagi 10 yildan eski boʻlmagan transport vositalarini sotishda notarial escrow boshlangan sana" },
        { value: "2026-yil 9-dekabr", label: "Senat majburiy escrow nazarda tutilgan ulushli qurilish toʻgʻrisidagi qonunni bir ovozdan maʼqulladi; 2026-yil 17-dekabr holatiga u Prezident imzosini kutmoqda" },
        { value: "≥ 10%", label: "Yangi qonunga koʻra, OAV maʼlumotlariga qaraganda, qurilish kompaniyasi oʻz mablagʻlarining loyiha qiymatidagi ulushi; ulushdorlar pulini qurilishning kamida 30% bajarilgandan keyingina jalb qilish mumkin" },
        { value: "9 bank", label: "Notarial escrow komissiyasi cheklangan davlat ishtirokidagi banklar; xususiy banklar tariflarni oʻzlari belgilaydi" },
      ],
      points: [
        "2026-yil 1-apreldan koʻchmas mulk, M, N, O va G toifalaridagi 10 yildan eski boʻlmagan transport vositalari va maxsus texnikani sotish Prezidentning 2025-yil 10-dekabrdagi Farmoniga koʻra notarial escrow hisobvaragʻi orqali toʻlanadi.",
        "Xaridor narxni soʻmda xodimi notarius huzurida ishlaydigan bankdagi escrow hisobvaragʻiga kiritadi. Notarius bitimni tasdiqlagach, sotuvchi mablagʻlarni oladi.",
        "Ulushli qurilishda majburiy escrow kuchga kirmagan. Buni 2026-yil yanvarida Adliya vazirligi tasdiqlagan. Yangi qonunni Senat 2026-yil 9-dekabrda maʼqulladi va 2026-yil 17-dekabr holatiga u Prezident imzosini kutmoqda.",
        "OAV maʼlumotlariga koʻra, ulushli qurilish toʻgʻrisidagi qonun imzolanganidan uch oy oʻtib kuchga kiradi va faqat qurilish uchun ruxsatnomasi shu sanadan keyin olingan loyihalarga nisbatan qoʻllaniladi.",
      ],
    },
    content: [
      {
        type: "p" as const,
        text: "Oʻzbekistonda escrow ikki holatda qoʻllaniladi va ularning huquqiy maqomi turlicha. Koʻchmas mulk va ayrim transport vositalarini sotishda notarial escrow 2026-yil 1-apreldan amal qilmoqda. Ulushli qurilishda majburiy escrow 2025-yildayoq eʼlon qilingan, ammo hali kuchga kirmagan: 2026-yil 17-dekabr holatiga qonun Senat tomonidan maʼqullangan va Prezident imzosini kutmoqda.",
      },
      { type: "h2" as const, text: "Sabab: nima uchun escrow kerak?" },
      {
        type: "p" as const,
        text: "Ilgari qurilayotgan kvartiralar va boshqa koʻchmas mulk xaridorlari mablagʻlarni qurilish kompaniyalari va sotuvchilarga bevosita toʻlagan va bitim buzilsa, deyarli himoyasiz qolgan. Escrow pulni bitim yakunlanguncha bankda saqlaydi. Markaziy bank escrow hisobvaragʻini 2025-yil 12-noyabrdan bank hisobvaraqlari turlari roʻyxatiga kiritdi (3420-son Yoʻriqnoma, 3420-2-son tahririda).",
      },
      { type: "h2" as const, text: "1-qism: koʻchmas mulk va transport vositalari uchun notarial escrow (2026-yil 1-apreldan)" },
      {
        type: "p" as const,
        text: "2026-yil 1-apreldan koʻchmas mulk, M, N, O va G toifalaridagi 10 yildan eski boʻlmagan transport vositalari va maxsus texnika uchun toʻlov escrow hisobvaragʻi orqali amalga oshiriladi. Asos — Prezidentning 2025-yil 10-dekabrdagi Farmoni. Xaridor narxni soʻmda xodimi notarius huzurida ishlaydigan bankdagi escrow hisobvaragʻiga kiritadi. Notarius bitimni tasdiqlaydi, shundan soʻng sotuvchi mablagʻlarni oladi. Bitim bekor qilinsa, pul xaridorga qaytariladi. Toʻlovlar allaqachon kiritilgan avvalgi uy-joyga investitsiya shartnomalari boʻyicha escrow talab etilmaydi.",
      },
      { type: "h3" as const, text: "Komissiyalar" },
      {
        type: "p" as const,
        text: "Yagona qatʼiy escrow komissiyasi yoʻq. Davlat ishtirokidagi toʻqqizta bankda komissiya eng yuqori miqdor bilan cheklangan, xususiy banklar tariflarni oʻzlari belgilaydi. Amaldagi tarifni bitimdan oldin bankdan aniqlashtirish lozim.",
      },
      { type: "h2" as const, text: "2-qism: ulushli qurilishda escrow (Senat maʼqullagan, hali imzolanmagan)" },
      {
        type: "p" as const,
        text: "Prezidentning 2025-yil 27-yanvardagi PF-11-son Farmoni qurilish kompaniyalariga 2025-yil 1-iyuldan escrowdan ixtiyoriy foydalanishga ruxsat berdi va 2026-yil 1-yanvardan faqat escrow modeliga oʻtishni nazarda tutdi. Bu oʻtish amalga oshmadi. 2026-yil yanvarida Adliya vazirligi 1-yanvardan boshlanishi haqidagi xabarlar huquqiy asosga ega emasligini va avval qonunchilikka oʻzgartirish kiritish kerakligini maʼlum qildi.",
      },
      {
        type: "p" as const,
        text: "Ulushli qurilish toʻgʻrisidagi qonun 2026-yil 10-noyabrda Qonunchilik palatasi tomonidan qabul qilindi, Senat esa uni 2026-yil 9-dekabrda bir ovozdan maʼqulladi. 2026-yil 17-dekabr holatiga u Prezident imzosini kutmoqda. OAV maʼlumotlariga koʻra, qonun imzolanganidan uch oy oʻtib kuchga kiradi va faqat qurilish uchun ruxsatnomasi qonun kuchga kirganidan keyin olingan loyihalarga nisbatan qoʻllaniladi; avvalroq ruxsatnoma olingan loyihalarga u tatbiq etilmaydi.",
      },
      { type: "h3" as const, text: "Matbuot xabarlariga koʻra qonun nimani nazarda tutadi" },
      {
        type: "ul" as const,
        items: [
          "Ulushdor faqat vakolatli bankdagi escrow hisobvaragʻiga toʻlaydi. Qurilish kompaniyasi pulni faqat kvartirani dalolatnoma boʻyicha topshirgandan keyin oladi, undan avval bankning loyiha krediti soʻndiriladi",
          "Qurilish kompaniyasining oʻz mablagʻlari loyiha qiymatining kamida 10% boʻlishi kerak; ulushdorlar pulini qurilish hajmining kamida 30% bajarilgandan va kompaniya Yagona axborot tizimida roʻyxatdan oʻtgandan keyingina jalb qilish mumkin",
          "Escrow mablagʻlari qurilish kompaniyasining qarzlari uchun, shu jumladan uning bankrotligida ham, xatlanishi yoki hisobdan chiqarilishi mumkin emas",
          "Kvartira muddatida topshirilmasa, ulushdor shartnomadan sudsiz voz kechishi mumkin; bank bekor qilish tizimga kiritilgandan keyin uch ish kuni ichida pulni qaytaradi",
          "Ulushdorning kvartiraga boʻlgan huquqi shartnoma tuzilayotgandayoq roʻyxatdan oʻtkaziladi, shuning uchun topshirilgandan keyin kvartira toʻgʻridan-toʻgʻri ulushdor nomiga rasmiylashtiriladi",
          "Asosiy konstruksiyalar uchun eng kam kafolat muddati — 10 yil",
          "Qurilish uzrli sababsiz uch oydan ortiq toʻxtatilsa yoki topshirish kechiktirilsa yoxud qurilish kompaniyasi toʻlovga qodir emas deb topilsa, obyekt muammoli hisoblanadi",
        ],
      },
      {
        type: "p" as const,
        text: "Bu shartlar Senat maʼqullagan matn haqidagi OAV xabarlaridan (spot.uz, 2026-yil dekabr) maʼlum. Qonun matni hali eʼlon qilinmagan, shuning uchun ularga tayanishdan oldin imzolangan qonun matnini tekshirish kerak.",
      },
      { type: "h2" as const, text: "Muvofiqlik masalalari va asosiy xatarlar" },
      { type: "h3" as const, text: "Shartnoma narxini past koʻrsatish" },
      {
        type: "p" as const,
        text: "Escrow mablagʻlari belgilangan shartnoma narxiga mos kelishi va tartibga solinadigan bank orqali oʻtishi kerak, bu esa soliq organlari va moliyaviy razvedka boʻlinmalariga koʻrinadigan hujjatli iz yaratadi. Past narx koʻrsatishga rozi boʻlgan xaridorlar soliq va pul yuvishga qarshi qonunchilik boʻyicha javobgarlik xavfiga duchor boʻladilar.",
      },
      { type: "h3" as const, text: "Xorijiy valyutadagi bitimlar" },
      {
        type: "p" as const,
        text: "Oʻzbekistonda koʻchmas mulk bilan bitimlar oʻzbek soʻmida ifodalanadi. AQSh dollarida muzokaralar olib borayotgan tomonlar shartnoma imzolash va roʻyxatga olishni yakunlash oʻrtasidagi valyuta kursining oʻzgarishini hisobga olishlari kerak, chunki escrow summasi depozit paytida soʻmda qatʼiylashtiriladi.",
      },
      { type: "divider" as const },
      { type: "h2" as const, text: "Asosiy sanalar va qoidalar xulosasi" },
      {
        type: "ul" as const,
        items: [
          "2025-yil 12-noyabr: escrow hisobvaragʻi bank hisobvaragʻi turiga aylandi (3420-2-son Yoʻriqnoma)",
          "2026-yil 1-aprel: koʻchmas mulk va ayrim transport vositalarini sotishda notarial escrow",
          "Escrow komissiyasi: davlat ishtirokidagi toʻqqizta bankda cheklangan, xususiy banklar tariflarni oʻzlari belgilaydi",
          "2026-yil 10-noyabr: Qonunchilik palatasi ulushli qurilish toʻgʻrisidagi qonunni qabul qildi",
          "2026-yil 9-dekabr: Senat qonunni bir ovozdan maʼqulladi; 2026-yil 17-dekabr holatiga u Prezident imzosini kutmoqda",
          "Yangi qonunga koʻra, OAV maʼlumotlariga qaraganda: qurilish kompaniyasining oʻz mablagʻlari loyiha qiymatining kamida 10%; ulushdorlar puli — faqat qurilishning kamida 30% bajarilgandan keyin",
          "OAV maʼlumotlariga koʻra, yangi qonun imzolanganidan uch oy oʻtib kuchga kiradi va faqat shundan keyin berilgan qurilish ruxsatnomalariga nisbatan qoʻllaniladi",
        ],
      },
      {
        type: "sources",
        items: [
          { title: "Markaziy bankning bank hisobvaraqlarini ochish tartibi toʻgʻrisidagi yoʻriqnomasi, 3420-son", meta: "3420-2-son tahririda, 12.11.2025 dan kuchda", href: "https://lex.uz/docs/6379336" },
          { title: "Prezidentning 2025-yil 10-dekabrdagi Farmoni", meta: "01.04.2026 dan notarial escrow" },
          { title: "Prezidentning PF-11-son Farmoni", meta: "27.01.2025" },
          {
            title: "Adliya vazirligi: ulushli qurilishda majburiy escrow kuchga kirmagan",
            meta: "spot.uz, 05.01.2026, rus tilida",
            href: "https://www.spot.uz/ru/2026/01/05/escrow-delay/",
          },
          {
            title: "Qonunchilik palatasi ulushli qurilish toʻgʻrisidagi qonunni qabul qildi",
            meta: "gazeta.uz, 10.11.2026, rus tilida",
            href: "https://www.gazeta.uz/ru/2026/11/10/shared-equity-construction/",
          },
          {
            title: "Senat ulushli qurilishda escrow hisobvaraqlari toʻgʻrisidagi qonunni maʼqulladi",
            meta: "spot.uz, 09.12.2026, rus tilida",
            href: "https://www.spot.uz/ru/2026/12/09/shared-construction-senate/",
          },
          {
            title: "Ulushli qurilishda escrow qanday ishlaydi: moliyalashtirish, qaytarish, kafolat",
            meta: "spot.uz, 11.12.2026, rus tilida",
            href: "https://www.spot.uz/ru/2026/12/11/escrow/",
          },
          {
            title: "Shartnoma bekor qilingach, ulushdorlarga pul escrow hisobvaragʻidan 3 ish kunida qaytariladi",
            meta: "spot.uz, 09.12.2026, rus tilida",
            href: "https://www.spot.uz/ru/2026/12/09/escrow-refund/",
          },
          {
            title: "Notarial escrow qanday ishlaydi va banklar qancha oladi",
            meta: "gazeta.uz, 28.03.2026, rus tilida",
            href: "https://www.gazeta.uz/ru/2026/03/28/escrow/",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Oʻzbekistonda koʻchmas mulk bilan bogʻliq bitimlarda escrow hisobvaraqlari qachondan majburiy boʻldi?",
        answer: "2026-yil 1-apreldan — koʻchmas mulk, M, N, O va G toifalaridagi 10 yildan eski boʻlmagan transport vositalari va maxsus texnikani sotishda, Prezidentning 2025-yil 10-dekabrdagi Farmoniga koʻra. Narx escrow hisobvaragʻiga kiritiladi va notarius bitimni tasdiqlagach, sotuvchiga oʻtkaziladi. Ulushli qurilishda majburiy escrow hali kuchga kirmagan.",
      },
      {
        question: "Oʻzbekistonda koʻchmas mulk bitimi uchun escrow hisobvaragʻi qancha turadi?",
        answer: "Yagona qatʼiy komissiya yoʻq. Davlat ishtirokidagi toʻqqizta bankda komissiya eng yuqori miqdor bilan cheklangan, xususiy banklar tariflarni oʻzlari belgilaydi. Amaldagi tarifni bitimdan oldin bankdan aniqlashtirish lozim.",
      },
      {
        question: "Oʻzbekistonda qurilayotgan uy-joyni (ulushli qurilish) sotib olishda escrow majburiymi?",
        answer: "Hozircha yoʻq. 2025-yil 27-yanvardagi PF-11-son Farmon 2026-yil 1-yanvardan faqat escrow modeliga oʻtishni nazarda tutgan, ammo 2026-yil yanvarida Adliya vazirligi bu talab kuchga kirmaganini maʼlum qildi. Ulushli qurilish toʻgʻrisidagi qonun 2026-yil 10-noyabrda Qonunchilik palatasi tomonidan qabul qilindi, Senat uni 2026-yil 9-dekabrda maʼqulladi; 2026-yil 17-dekabr holatiga u Prezident imzosini kutmoqda. OAV maʼlumotlariga koʻra, qonun imzolanganidan uch oy oʻtib kuchga kiradi va faqat qurilish uchun ruxsatnomasi shundan keyin olingan loyihalarga nisbatan qoʻllaniladi.",
      },
      {
        question: "Oʻzbekistonda qurilish kompaniyasi toʻlovga qodir boʻlmay qolsa escrow mablagʻlari himoyalanadimi?",
        answer: "Senat maʼqullagan ulushli qurilish toʻgʻrisidagi qonunga koʻra, spot.uz maʼlumotlariga qaraganda, escrow mablagʻlari qurilish kompaniyasining qarzlari uchun, shu jumladan bankrotlikda ham, xatlanishi yoki hisobdan chiqarilishi mumkin emas, qurilish kompaniyasi esa ulushdorlar pulini faqat kvartirani dalolatnoma boʻyicha topshirib, bankning loyiha krediti soʻndirilgandan keyin oladi. Bu normalar hali amal qilmaydi: 2026-yil 17-dekabr holatiga qonun Prezident imzosini kutmoqda va u faqat qurilish ruxsatnomasi qonun kuchga kirganidan keyin olingan loyihalarni qamrab oladi.",
      },
    ],
  },
};

export default article;
