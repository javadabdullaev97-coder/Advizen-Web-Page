import type { LocalizedArticle } from "../publications";

/* Written from the text of Law No. ZRU-1137 of 21.04.2026 "On Limited Liability Companies" (lex.uz, document 8152146),
   in force since 22.07.2026. Article numbers refer to that law unless stated otherwise. */

const en: LocalizedArticle = {
  subtitle:
    "Since 22 July 2026 Uzbek LLCs work under a new law. What changed for owners and directors: capital, share sales, exit, profit, governance and the deals that need approval.",
  author: "Advizen Legal Practice",
  inShort: {
    figures: [
      { value: "No minimum", label: "General minimum charter capital. A minimum applies only where licensing rules set one" },
      { value: "1 year", label: "To pay contributions in full after registration" },
      { value: "1–50", label: "Participants, companies or individuals of any nationality" },
      { value: "7 days", label: "For other participants to answer when a share is offered for sale" },
    ],
    points: [
      "Law No. ZRU-1137 replaced the 2001 LLC law on 22 July 2026. There is no transition period.",
      "A share sale needs a simple written contract. A notary is needed only if the charter requires one.",
      "The buyer owns the share from the entry in the state register, not from signing.",
      "Old charters stay valid, but clauses that contradict the new law no longer work. Check them now.",
    ],
  },
  content: [
    {
      type: "p",
      text: "Almost every foreign-owned business in Uzbekistan operates as a limited liability company: an MChJ in Uzbek, an OOO in Russian.",
    },
    {
      type: "p",
      text: "On 22 July 2026 Law No. ZRU-1137 \"On Limited Liability Companies\" came into force. It replaced the law of 2001, which had governed LLCs for 25 years.",
    },
    {
      type: "p",
      text: "This article covers what changed for owners and directors, and what to check in a charter written under the old law.",
    },

    { type: "h2", text: "What changed" },
    {
      type: "checks",
      items: [
        "No general minimum charter capital",
        "Fiduciary duties of directors and board members written into the law",
        "A separate approval procedure for related-party deals",
        "A buyout offer to minority participants when someone reaches 50%",
        "Rules on pledging a share and on voting by absentee ballot",
        "Retained earnings can fund a capital increase",
      ],
    },
    {
      type: "p",
      text: "The old law was repealed outright (Art. 68). Procedures started before 22 July 2026 are completed under the new rules.",
    },

    { type: "h2", text: "Who can own an LLC" },
    {
      type: "p",
      text: "An LLC can have from one to 50 participants: companies or individuals, Uzbek or foreign (Art. 8). The law sets no nationality limits, so 100% foreign ownership is allowed.",
    },
    {
      type: "p",
      text: "If participants exceed 50, the company has one year to convert into a joint-stock company or a production cooperative. Otherwise the registering authority can apply to court for its liquidation (Art. 8).",
    },
    { type: "h3", text: "The single-member chain" },
    {
      type: "p",
      text: "An LLC cannot have as its only participant another company that itself has a single member. The one exception is a joint-stock company with one shareholder (Art. 8).",
    },
    {
      type: "p",
      text: "For international groups this matters at the planning stage. A chain of wholly owned subsidiaries that ends in a single-member holding company can break the rule. Check the structure before filing.",
    },

    { type: "h2", text: "Charter capital" },
    {
      type: "figures",
      items: [
        { value: "0", unit: "UZS", label: "General minimum. A minimum applies only under licensing rules" },
        { value: "1", unit: "year", label: "Longest term to pay contributions after registration" },
        { value: "10,000", unit: "BCV", label: "Above this, an in-kind contribution needs an appraiser" },
      ],
    },
    {
      type: "p",
      text: "The founders choose the amount. The capital is stated in soums and can be paid in money, including foreign currency, or in kind (Art. 15).",
    },
    {
      type: "p",
      text: "Licensing rules can still set a minimum. Banks are the clearest case: each founder must also pay at least 30% of its contribution before registration (Art. 15).",
    },
    {
      type: "p",
      text: "The money value of in-kind contributions is approved by all participants unanimously (Art. 16). The capital can be increased only after it is fully paid, by two thirds of the votes, and now also out of retained earnings (Art. 17).",
    },
    {
      type: "risks",
      title: "If contributions are not paid",
      items: [
        "Exclusion. A participant whose non-payment obstructs the company can be excluded through court, unless the charter says otherwise (Art. 15).",
        "Loss of the share. The share passes to the company, which pays only for the part that was paid (Art. 23).",
        "Reduce or liquidate. If the capital is still unpaid a year after registration, the company must reduce it to the paid amount or liquidate (Art. 20).",
      ],
    },

    { type: "h2", text: "Selling a share" },
    {
      type: "p",
      text: "A participant can sell its share to another participant without anyone's consent. A sale to an outsider is allowed unless the charter forbids it. Until a share is fully paid, only the paid part can be sold (Art. 21).",
    },
    {
      type: "steps",
      items: [
        {
          title: "Notice to the other participants",
          text: ["The seller tells the other participants in writing the price and the terms of the sale."],
        },
        {
          title: "Pre-emption",
          due: "7 days",
          text: [
            "The other participants can buy pro rata to their shares. Each has seven days from the notice to answer.",
            "If none of them buys, the company itself gets the right to buy.",
          ],
        },
        {
          title: "Sale to the outsider",
          due: "1 month",
          text: ["If the right is not used within a month, the share can go to the outsider on the terms in the notice. The charter can set a different period."],
        },
        {
          title: "Entry in the state register",
          key: true,
          text: ["The buyer owns the share only from the entry in the Unified State Register of Business Entities. Signing the contract is not enough."],
        },
      ],
    },
    {
      type: "p",
      text: "The contract needs a simple written form. A notary is required only if the charter demands it. A deal that ignores the form or the registration is invalid (Art. 21).",
    },
    {
      type: "deadlines",
      items: [
        { when: "7 days", what: "For a participant to answer the sale notice" },
        { when: "3 months", what: "To sue if a share was sold in breach of pre-emption" },
        { when: "15 days", what: "To offer minority participants a buyout after reaching 50%" },
      ],
    },
    { type: "h3", text: "Pledge and change of control" },
    {
      type: "p",
      text: "A share can be pledged to another participant freely. A pledge to an outsider needs the company's consent, given by a majority of all participants without the pledgor's votes, unless the charter forbids it (Art. 22).",
    },
    {
      type: "p",
      text: "A person other than the state who comes to hold 50% or more must offer the other participants to buy their shares at market value within 15 days (Art. 21). Buyers of a control stake should price this in.",
    },

    { type: "h2", text: "Leaving the company" },
    {
      type: "p",
      text: "A participant can leave voluntarily or be excluded through court. In both cases the share passes to the company, which pays its actual value (Art. 9, 23).",
    },
    {
      type: "table",
      head: ["", "Exit", "Exclusion"],
      rows: [
        { cells: ["Who decides", "The participant", "A court, on a claim by participants holding 10% of the charter capital or more"] },
        { cells: ["Consent of others", "Not needed", "Not needed"] },
        { cells: ["Grounds", "None required", "The participant does not perform its duties under the charter, or obstructs or seriously hampers the company"] },
        { cells: ["Payout", "Actual value of the share", "Actual value of the share"] },
        { cells: ["Payout term", "Within one year, or less under the charter", "Within one year, or less under the charter"] },
      ],
      caption: "Arts. 9 and 23 of Law No. ZRU-1137.",
    },
    {
      type: "p",
      text: "Actual value is taken from the accounts for the last reporting period before the exit. With the participant's consent it can be paid in kind. The money comes from net assets above the charter capital, and if they are not enough, the capital is reduced (Art. 23).",
    },
    {
      type: "takeaway",
      title: "What this means for you",
      items: [
        "Book value of a share is rarely its market value.",
        "Set the valuation method and payment schedule in the charter or a corporate agreement before anyone wants to leave.",
      ],
    },

    { type: "h2", text: "Paying out profit" },
    {
      type: "p",
      text: "The general meeting can distribute net profit quarterly, half-yearly or once a year. Profit is shared pro rata to the shares. A declared dividend must be paid within the term set by the charter or the decision, and no later than 60 days (Art. 26).",
    },
    {
      type: "risks",
      title: "Profit cannot be distributed",
      items: [
        "Before the charter capital is fully paid.",
        "Before the company has paid for shares it must buy back under the law.",
        "If the company shows signs of insolvency, or would after the payout.",
        "If net assets are below the charter capital and the reserve fund combined.",
      ],
    },
    {
      type: "p",
      text: "The same tests apply again on the day of payment. Once the obstacle is gone, the declared dividend must be paid (Art. 27). If the charter provides for a reserve fund, at least 5% of net profit goes into it each year until it reaches its target size (Art. 28).",
    },

    { type: "h2", text: "The general meeting" },
    {
      type: "p",
      text: "The general meeting of participants is the supreme body. Its exclusive powers include changing the capital and the charter, appointing the director, approving the annual report, distributing profit, opening branches, and reorganising or liquidating the company. These powers cannot be passed to the board or the director (Art. 31).",
    },
    {
      type: "table",
      head: ["Decision", "Votes needed"],
      rows: [
        { cells: ["Most decisions, including charter amendments, reorganisation and liquidation", "Majority of all participants' votes"] },
        { cells: ["Main lines of business, joining associations", "Two thirds of all votes"] },
        { cells: ["Increasing the charter capital", "Two thirds of all votes"] },
        { cells: ["Setting up subsidiaries, branches and representative offices", "Unanimous"], highlight: true },
        { cells: ["Vote weighting different from the shares", "Unanimous"] },
      ],
      caption:
        "Arts. 6, 17, 35. The charter can raise thresholds and add questions to the two-thirds list. For branches and representative offices Art. 6 sets two thirds while Art. 35 requires unanimity. Until practice settles this, plan for unanimity.",
    },
    {
      type: "deadlines",
      items: [
        { when: "30 days", what: "Notice of a meeting, with the materials" },
        { when: "45 days", what: "To hold an extraordinary meeting after it was demanded" },
        { when: "6 months", what: "After the financial year, to approve the annual results" },
      ],
    },
    {
      type: "p",
      text: "A decision of a company body can be challenged in court within two months (Art. 45).",
    },
    { type: "h3", text: "Absentee voting" },
    {
      type: "p",
      text: "The meeting can vote by absentee ballot, including by electronic exchange of documents (Art. 37). By default, the exclusive powers above cannot be decided this way. If you want to approve such questions remotely, the charter has to allow it.",
    },
    { type: "h3", text: "Supervisory board" },
    {
      type: "p",
      text: "A board exists only if the charter provides for one (Art. 30). Members are elected for three years by default. The quorum is 75% of the elected members. Absentee board decisions need two thirds of the votes (Art. 39, 40).",
    },

    { type: "h2", text: "The director's duties" },
    {
      type: "p",
      text: "The director can be any adult with full legal capacity. The law sets no citizenship or residence requirement, and the director does not have to be a participant (Art. 42). Management can also be handed to a managing company under a contract.",
    },
    {
      type: "p",
      text: "For the first time, the law lists the duties of directors and board members (Art. 44):",
    },
    {
      type: "checks",
      items: [
        "Act in good faith in the company's interests",
        "Do not use company property for personal purposes",
        "Do not take the company's business opportunities",
        "Do not compete with the company without consent",
        "Keep company information confidential",
      ],
    },
    {
      type: "p",
      text: "A director who causes losses through fault pays for them. Members who voted against or did not vote are not liable. Several culpable officers are liable jointly. The company or any participant can sue (Art. 46).",
    },

    { type: "h2", text: "Deals that need approval" },
    {
      type: "table",
      head: ["Deal", "When it applies", "Who approves"],
      rows: [
        {
          cells: ["Major deal", "Property worth more than 25% of net assets. The charter can set a higher threshold", "General meeting. The charter can pass deals of 25–50% to the board"],
        },
        {
          cells: ["Related-party deal", "With a participant holding 20% or more, a board member or the director", "Majority of the participants who have no interest in the deal"],
        },
        {
          cells: ["Related-party deal of 10% of net assets or more", "As above", "Also needs an appraiser's valuation and a review by an independent auditor"],
          highlight: true,
        },
      ],
      caption: "Arts. 49, 50, 55–59. Ordinary business deals do not need approval.",
    },
    {
      type: "p",
      text: "The law lists 12 categories of affiliated persons (Art. 55). Before approval, the director and the internal audit service review the deal within three working days, and the board decides within 15 days (Art. 57, 58).",
    },
    {
      type: "p",
      text: "A deal made without the required approval can be invalidated on a claim by the company or a participant. Officers who broke the procedure can be held liable (Art. 46, 49, 50).",
    },

    { type: "h2", text: "Companies registered before 22 July 2026" },
    {
      type: "p",
      text: "There is no re-registration deadline and no grace period. An old charter remains a valid document. Clauses that contradict the new law no longer work, and the new default rules fill the gaps.",
    },
    {
      type: "checklist",
      title: "What to check in your charter",
      meta: "Charters adopted before 22.07.2026",
      items: [
        { text: "Pre-emption: periods and procedure for selling a share" },
        { text: "Whether the charter requires a notary for share deals", note: "If it does, the requirement still applies" },
        { text: "Exit: how the share is valued and when it is paid" },
        { text: "Voting thresholds the charter sets for specific decisions" },
        { text: "Whether absentee voting is allowed for exclusive powers" },
        { text: "The powers of the supervisory board, if there is one" },
        { text: "Thresholds and procedure for major and related-party deals" },
      ],
    },

    {
      type: "offer",
      title: "We will bring your charter in line with the new law",
      text: "We work with foreign-owned LLCs from incorporation to exit.",
      items: [
        "Audit your charter against Law No. ZRU-1137",
        "Draft a new charter or amendments",
        "Prepare a corporate agreement between participants",
        "Support share sales and pre-emption",
        "Set up approval of major and related-party deals",
      ],
      button: { label: "Discuss your company", href: "/contact" },
      secondary: { label: "Message us on Telegram", href: "https://t.me/advizen" },
    },

    { type: "h2", text: "Sources" },
    {
      type: "sources",
      items: [
        {
          title: "Law No. ZRU-1137 \"On Limited Liability Companies\"",
          meta: "21.04.2026, in force since 22.07.2026",
          href: "https://lex.uz/ru/docs/8152146",
        },
      ],
    },
  ],
  faq: [
    {
      question: "What is the minimum charter capital of an LLC in Uzbekistan?",
      answer:
        "Under Law No. ZRU-1137 there is no general minimum. A minimum applies only where licensing rules for a regulated activity set one, as for banks (Art. 15). Contributions must be paid in full within the term in the charter and no later than one year after registration.",
    },
    {
      question: "Can a foreign company own 100% of an Uzbek LLC?",
      answer:
        "Yes. The law sets no nationality limits for participants, and the director can also be a foreign national (Art. 8, 42). One rule to check: an LLC cannot have as its only participant another company with a single member, unless that participant is a joint-stock company with one shareholder.",
    },
    {
      question: "Is a notary needed to sell a share in an Uzbek LLC?",
      answer:
        "Not by default. A simple written contract is enough unless the charter requires a notary. The buyer owns the share from the entry in the state register (Art. 21). Other participants have a pre-emptive right with seven days to answer.",
    },
    {
      question: "Can a participant leave an LLC without the others' consent?",
      answer:
        "Yes (Art. 9). The share passes to the company, which pays its actual value based on the last accounts within one year, unless the charter sets a shorter term (Art. 23).",
    },
    {
      question: "Do existing LLCs have to re-register under the new law?",
      answer:
        "No. The law sets no re-registration deadline. Old charters stay valid, but clauses that contradict Law No. ZRU-1137 no longer work. A charter review is advisable.",
    },
  ],
};

const ru: LocalizedArticle = {
  subtitle:
    "С 22 июля 2026 года ООО в Узбекистане работают по новому закону. Что изменилось для владельцев и директоров: уставный фонд, продажа доли, выход, прибыль, управление и сделки, которым нужно одобрение.",
  author: "Юридическая практика Advizen",
  inShort: {
    figures: [
      { value: "Нет минимума", label: "Общего минимального уставного фонда. Минимум есть только там, где его требуют лицензионные правила" },
      { value: "1 год", label: "На полную оплату вкладов после регистрации" },
      { value: "1–50", label: "Участников: компании или физлица любого гражданства" },
      { value: "7 дней", label: "У других участников на ответ, когда долю предлагают к продаже" },
    ],
    points: [
      "Закон № ЗРУ-1137 заменил закон об ООО 2001 года с 22 июля 2026 года. Переходного периода нет.",
      "Для продажи доли достаточно простого письменного договора. Нотариус нужен, только если этого требует устав.",
      "Покупатель становится владельцем доли с записи в госреестре, а не с подписания договора.",
      "Старые уставы действуют, но пункты, которые противоречат новому закону, больше не работают. Их стоит проверить.",
    ],
  },
  content: [
    {
      type: "p",
      text: "Почти каждый бизнес с иностранным участием в Узбекистане работает в форме общества с ограниченной ответственностью: MChJ по-узбекски, ООО по-русски.",
    },
    {
      type: "p",
      text: "22 июля 2026 года вступил в силу Закон № ЗРУ-1137 «Об обществах с ограниченной ответственностью». Он заменил закон 2001 года, по которому ООО работали 25 лет.",
    },
    {
      type: "p",
      text: "В статье — что изменилось для владельцев и директоров и что проверить в уставе, написанном по старому закону.",
    },

    { type: "h2", text: "Что изменилось" },
    {
      type: "checks",
      items: [
        "Нет общего минимального уставного фонда",
        "Фидуциарные обязанности директора и членов совета прописаны в законе",
        "Отдельный порядок одобрения сделок со связанными сторонами",
        "Оферта миноритариям, когда кто-то получает 50% долей",
        "Правила о залоге доли и о заочном голосовании",
        "Уставный фонд можно увеличить за счёт нераспределённой прибыли",
      ],
    },
    {
      type: "p",
      text: "Старый закон отменён полностью (ст. 68). Процедуры, начатые до 22 июля 2026 года, завершаются по новым правилам.",
    },

    { type: "h2", text: "Кто может владеть ООО" },
    {
      type: "p",
      text: "У ООО может быть от одного до 50 участников: компании или физлица, узбекские или иностранные (ст. 8). Ограничений по гражданству закон не ставит, поэтому 100% иностранное владение допускается.",
    },
    {
      type: "p",
      text: "Если участников стало больше 50, у общества есть год, чтобы преобразоваться в акционерное общество или производственный кооператив. Иначе регистрирующий орган может потребовать в суде его ликвидации (ст. 8).",
    },
    { type: "h3", text: "Цепочка из компаний с одним участником" },
    {
      type: "p",
      text: "Единственным участником ООО не может быть другая компания, у которой тоже один участник. Исключение одно: акционерное общество с одним акционером (ст. 8).",
    },
    {
      type: "p",
      text: "Для международных групп это важно на этапе планирования. Цепочка стопроцентных «дочек», которая заканчивается холдингом с одним участником, может нарушить правило. Структуру стоит проверить до подачи документов.",
    },

    { type: "h2", text: "Уставный фонд" },
    {
      type: "figures",
      items: [
        { value: "0", unit: "сум", label: "Общий минимум. Минимум бывает только по лицензионным правилам" },
        { value: "1", unit: "год", label: "Максимальный срок оплаты вкладов после регистрации" },
        { value: "10 000", unit: "БРВ", label: "Свыше этой суммы неденежный вклад оценивает оценщик" },
      ],
    },
    {
      type: "p",
      text: "Размер фонда выбирают учредители. Он выражается в сумах и вносится деньгами, в том числе иностранной валютой, или имуществом (ст. 15).",
    },
    {
      type: "p",
      text: "Лицензионные правила по-прежнему могут установить минимум. Самый очевидный пример — банки: там каждый учредитель к тому же вносит не менее 30% своего вклада до регистрации (ст. 15).",
    },
    {
      type: "p",
      text: "Денежную оценку неденежных вкладов все участники утверждают единогласно (ст. 16). Увеличить фонд можно только после его полной оплаты, двумя третями голосов, и теперь в том числе за счёт нераспределённой прибыли (ст. 17).",
    },
    {
      type: "risks",
      title: "Если вклады не внесены",
      items: [
        "Исключение. Участника, чья неоплата мешает работе общества, можно исключить через суд, если устав не предусматривает иное (ст. 15).",
        "Потеря доли. Доля переходит к обществу, а оно платит только за оплаченную часть (ст. 23).",
        "Уменьшение или ликвидация. Если через год после регистрации фонд не оплачен, общество обязано уменьшить его до оплаченной суммы или ликвидироваться (ст. 20).",
      ],
    },

    { type: "h2", text: "Продажа доли" },
    {
      type: "p",
      text: "Участник может продать долю другому участнику без чьего-либо согласия. Продажа постороннему лицу допускается, если устав её не запрещает. Пока доля не оплачена полностью, продать можно только оплаченную часть (ст. 21).",
    },
    {
      type: "steps",
      items: [
        {
          title: "Уведомление участников",
          text: ["Продавец письменно сообщает остальным участникам цену и условия продажи."],
        },
        {
          title: "Преимущественное право",
          due: "7 дней",
          text: [
            "Остальные участники могут купить долю пропорционально своим долям. На ответ у каждого семь дней с уведомления.",
            "Если никто из них не купил, право покупки получает само общество.",
          ],
        },
        {
          title: "Продажа постороннему",
          due: "1 месяц",
          text: ["Если за месяц правом никто не воспользовался, долю можно продать постороннему на условиях из уведомления. Устав может установить другой срок."],
        },
        {
          title: "Запись в госреестре",
          key: true,
          text: ["Покупатель становится владельцем доли только с записи в Едином государственном реестре субъектов предпринимательства. Подписать договор недостаточно."],
        },
      ],
    },
    {
      type: "p",
      text: "Договору достаточно простой письменной формы. Нотариус нужен, только если этого требует устав. Сделка без соблюдения формы или без регистрации недействительна (ст. 21).",
    },
    {
      type: "deadlines",
      items: [
        { when: "7 дней", what: "На ответ участника на уведомление о продаже" },
        { when: "3 месяца", what: "На иск, если долю продали в обход преимущественного права" },
        { when: "15 дней", what: "На оферту миноритариям после покупки 50%" },
      ],
    },
    { type: "h3", text: "Залог доли и смена контроля" },
    {
      type: "p",
      text: "Долю можно свободно заложить другому участнику. Для залога постороннему нужно согласие общества: большинство голосов всех участников без учёта голосов залогодателя, если устав такой залог не запрещает (ст. 22).",
    },
    {
      type: "p",
      text: "Лицо, кроме государства, которое стало владельцем 50% и более, обязано в течение 15 дней предложить остальным участникам выкупить их доли по рыночной стоимости (ст. 21). Покупателю контрольного пакета это стоит заложить в цену.",
    },

    { type: "h2", text: "Выход из общества" },
    {
      type: "p",
      text: "Участник может выйти добровольно или быть исключён через суд. В обоих случаях доля переходит к обществу, а оно выплачивает её действительную стоимость (ст. 9, 23).",
    },
    {
      type: "table",
      head: ["", "Выход", "Исключение"],
      rows: [
        { cells: ["Кто решает", "Сам участник", "Суд, по иску участников с долей 10% уставного фонда и более"] },
        { cells: ["Согласие других", "Не нужно", "Не нужно"] },
        { cells: ["Основания", "Не нужны", "Участник не исполняет обязанности по уставу либо мешает работе общества или существенно её затрудняет"] },
        { cells: ["Выплата", "Действительная стоимость доли", "Действительная стоимость доли"] },
        { cells: ["Срок выплаты", "До года, или меньше по уставу", "До года, или меньше по уставу"] },
      ],
      caption: "Ст. 9 и 23 Закона № ЗРУ-1137.",
    },
    {
      type: "p",
      text: "Действительную стоимость считают по отчётности за последний отчётный период перед выходом. С согласия участника её можно выплатить имуществом. Деньги берут из превышения чистых активов над уставным фондом, а если его не хватает, фонд уменьшают (ст. 23).",
    },
    {
      type: "takeaway",
      title: "Что это значит для вас",
      items: [
        "Балансовая стоимость доли редко совпадает с рыночной.",
        "Пропишите способ оценки и график выплаты в уставе или корпоративном договоре до того, как кто-то захочет выйти.",
      ],
    },

    { type: "h2", text: "Выплата прибыли" },
    {
      type: "p",
      text: "Общее собрание может распределять чистую прибыль раз в квартал, раз в полгода или раз в год. Прибыль делят пропорционально долям. Объявленные дивиденды выплачивают в срок по уставу или решению, но не позже 60 дней (ст. 26).",
    },
    {
      type: "risks",
      title: "Распределять прибыль нельзя",
      items: [
        "До полной оплаты уставного фонда.",
        "Пока общество не выплатило стоимость долей, которые обязано выкупить по закону.",
        "При признаках неплатёжеспособности, в том числе если они появятся после выплаты.",
        "Если чистые активы меньше уставного и резервного фондов вместе.",
      ],
    },
    {
      type: "p",
      text: "Те же условия проверяют ещё раз в день выплаты. Когда препятствие исчезло, объявленный дивиденд нужно выплатить (ст. 27). Если устав предусматривает резервный фонд, в него ежегодно отчисляют не меньше 5% чистой прибыли, пока он не достигнет нужного размера (ст. 28).",
    },

    { type: "h2", text: "Общее собрание" },
    {
      type: "p",
      text: "Общее собрание участников — высший орган общества. Только оно меняет уставный фонд и устав, назначает директора, утверждает годовой отчёт, распределяет прибыль, открывает филиалы, реорганизует и ликвидирует общество. Передать эти вопросы совету или директору нельзя (ст. 31).",
    },
    {
      type: "table",
      head: ["Решение", "Сколько голосов"],
      rows: [
        { cells: ["Большинство решений, в том числе изменение устава, реорганизация и ликвидация", "Большинство голосов всех участников"] },
        { cells: ["Основные направления деятельности, участие в объединениях", "Две трети всех голосов"] },
        { cells: ["Увеличение уставного фонда", "Две трети всех голосов"] },
        { cells: ["Создание дочерних компаний, филиалов и представительств", "Единогласно"], highlight: true },
        { cells: ["Распределение голосов не по долям", "Единогласно"] },
      ],
      caption:
        "Ст. 6, 17, 35. Устав может повысить пороги и добавить вопросы, требующие двух третей. Для филиалов и представительств ст. 6 называет две трети, а ст. 35 — единогласие. Пока практика не разрешила это противоречие, лучше исходить из единогласия.",
    },
    {
      type: "deadlines",
      items: [
        { when: "30 дней", what: "Уведомление о собрании вместе с материалами" },
        { when: "45 дней", what: "На проведение внеочередного собрания после требования" },
        { when: "6 месяцев", what: "После окончания года — на утверждение годовых итогов" },
      ],
    },
    {
      type: "p",
      text: "Решение органа общества можно оспорить в суде в течение двух месяцев (ст. 45).",
    },
    { type: "h3", text: "Заочное голосование" },
    {
      type: "p",
      text: "Собрание может голосовать заочно, в том числе обменом электронными документами (ст. 37). По умолчанию вопросы исключительной компетенции так решать нельзя. Если вы хотите одобрять их дистанционно, это должен разрешить устав.",
    },
    { type: "h3", text: "Наблюдательный совет" },
    {
      type: "p",
      text: "Совет есть, только если он предусмотрен уставом (ст. 30). По умолчанию членов избирают на три года. Кворум — 75% избранных членов. Заочные решения совета принимают двумя третями голосов (ст. 39, 40).",
    },

    { type: "h2", text: "Обязанности директора" },
    {
      type: "p",
      text: "Директором может быть любой дееспособный человек. Требований к гражданству и резидентству закон не ставит, и директор не обязан быть участником (ст. 42). Управление можно также передать управляющей компании по договору.",
    },
    {
      type: "p",
      text: "Впервые закон перечисляет обязанности директора и членов совета (ст. 44):",
    },
    {
      type: "checks",
      items: [
        "Действовать добросовестно в интересах общества",
        "Не использовать имущество общества в личных целях",
        "Не забирать себе деловые возможности общества",
        "Не конкурировать с обществом без согласия",
        "Сохранять конфиденциальность информации общества",
      ],
    },
    {
      type: "p",
      text: "Директор, по вине которого общество понесло убытки, их возмещает. Члены органа, голосовавшие против или не голосовавшие, не отвечают. Несколько виновных отвечают солидарно. Иск может подать общество или любой участник (ст. 46).",
    },

    { type: "h2", text: "Сделки, которым нужно одобрение" },
    {
      type: "table",
      head: ["Сделка", "Когда применяется", "Кто одобряет"],
      rows: [
        {
          cells: ["Крупная сделка", "Имущество дороже 25% чистых активов. Устав может установить порог выше", "Общее собрание. Устав может передать сделки от 25 до 50% совету"],
        },
        {
          cells: ["Сделка со связанной стороной", "С участником с долей 20% и более, членом совета или директором", "Большинство участников, не заинтересованных в сделке"],
        },
        {
          cells: ["Сделка со связанной стороной от 10% чистых активов", "Как выше", "Дополнительно нужны оценка оценщиком и заключение независимого аудитора"],
          highlight: true,
        },
      ],
      caption: "Ст. 49, 50, 55–59. Сделки в рамках обычной деятельности одобрения не требуют.",
    },
    {
      type: "p",
      text: "Закон выделяет 12 категорий аффилированных лиц (ст. 55). Перед одобрением директор и служба внутреннего аудита изучают сделку в течение трёх рабочих дней, а совет принимает решение в течение 15 дней (ст. 57, 58).",
    },
    {
      type: "p",
      text: "Сделку без нужного одобрения можно признать недействительной по иску общества или участника. Руководители, нарушившие порядок, могут нести ответственность (ст. 46, 49, 50).",
    },

    { type: "h2", text: "Компании, созданные до 22 июля 2026 года" },
    {
      type: "p",
      text: "Срока перерегистрации и переходного периода нет. Старый устав остаётся действующим документом. Пункты, которые противоречат новому закону, больше не работают, а пробелы заполняют новые нормы по умолчанию.",
    },
    {
      type: "checklist",
      title: "Что проверить в уставе",
      meta: "Уставы, принятые до 22.07.2026",
      items: [
        { text: "Преимущественное право: сроки и порядок продажи доли" },
        { text: "Требует ли устав нотариуса для сделок с долями", note: "Если требует, это требование продолжает действовать" },
        { text: "Выход: как оценивается доля и когда её выплачивают" },
        { text: "Пороги голосования, которые устав устанавливает для отдельных решений" },
        { text: "Разрешено ли заочное голосование по вопросам исключительной компетенции" },
        { text: "Полномочия наблюдательного совета, если он есть" },
        { text: "Пороги и порядок одобрения крупных сделок и сделок со связанными сторонами" },
      ],
    },

    {
      type: "offer",
      title: "Приведём ваш устав в соответствие с новым законом",
      text: "Сопровождаем ООО с иностранным участием от регистрации до выхода участников.",
      items: [
        "Проверим устав на соответствие Закону № ЗРУ-1137",
        "Подготовим новый устав или изменения",
        "Подготовим корпоративный договор между участниками",
        "Сопроводим продажу доли и преимущественное право",
        "Настроим одобрение крупных сделок и сделок со связанными сторонами",
      ],
      button: { label: "Обсудить вашу компанию", href: "/contact" },
      secondary: { label: "Написать в Telegram", href: "https://t.me/advizen" },
    },

    { type: "h2", text: "Источники" },
    {
      type: "sources",
      items: [
        {
          title: "Закон № ЗРУ-1137 «Об обществах с ограниченной ответственностью»",
          meta: "21.04.2026, в силе с 22.07.2026",
          href: "https://lex.uz/ru/docs/8152146",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Какой минимальный уставный фонд у ООО в Узбекистане?",
      answer:
        "По Закону № ЗРУ-1137 общего минимума нет. Он есть только там, где его требуют лицензионные правила, например у банков (ст. 15). Вклады вносятся полностью в срок по уставу, но не позже года с регистрации.",
    },
    {
      question: "Может ли иностранная компания владеть 100% узбекского ООО?",
      answer:
        "Да. Ограничений по гражданству участников закон не ставит, директором тоже может быть иностранец (ст. 8, 42). Проверьте одно правило: единственным участником ООО не может быть другая компания с одним участником, кроме акционерного общества с одним акционером.",
    },
    {
      question: "Нужен ли нотариус, чтобы продать долю в ООО?",
      answer:
        "По умолчанию нет. Достаточно простого письменного договора, если устав не требует нотариуса. Покупатель становится владельцем с записи в госреестре (ст. 21). У других участников есть преимущественное право и семь дней на ответ.",
    },
    {
      question: "Можно ли выйти из ООО без согласия других участников?",
      answer:
        "Да (ст. 9). Доля переходит к обществу, а оно выплачивает её действительную стоимость по последней отчётности в течение года, если устав не установил меньший срок (ст. 23).",
    },
    {
      question: "Нужно ли действующим ООО перерегистрироваться по новому закону?",
      answer:
        "Нет. Срока перерегистрации закон не устанавливает. Старые уставы действуют, но пункты, противоречащие Закону № ЗРУ-1137, больше не работают. Устав стоит проверить.",
    },
  ],
};

const uz: LocalizedArticle = {
  subtitle:
    "2026 yil 22 iyuldan Oʻzbekistonda MChJlar yangi qonun boʻyicha ishlaydi. Egalar va direktorlar uchun nima oʻzgardi: ustav fondi, ulushni sotish, chiqish, foyda, boshqaruv va maʼqullash talab qilinadigan bitimlar.",
  author: "Advizen yuridik amaliyoti",
  inShort: {
    figures: [
      { value: "Minimumsiz", label: "Umumiy minimal ustav fondi yoʻq. Minimum faqat litsenziya qoidalari talab qilgan joyda bor" },
      { value: "1 yil", label: "Roʻyxatdan oʻtgandan keyin ulushlarni toʻliq kiritish uchun" },
      { value: "1–50", label: "Ishtirokchi: istalgan fuqarolikdagi kompaniyalar yoki jismoniy shaxslar" },
      { value: "7 kun", label: "Ulush sotuvga qoʻyilganda boshqa ishtirokchilarning javobi uchun" },
    ],
    points: [
      "OʻRQ-1137-son Qonun 2026 yil 22 iyuldan 2001 yilgi MChJ qonunini almashtirdi. Oʻtish davri yoʻq.",
      "Ulushni sotish uchun oddiy yozma shartnoma yetarli. Notarius faqat ustav talab qilsa kerak.",
      "Xaridor ulushga shartnoma imzolangandan emas, davlat reyestriga yozuv kiritilgandan egalik qiladi.",
      "Eski ustavlar amal qiladi, lekin yangi qonunga zid bandlari endi ishlamaydi. Ularni tekshirib chiqing.",
    ],
  },
  content: [
    {
      type: "p",
      text: "Oʻzbekistonda xorijiy ishtirokli deyarli har bir biznes masʼuliyati cheklangan jamiyat shaklida ishlaydi: oʻzbekcha MChJ, ruscha OOO.",
    },
    {
      type: "p",
      text: "2026 yil 22 iyulda «Masʼuliyati cheklangan jamiyatlar toʻgʻrisida»gi OʻRQ-1137-son Qonun kuchga kirdi. U MChJlar 25 yil ishlagan 2001 yilgi qonunni almashtirdi.",
    },
    {
      type: "p",
      text: "Maqolada egalar va direktorlar uchun nima oʻzgargani hamda eski qonun boʻyicha yozilgan ustavda nimani tekshirish kerakligi haqida.",
    },

    { type: "h2", text: "Nima oʻzgardi" },
    {
      type: "checks",
      items: [
        "Umumiy minimal ustav fondi yoʻq",
        "Direktor va kengash aʼzolarining fidutsiar majburiyatlari qonunda yozilgan",
        "Manfaatdor shaxslar bilan bitimlarni maʼqullashning alohida tartibi",
        "Kimdir 50% ulushga ega boʻlganda minoritarlarga oferta",
        "Ulush garovi va sirtqi ovoz berish qoidalari",
        "Ustav fondini taqsimlanmagan foyda hisobidan oshirish mumkin",
      ],
    },
    {
      type: "p",
      text: "Eski qonun toʻliq bekor qilindi (68-modda). 2026 yil 22 iyulgacha boshlangan tartib-taomillar yangi qoidalar boʻyicha yakunlanadi.",
    },

    { type: "h2", text: "MChJga kim egalik qila oladi" },
    {
      type: "p",
      text: "MChJda birdan 50 tagacha ishtirokchi boʻlishi mumkin: kompaniyalar yoki jismoniy shaxslar, oʻzbek yoki xorijiy (8-modda). Qonun fuqarolik boʻyicha cheklov qoʻymaydi, shuning uchun 100% xorijiy egalikka ruxsat bor.",
    },
    {
      type: "p",
      text: "Ishtirokchilar 50 tadan oshsa, jamiyatda aksiyadorlik jamiyatiga yoki ishlab chiqarish kooperativiga aylanish uchun bir yil bor. Aks holda roʻyxatdan oʻtkazuvchi organ uni tugatishni sudda talab qilishi mumkin (8-modda).",
    },
    { type: "h3", text: "Bir ishtirokchili kompaniyalar zanjiri" },
    {
      type: "p",
      text: "MChJning yagona ishtirokchisi ham bitta ishtirokchiga ega boshqa kompaniya boʻla olmaydi. Istisno bitta: bitta aksiyadorli aksiyadorlik jamiyati (8-modda).",
    },
    {
      type: "p",
      text: "Xalqaro guruhlar uchun bu rejalashtirish bosqichida muhim. Yagona ishtirokchili xolding bilan tugaydigan 100% shoʻba kompaniyalar zanjiri qoidani buzishi mumkin. Tuzilmani hujjat topshirishdan oldin tekshiring.",
    },

    { type: "h2", text: "Ustav fondi" },
    {
      type: "figures",
      items: [
        { value: "0", unit: "soʻm", label: "Umumiy minimum. Minimum faqat litsenziya qoidalari boʻyicha boʻladi" },
        { value: "1", unit: "yil", label: "Roʻyxatdan oʻtgandan keyin ulushlarni toʻlashning eng uzoq muddati" },
        { value: "10 000", unit: "BHM", label: "Bundan ortiq natura ulushini baholovchi baholaydi" },
      ],
    },
    {
      type: "p",
      text: "Fond miqdorini taʼsischilar tanlaydi. U soʻmda ifodalanadi va pul, shu jumladan xorijiy valyuta, yoki mol-mulk bilan kiritiladi (15-modda).",
    },
    {
      type: "p",
      text: "Litsenziya qoidalari minimumni belgilashi mumkin. Eng aniq misol — banklar: u yerda har bir taʼsischi roʻyxatdan oʻtishdan oldin oʻz ulushining kamida 30% ini ham kiritadi (15-modda).",
    },
    {
      type: "p",
      text: "Natura ulushlarining pul bahosini barcha ishtirokchilar bir ovozdan tasdiqlaydi (16-modda). Fondni faqat toʻliq toʻlangandan keyin, ovozlarning uchdan ikkisi bilan, endi esa taqsimlanmagan foyda hisobidan ham oshirish mumkin (17-modda).",
    },
    {
      type: "risks",
      title: "Ulushlar kiritilmasa",
      items: [
        "Chiqarib yuborish. Toʻlamasligi jamiyat ishiga xalaqit berayotgan ishtirokchi, ustavda boshqacha belgilanmagan boʻlsa, sud orqali chiqarib yuborilishi mumkin (15-modda).",
        "Ulushni yoʻqotish. Ulush jamiyatga oʻtadi, jamiyat faqat toʻlangan qismi uchun toʻlaydi (23-modda).",
        "Kamaytirish yoki tugatish. Roʻyxatdan oʻtgandan bir yil oʻtib fond toʻlanmagan boʻlsa, jamiyat uni toʻlangan miqdorgacha kamaytirishi yoki tugatilishi shart (20-modda).",
      ],
    },

    { type: "h2", text: "Ulushni sotish" },
    {
      type: "p",
      text: "Ishtirokchi oʻz ulushini boshqa ishtirokchiga hech kimning roziligisiz sotishi mumkin. Begona shaxsga sotish, ustav taqiqlamasa, ruxsat etiladi. Ulush toʻliq toʻlanmaguncha faqat toʻlangan qismini sotish mumkin (21-modda).",
    },
    {
      type: "steps",
      items: [
        {
          title: "Ishtirokchilarni xabardor qilish",
          text: ["Sotuvchi qolgan ishtirokchilarga sotish narxi va shartlarini yozma ravishda maʼlum qiladi."],
        },
        {
          title: "Imtiyozli huquq",
          due: "7 kun",
          text: [
            "Qolgan ishtirokchilar ulushni oʻz ulushlariga mutanosib sotib olishi mumkin. Har biriga xabarnomadan keyin javob uchun yetti kun beriladi.",
            "Ulardan hech kim sotib olmasa, sotib olish huquqi jamiyatning oʻziga oʻtadi.",
          ],
        },
        {
          title: "Begona shaxsga sotish",
          due: "1 oy",
          text: ["Bir oy ichida huquqdan hech kim foydalanmasa, ulushni xabarnomadagi shartlarda begona shaxsga sotish mumkin. Ustav boshqa muddat belgilashi mumkin."],
        },
        {
          title: "Davlat reyestriga yozuv",
          key: true,
          text: ["Xaridor ulushga faqat Tadbirkorlik subyektlarining yagona davlat reyestriga yozuv kiritilgandan egalik qiladi. Shartnomani imzolash yetarli emas."],
        },
      ],
    },
    {
      type: "p",
      text: "Shartnomaga oddiy yozma shakl yetarli. Notarius faqat ustav talab qilsa kerak. Shakl yoki roʻyxatdan oʻtkazishga rioya qilinmagan bitim haqiqiy emas (21-modda).",
    },
    {
      type: "deadlines",
      items: [
        { when: "7 kun", what: "Ishtirokchining sotish xabarnomasiga javobi uchun" },
        { when: "3 oy", what: "Ulush imtiyozli huquqni chetlab sotilgan boʻlsa, sudga murojaat uchun" },
        { when: "15 kun", what: "50% ga ega boʻlgandan keyin minoritarlarga oferta uchun" },
      ],
    },
    { type: "h3", text: "Ulush garovi va nazorat almashuvi" },
    {
      type: "p",
      text: "Ulushni boshqa ishtirokchiga erkin garovga qoʻyish mumkin. Begona shaxsga garov uchun jamiyat roziligi kerak: garovga qoʻyuvchining ovozlarisiz barcha ishtirokchilar ovozlarining koʻpchiligi, agar ustav bunday garovni taqiqlamasa (22-modda).",
    },
    {
      type: "p",
      text: "Davlatdan tashqari 50% va undan koʻp ulushga ega boʻlgan shaxs 15 kun ichida qolgan ishtirokchilarga ulushlarini bozor qiymatida sotib olishni taklif qilishi shart (21-modda). Nazorat paketi xaridori buni narxga kiritgani maʼqul.",
    },

    { type: "h2", text: "Jamiyatdan chiqish" },
    {
      type: "p",
      text: "Ishtirokchi oʻz xohishi bilan chiqishi yoki sud orqali chiqarib yuborilishi mumkin. Ikkala holatda ham ulush jamiyatga oʻtadi, jamiyat uning haqiqiy qiymatini toʻlaydi (9, 23-moddalar).",
    },
    {
      type: "table",
      head: ["", "Chiqish", "Chiqarib yuborish"],
      rows: [
        { cells: ["Kim hal qiladi", "Ishtirokchining oʻzi", "Ustav fondining 10% va undan ortigʻiga ega ishtirokchilar daʼvosi boʻyicha sud"] },
        { cells: ["Boshqalar roziligi", "Kerak emas", "Kerak emas"] },
        { cells: ["Asoslar", "Kerak emas", "Ishtirokchi ustav boʻyicha majburiyatlarini bajarmaydi yoki jamiyat ishiga xalaqit beradi yoxud uni jiddiy qiyinlashtiradi"] },
        { cells: ["Toʻlov", "Ulushning haqiqiy qiymati", "Ulushning haqiqiy qiymati"] },
        { cells: ["Toʻlov muddati", "Bir yilgacha yoki ustav boʻyicha kamroq", "Bir yilgacha yoki ustav boʻyicha kamroq"] },
      ],
      caption: "OʻRQ-1137-son Qonunning 9 va 23-moddalari.",
    },
    {
      type: "p",
      text: "Haqiqiy qiymat chiqishdan oldingi oxirgi hisobot davri hisobotiga koʻra aniqlanadi. Ishtirokchi rozi boʻlsa, uni mol-mulk bilan toʻlash mumkin. Pul sof aktivlarning ustav fondidan oshgan qismidan olinadi, u yetmasa, fond kamaytiriladi (23-modda).",
    },
    {
      type: "takeaway",
      title: "Bu siz uchun nimani anglatadi",
      items: [
        "Ulushning balans qiymati kamdan-kam hollarda bozor qiymatiga teng boʻladi.",
        "Baholash usuli va toʻlov jadvalini kimdir chiqmoqchi boʻlishidan oldin ustav yoki korporativ shartnomada belgilang.",
      ],
    },

    { type: "h2", text: "Foydani toʻlash" },
    {
      type: "p",
      text: "Umumiy yigʻilish sof foydani har chorakda, yarim yilda yoki yilda bir marta taqsimlashi mumkin. Foyda ulushlarga mutanosib boʻlinadi. Eʼlon qilingan dividendlar ustav yoki qarorda belgilangan muddatda, lekin 60 kundan kechiktirmay toʻlanadi (26-modda).",
    },
    {
      type: "risks",
      title: "Foydani taqsimlash mumkin emas",
      items: [
        "Ustav fondi toʻliq toʻlanmaguncha.",
        "Jamiyat qonun boʻyicha sotib olishi shart boʻlgan ulushlar qiymatini toʻlamaguncha.",
        "Toʻlovga qobiliyatsizlik belgilari boʻlsa, shu jumladan toʻlovdan keyin paydo boʻlsa.",
        "Sof aktivlar ustav va zaxira fondlari yigʻindisidan kam boʻlsa.",
      ],
    },
    {
      type: "p",
      text: "Xuddi shu shartlar toʻlov kuni yana tekshiriladi. Toʻsiq bartaraf etilgach, eʼlon qilingan dividend toʻlanishi kerak (27-modda). Ustavda zaxira fondi nazarda tutilgan boʻlsa, u kerakli miqdorga yetguncha unga har yili sof foydaning kamida 5% i ajratiladi (28-modda).",
    },

    { type: "h2", text: "Umumiy yigʻilish" },
    {
      type: "p",
      text: "Ishtirokchilarning umumiy yigʻilishi — jamiyatning oliy organi. Faqat u ustav fondi va ustavni oʻzgartiradi, direktorni tayinlaydi, yillik hisobotni tasdiqlaydi, foydani taqsimlaydi, filiallar ochadi, jamiyatni qayta tashkil etadi va tugatadi. Bu masalalarni kengashga yoki direktorga oʻtkazib boʻlmaydi (31-modda).",
    },
    {
      type: "table",
      head: ["Qaror", "Qancha ovoz kerak"],
      rows: [
        { cells: ["Koʻpchilik qarorlar, shu jumladan ustavni oʻzgartirish, qayta tashkil etish va tugatish", "Barcha ishtirokchilar ovozlarining koʻpchiligi"] },
        { cells: ["Faoliyatning asosiy yoʻnalishlari, birlashmalarda ishtirok", "Barcha ovozlarning uchdan ikkisi"] },
        { cells: ["Ustav fondini oshirish", "Barcha ovozlarning uchdan ikkisi"] },
        { cells: ["Shoʻba kompaniyalar, filiallar va vakolatxonalar tashkil etish", "Bir ovozdan"], highlight: true },
        { cells: ["Ovozlarni ulushlarga mutanosib boʻlmagan holda taqsimlash", "Bir ovozdan"] },
      ],
      caption:
        "6, 17, 35-moddalar. Ustav chegaralarni oshirishi va uchdan ikki ovoz talab qilinadigan masalalarni qoʻshishi mumkin. Filial va vakolatxonalar uchun 6-modda uchdan ikki ovozni, 35-modda esa bir ovozdan qarorni nazarda tutadi. Amaliyot bu ziddiyatni hal qilmaguncha, bir ovozdan qarorga tayangan maʼqul.",
    },
    {
      type: "deadlines",
      items: [
        { when: "30 kun", what: "Yigʻilish haqida materiallar bilan xabarnoma" },
        { when: "45 kun", what: "Talab qilingandan keyin navbatdan tashqari yigʻilish oʻtkazish uchun" },
        { when: "6 oy", what: "Yil tugagandan keyin yillik natijalarni tasdiqlash uchun" },
      ],
    },
    {
      type: "p",
      text: "Jamiyat organining qarori ustidan ikki oy ichida sudga shikoyat qilish mumkin (45-modda).",
    },
    { type: "h3", text: "Sirtqi ovoz berish" },
    {
      type: "p",
      text: "Yigʻilish sirtdan, shu jumladan elektron hujjatlar almashish orqali ovoz berishi mumkin (37-modda). Standart holatda mutlaq vakolat masalalarini bunday hal qilib boʻlmaydi. Ularni masofadan maʼqullamoqchi boʻlsangiz, buni ustav ruxsat berishi kerak.",
    },
    { type: "h3", text: "Kuzatuv kengashi" },
    {
      type: "p",
      text: "Kengash faqat ustavda nazarda tutilgan boʻlsa mavjud boʻladi (30-modda). Standart holatda aʼzolar uch yilga saylanadi. Kvorum — saylangan aʼzolarning 75% i. Kengashning sirtqi qarorlari ovozlarning uchdan ikkisi bilan qabul qilinadi (39, 40-moddalar).",
    },

    { type: "h2", text: "Direktorning majburiyatlari" },
    {
      type: "p",
      text: "Direktor toʻliq muomala layoqatiga ega har qanday shaxs boʻlishi mumkin. Qonun fuqarolik yoki rezidentlik talabini qoʻymaydi, direktor ishtirokchi boʻlishi shart emas (42-modda). Boshqaruvni shartnoma asosida boshqaruvchi kompaniyaga ham topshirish mumkin.",
    },
    {
      type: "p",
      text: "Qonun birinchi marta direktor va kengash aʼzolarining majburiyatlarini sanab oʻtadi (44-modda):",
    },
    {
      type: "checks",
      items: [
        "Jamiyat manfaatlarida halol harakat qilish",
        "Jamiyat mol-mulkidan shaxsiy maqsadlarda foydalanmaslik",
        "Jamiyatning biznes imkoniyatlarini oʻzlashtirmaslik",
        "Roziliksiz jamiyat bilan raqobatlashmaslik",
        "Jamiyat maʼlumotlari maxfiyligini saqlash",
      ],
    },
    {
      type: "p",
      text: "Aybi bilan jamiyatga zarar yetkazgan direktor uni qoplaydi. Qarshi ovoz bergan yoki ovoz bermagan aʼzolar javob bermaydi. Bir nechta aybdor solidar javob beradi. Daʼvoni jamiyat yoki istalgan ishtirokchi berishi mumkin (46-modda).",
    },

    { type: "h2", text: "Maʼqullash kerak boʻlgan bitimlar" },
    {
      type: "table",
      head: ["Bitim", "Qachon qoʻllanadi", "Kim maʼqullaydi"],
      rows: [
        {
          cells: ["Yirik bitim", "Sof aktivlarning 25% idan qimmat mol-mulk. Ustav yuqoriroq chegara belgilashi mumkin", "Umumiy yigʻilish. Ustav 25–50% li bitimlarni kengashga berishi mumkin"],
        },
        {
          cells: ["Manfaatdor shaxs bilan bitim", "20% va undan ortiq ulushli ishtirokchi, kengash aʼzosi yoki direktor bilan", "Bitimdan manfaatdor boʻlmagan ishtirokchilarning koʻpchiligi"],
        },
        {
          cells: ["Sof aktivlarning 10% idan ortiq manfaatdor bitim", "Yuqoridagidek", "Qoʻshimcha ravishda baholovchi bahosi va mustaqil auditor xulosasi kerak"],
          highlight: true,
        },
      ],
      caption: "49, 50, 55–59-moddalar. Odatiy faoliyat doirasidagi bitimlar maʼqullashni talab qilmaydi.",
    },
    {
      type: "p",
      text: "Qonun affillangan shaxslarning 12 toifasini ajratadi (55-modda). Maʼqullashdan oldin direktor va ichki audit xizmati bitimni uch ish kuni ichida oʻrganadi, kengash esa 15 kun ichida qaror qabul qiladi (57, 58-moddalar).",
    },
    {
      type: "p",
      text: "Kerakli maʼqullashsiz tuzilgan bitim jamiyat yoki ishtirokchi daʼvosi boʻyicha haqiqiy emas deb topilishi mumkin. Tartibni buzgan rahbarlar javobgar boʻlishi mumkin (46, 49, 50-moddalar).",
    },

    { type: "h2", text: "2026 yil 22 iyulgacha tashkil etilgan kompaniyalar" },
    {
      type: "p",
      text: "Qayta roʻyxatdan oʻtish muddati va oʻtish davri yoʻq. Eski ustav amaldagi hujjat boʻlib qoladi. Yangi qonunga zid bandlar endi ishlamaydi, boʻshliqlarni yangi standart normalar toʻldiradi.",
    },
    {
      type: "checklist",
      title: "Ustavda nimani tekshirish kerak",
      meta: "22.07.2026 gacha qabul qilingan ustavlar",
      items: [
        { text: "Imtiyozli huquq: ulushni sotish muddatlari va tartibi" },
        { text: "Ustav ulush bitimlari uchun notarius talab qiladimi", note: "Agar talab qilsa, bu talab amal qilishda davom etadi" },
        { text: "Chiqish: ulush qanday baholanadi va qachon toʻlanadi" },
        { text: "Ustav alohida qarorlar uchun belgilagan ovoz berish chegaralari" },
        { text: "Mutlaq vakolat masalalari boʻyicha sirtqi ovoz berishga ruxsat bormi" },
        { text: "Kuzatuv kengashi vakolatlari, agar u boʻlsa" },
        { text: "Yirik va manfaatdor bitimlarni maʼqullash chegaralari va tartibi" },
      ],
    },

    {
      type: "offer",
      title: "Ustavingizni yangi qonunga moslashtiramiz",
      text: "Xorijiy ishtirokli MChJlarni roʻyxatdan oʻtkazishdan ishtirokchilar chiqishigacha kuzatib boramiz.",
      items: [
        "Ustavni OʻRQ-1137-son Qonunga muvofiqligini tekshiramiz",
        "Yangi ustav yoki oʻzgartirishlar tayyorlaymiz",
        "Ishtirokchilar oʻrtasida korporativ shartnoma tayyorlaymiz",
        "Ulush sotish va imtiyozli huquqni kuzatib boramiz",
        "Yirik va manfaatdor bitimlarni maʼqullash tartibini sozlaymiz",
      ],
      button: { label: "Kompaniyangizni muhokama qilish", href: "/contact" },
      secondary: { label: "Telegramda yozish", href: "https://t.me/advizen" },
    },

    { type: "h2", text: "Manbalar" },
    {
      type: "sources",
      items: [
        {
          title: "«Masʼuliyati cheklangan jamiyatlar toʻgʻrisida»gi OʻRQ-1137-son Qonun",
          meta: "21.04.2026, 22.07.2026 dan kuchda",
          href: "https://lex.uz/docs/8152146",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Oʻzbekistonda MChJning minimal ustav fondi qancha?",
      answer:
        "OʻRQ-1137-son Qonun boʻyicha umumiy minimum yoʻq. U faqat litsenziya qoidalari talab qilgan joyda, masalan banklarda bor (15-modda). Ulushlar ustavdagi muddatda, lekin roʻyxatdan oʻtgandan keyin bir yildan kechiktirmay toʻliq kiritiladi.",
    },
    {
      question: "Xorijiy kompaniya oʻzbek MChJning 100% iga egalik qila oladimi?",
      answer:
        "Ha. Qonun ishtirokchilar fuqaroligi boʻyicha cheklov qoʻymaydi, direktor ham xorijlik boʻlishi mumkin (8, 42-moddalar). Bitta qoidani tekshiring: MChJning yagona ishtirokchisi bitta ishtirokchili boshqa kompaniya boʻla olmaydi, bitta aksiyadorli aksiyadorlik jamiyati bundan mustasno.",
    },
    {
      question: "MChJdagi ulushni sotish uchun notarius kerakmi?",
      answer:
        "Standart holatda yoʻq. Ustav notarius talab qilmasa, oddiy yozma shartnoma yetarli. Xaridor davlat reyestriga yozuv kiritilgandan egalik qiladi (21-modda). Boshqa ishtirokchilarda imtiyozli huquq va javob uchun yetti kun bor.",
    },
    {
      question: "Boshqa ishtirokchilar roziligisiz MChJdan chiqish mumkinmi?",
      answer:
        "Ha (9-modda). Ulush jamiyatga oʻtadi, jamiyat uning haqiqiy qiymatini oxirgi hisobot boʻyicha bir yil ichida toʻlaydi, agar ustav qisqaroq muddat belgilamagan boʻlsa (23-modda).",
    },
    {
      question: "Amaldagi MChJlar yangi qonun boʻyicha qayta roʻyxatdan oʻtishi kerakmi?",
      answer:
        "Yoʻq. Qonun qayta roʻyxatdan oʻtish muddatini belgilamaydi. Eski ustavlar amal qiladi, lekin OʻRQ-1137-son Qonunga zid bandlari endi ishlamaydi. Ustavni tekshirib chiqish tavsiya etiladi.",
    },
  ],
};

const article: Record<string, LocalizedArticle> = { en, ru, uz };

export default article;
