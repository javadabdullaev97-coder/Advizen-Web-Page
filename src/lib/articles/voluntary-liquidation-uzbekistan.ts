import type { LocalizedArticle } from "../publications";

const article: Record<string, LocalizedArticle> = {
  en: {
    subtitle: "A practical walkthrough of Uzbekistan's simplified voluntary liquidation procedure for commercial entities, following the 2019 presidential reform and the amendments of 2025–2026.",
    author: "Advizen Legal Practice",
    readTime: "8 min read",
    inShort: {
      figures: [
        {
          value: "UP-5739",
          label: "Presidential Decree of 7 June 2019 that simplified voluntary liquidation",
        },
        {
          value: "6 months",
          label: "Maximum voluntary liquidation period from the State Services Centre's receipt of the notification",
        },
        { value: "30 days", label: "Maximum length of the tax audit of a liquidating entity, covering no more than 3 years" },
        { value: "2 months", label: "Minimum deadline for creditors to file claims" },
      ],
      points: [
        "Voluntary liquidation in Uzbekistan no longer requires a newspaper notice; the State Services Centre posts the notice on its website and notifies the tax, statistics and enforcement authorities automatically.",
        "No tax audit is held if the company has not operated since registration and has no tax debts, or if its sales income over the last three years did not exceed UZS 10 billion, it has no debts to the budget or creditors, files tax returns regularly and has a low tax risk rating.",
        "The simplified procedure does not apply to banks and credit bureaus, city-forming organisations, state bodies, non-commercial NGOs, or commercial organisations showing signs of insolvency.",
        "Creditor claims are paid in order of priority: first employees, alimony, royalties and personal injury claims, then the state budget and state-targeted funds, then all other claims.",
      ],
    },
    content: [
      {
        type: "p",
        text: "Winding up a business in Uzbekistan follows a defined sequence of mandatory steps. Since Presidential Decree No. UP-5739 of 7 June 2019 came into force, the voluntary liquidation procedure has been substantially simplified: publication of a liquidation notice in print media is no longer required; the entire process is managed through the automated State Services Centre system; and the total period for voluntary liquidation may not exceed six months from the date the Centre receives the liquidation notification.",
      },
      { type: "h2", text: "Legislative framework" },
      {
        type: "ul",
        items: [
          "Civil Code of the Republic of Uzbekistan, Articles 53–56 (liquidation of a legal entity, order of creditor claims)",
          "Law No. ZRU-1137 of 21 April 2026 \"On Limited Liability Companies\", in force since 22 July 2026; it repealed the LLC law of 6 December 2001 (Articles 31 and 66 on the decision to liquidate)",
          "Presidential Decree No. UP-5739 of 7 June 2019 \"On measures to simplify the liquidation procedure for business entities\"",
          "Cabinet of Ministers Resolution No. 704 of 21 August 2019, Annex No. 1 \"Regulation on the procedure for voluntary liquidation of business entities and cessation of their activities\", as amended up to November 2026",
        ],
      },
      { type: "h2", text: "Key simplifications since 2019" },
      {
        type: "ul",
        items: [
          "No newspaper publication required — liquidation notices are posted on the State Services Centre's official website.",
          "If a company has never conducted any business activity since registration and has no tax debts, no tax audit is held.",
          "Since the amendments of November 2025, no tax audit is held either if the company's income from sales over the last three years did not exceed UZS 10 billion, it has no debts to the budget or creditors, files tax returns regularly and has a low tax risk rating in the risk-analysis system. With a medium risk rating and annual turnover of up to UZS 10 billion over the last three years, the audit is replaced by a tax opinion from a tax consultants' organisation or an audit firm.",
          "Tax authority audits of the liquidating entity cover a maximum of three years.",
          "Liquidation information is processed through the unified automated business registration system.",
          "Maximum liquidation period: six months from notification.",
        ],
      },
      { type: "h2", text: "Scope — who this procedure does not cover" },
      { type: "p", text: "The simplified voluntary liquidation procedure does not apply to:" },
      {
        type: "ul",
        items: [
          "Banks, credit bureaus, and their branches and representative offices",
          "City-forming commercial organisations and entities treated as equivalent",
          "State bodies, non-commercial non-governmental organisations (including their legally separate structural divisions), and representative offices of international and foreign NGOs",
          "Commercial organisations exhibiting signs of insolvency under applicable legislation",
        ],
      },
      { type: "h2", text: "Step-by-step procedure" },
      {
        type: "steps",
        items: [
          {
            title: "Adopt a resolution to liquidate",
            text: [
              "In an LLC, the general meeting of participants decides on voluntary liquidation and appoints the liquidator, on a proposal from the supervisory board, the executive body or a participant (Law No. ZRU-1137, Articles 31 and 66). The decision is taken by the majority required by law and the charter. The resolution must state: the entity's full and abbreviated name, taxpayer identification number, and postal address; the liquidator's passport details, telephone number, and email; the place and deadline for receiving creditor claims; and the reason for liquidation and its intended duration. For a sole trader, a personal written application suffices.",
            ],
          },
          {
            title: "Appoint a liquidator",
            text: [
              "The participants appoint a liquidator: a liquidation commission or an individual (Civil Code, Article 54). If the state holds a share in the LLC, a commission is formed that includes a representative of the state asset management body. From the moment of appointment, all management powers transfer to the liquidator, who also represents the company in court. If a commission is established, decisions are taken by majority vote; the chair has the casting vote. The liquidator's powers include: conducting the liquidation and protecting the interests of creditors and participants; managing enforcement documents where the company is a debtor; signing all financial and operational documents without a power of attorney; issuing binding orders for all employees; and any additional powers granted by the participants.",
            ],
          },
          {
            title: "Transfer assets and documentation to the liquidator",
            due: "3 working days",
            text: [
              "Within three working days of appointment, the company's management bodies must transfer to the liquidator — under an itemised inventory — all documentation, seals and stamps (if any), and other company property.",
            ],
          },
          {
            title: "Notify the State Services Centre",
            due: "Next working day",
            key: true,
            text: [
              "No later than the working day after the liquidation resolution, the liquidator submits a copy to the State Services Centre in person or online. Within one working day the Centre: enters the liquidation status in the state register; notifies through the system the tax authorities, statistics body, Enforcement Bureau, real estate and vehicle registration authorities, Ministry of Finance, and gas, electricity and water utilities; and publishes the notice on its website stating the entity's name, TIN, address, resolution date and number, and the deadline for creditors to file claims (minimum two months).",
              "From the date of notification, business activity is suspended, and the accrual of land tax, property tax, water use tax and penalties on all taxes and levies stops. Accruing dividends from net profit and amending the founding documents are prohibited, transactions disposing of property follow only the procedure in the Regulation, and all obligations become immediately due.",
              "Within three working days of the resolution, the liquidator also sends the tax authority a notice of the balances of goods subject to labelling on the company's balance sheet, if there are any.",
            ],
          },
          {
            title: "Notify banks",
            due: "Next working day",
            text: [
              "No later than the working day after the resolution, the liquidator sends a copy of the liquidation decision and two specimen signature/seal cards to the bank holding the main account and any bank holding foreign currency funds. The liquidator simultaneously instructs all other banks holding secondary accounts to close those accounts and transfer balances to the main account.",
            ],
          },
          {
            title: "Conduct inventory and settle tax obligations",
            text: [
              "The liquidator takes steps to terminate employment with the staff, conducts a full inventory of assets and liabilities, compiles a register of outstanding enforcement documents, prepares tax calculations for the period from the start of the year to the date of notification to the State Services Centre, collects receivables, and notifies known creditors of the liquidation in writing.",
            ],
          },
          {
            title: "Tax authority and Enforcement Bureau checks",
            due: "Up to 30 days",
            text: [
              "Within 10 days of the notification, the Enforcement Bureau checks whether it holds enforcement documents in which the company is the debtor. The tax authority starts an audit of the company's financial and business activity within three working days of being notified; the audit may not last more than 30 calendar days and covers activity from the date of the last audit (or registration) up to the liquidation notification — but no more than three years. If the audit is not finished in time, the tax debt is determined from the liquidator's calculations.",
              "No audit is held in the cases listed above: no activity since registration and no tax debts; sales income up to UZS 10 billion over three years with no debts, regular filing and low tax risk; or medium tax risk with a tax opinion from a tax consultants' organisation or an audit firm.",
            ],
          },
          {
            title: "Approve the interim liquidation balance sheet",
            text: [
              "After the creditor claims deadline expires, the liquidator prepares a draft interim liquidation balance sheet, taking into account the tax audit results and the register of enforcement documents, for approval by the participants.",
            ],
          },
          {
            title: "Settle creditor claims",
            due: "5 working days",
            text: [
              "Within five working days of approving the interim balance sheet, the liquidator notifies all creditors whether their claims are accepted or rejected and settles them in the order of priority shown below. If cash is insufficient, the liquidator engages an appraiser and sells the property at open auction.",
              "If it becomes clear that creditor claims cannot be satisfied in full, the liquidator must file an insolvency petition with the economic court. Once the company is declared bankrupt, the voluntary liquidation stops and the insolvency rules apply.",
            ],
          },
          {
            title: "Approve the final liquidation balance sheet",
            text: [
              "After all creditors have been paid, taxes settled, and any remaining assets distributed among the participants, the liquidator prepares the final liquidation balance sheet. The participants approve it, and within one working day the liquidator submits it to the tax authority. The liquidator also asks the Enforcement Bureau to confirm that no outstanding enforcement documents remain.",
              "If the company has no tax debts, no foreign trade receivables or payables, and no property, finished goods or other assets, the tax authority sends its conclusion to the liquidator and to the State Services Centre through the system within one working day. The Enforcement Bureau sends a no-outstanding-documents notice within three working days.",
            ],
          },
          {
            title: "Close the main bank account",
            text: [
              "Once the tax conclusion and the Enforcement Bureau notice are in hand, the liquidator applies to close the main bank account. The bank closes it within one working day and sends the closure certificate to the State Services Centre through the system. An account under attachment cannot be closed until the debt is paid and the attachment lifted.",
            ],
          },
          {
            title: "Transfer documents to an archive",
            due: "3 working days",
            text: [
              "Within three working days of closing the main account, the liquidator transfers all accounting and other company records to a state or non-state archive. The State Services Centre obtains the archive certificate itself through the Unified National Archive Information System.",
            ],
          },
          {
            title: "Final submission to the State Services Centre",
            due: "2 working days",
            key: true,
            text: [
              "The liquidator submits only a certificate of cancellation of securities, if the company issued them. Within two working days, the Centre checks through the system that the tax conclusion, the Enforcement Bureau notice, the account closure and the archive transfer are in place, and enters the liquidation record in the state register. If any of this is missing, the Centre refuses the entry. The decision is issued to the liquidator within one working day of being made.",
            ],
          },
        ],
        summary: [
          { label: "The whole procedure:", value: "up to 6 months" },
          { label: "Creditors' window:", value: "at least 2 months" },
        ],
      },
      { type: "h3", text: "Order of creditor claims" },
      {
        type: "priority",
        items: [
          {
            title: "Employees, alimony, royalties and personal injury claims",
            text: "Claims under employment relations, alimony and payments under author's contracts, and claims for injury or death caused by the company",
          },
          { title: "State budget and state-targeted funds", text: "Taxes and other mandatory payments" },
          { title: "All remaining creditors", text: "Paid from what is left" },
        ],
      },
      {
        type: "p",
        text: "Claims secured by a pledge are satisfied from the proceeds of selling the pledged asset. Any shortfall is covered in the order of priority above.",
      },
      {
        type: "checklist",
        title: "Final submission: documents",
        meta: "State Services Centre · step 13",
        items: [
          {
            text: "Certificate of cancellation of issued securities",
            note: "Only if the company issued securities",
          },
          {
            text: "Tax conclusion, Enforcement Bureau notice, bank account closure certificate",
            note: "Not submitted: they reach the Centre through the system",
          },
          {
            text: "Archive certificate",
            note: "Not submitted: the Centre obtains it itself",
          },
        ],
      },
      { type: "h3", text: "If six months pass" },
      {
        type: "p",
        text: "If the final submission is not made within six months of the notification, the voluntary liquidation is terminated and the closed bank accounts are restored. The tax relief stops applying: land tax, property tax, water use tax and penalties for the frozen period are collected in full. The participants may also decide to resume the company's activity at any stage of the liquidation.",
      },
      { type: "h2", text: "How Advizen can help" },
      {
        type: "p",
        text: "Voluntary liquidation involves coordinating with multiple state authorities — the State Services Centre, tax service, Enforcement Bureau, banks, and the archive — within tight statutory deadlines. Advizen assists companies in preparing the liquidation resolution, appointing the liquidator, managing creditor notifications, clearing tax obligations, and guiding the process through to final deregistration.",
      },
      { type: "h2", text: "Sources" },
      {
        type: "sources",
        items: [
          { title: "Civil Code of the Republic of Uzbekistan", meta: "Art. 53–56", href: "https://lex.uz/ru/docs/111181" },
          { title: "Law No. ZRU-1137 \"On Limited Liability Companies\"", meta: "21.04.2026, in force since 22.07.2026, Art. 31, 66", href: "https://lex.uz/ru/docs/8152146" },
          { title: "Presidential Decree No. UP-5739", meta: "07.06.2019", href: "https://lex.uz/docs/4367644" },
          { title: "Regulation on voluntary liquidation, Annex 1 to Cabinet of Ministers Resolution No. 704", meta: "21.08.2019, as amended up to 19.11.2026", href: "https://lex.uz/docs/4483862" },
        ],
      },
    ],
    faq: [
      {
        question: "How long does voluntary liquidation take in Uzbekistan?",
        answer: "The maximum period is 6 months from the date the State Services Centre receives the liquidation notification. This streamlined timeline was introduced by Presidential Decree No. UP-5739 of 7 June 2019, which replaced the previous more cumbersome process. If the final submission is not made within 6 months, the liquidation is terminated and the taxes and penalties frozen during the procedure are collected in full. The simplified procedure also eliminates the newspaper publication requirement — liquidation notices are now posted exclusively on the State Services Centre's official website.",
      },
      {
        question: "Is newspaper publication required for voluntary liquidation in Uzbekistan?",
        answer: "No. The 2019 reform abolished the newspaper publication requirement. Liquidation notices are now posted exclusively on the State Services Centre's official website. The minimum period for creditors to file claims is 2 months from the website posting. No tax audit is held if the company has not operated since registration and has no tax debts, or if its sales income over the last three years did not exceed UZS 10 billion, it has no debts, files returns regularly and has a low tax risk rating.",
      },
      {
        question: "What is the priority order for settling creditor claims during liquidation in Uzbekistan?",
        answer: "Claims are settled in the following order: first, employee claims under employment relations, alimony, payments under author's contracts and claims of individuals for personal injury or death caused by the company; second, payments to the state budget and state-targeted funds; third, all remaining claims. Claims secured by a pledge are satisfied first from proceeds of selling the pledged asset; any shortfall is then covered in the priority order above. If the claims cannot be paid in full, the liquidator must file for insolvency with the economic court.",
      },
      {
        question: "What are the key steps to complete voluntary liquidation in Uzbekistan?",
        answer: "The 13-step procedure includes: (1) the general meeting of participants adopts the liquidation resolution; (2) appoint a liquidator — a liquidation commission or an individual; (3) notify the State Services Centre by the next working day — it notifies the tax authorities, statistics, the Enforcement Bureau and others through the system; (4) notify banks; (5) tax audit, which starts within 3 working days, lasts up to 30 days and covers up to 3 years, unless an exemption applies; (6) settle creditor claims after the 2-month notice period; (7) approve the interim liquidation balance sheet; (8) approve the final liquidation balance sheet; (9) obtain the tax conclusion; (10) close the main bank account; (11) transfer documents to a state or non-state archive; (12) make the final submission to the State Services Centre — only a securities cancellation certificate, if any.",
      },
    ],
    howTo: {
      name: "How to voluntarily liquidate a company in Uzbekistan",
      description: "The 13-step procedure for voluntary liquidation of a business entity in Uzbekistan under Presidential Decree No. UP-5739 of 7 June 2019 and Cabinet of Ministers Resolution No. 704.",
      steps: [
        {
          name: "Adopt a resolution to liquidate",
          text: "The general meeting of participants adopts a resolution, by the majority required by law and the charter, stating the entity's name, TIN, address, liquidator's contact details, deadline for creditor claims, and reason for liquidation.",
        },
        {
          name: "Appoint a liquidator",
          text: "All management powers transfer to the liquidator — a liquidation commission or an individual appointed by the participants. The liquidator signs all documents without a power of attorney and issues binding orders for employees.",
        },
        {
          name: "Transfer assets and documentation to the liquidator",
          text: "Within three working days of appointment, management transfers all documentation, seals and stamps (if any), and company property to the liquidator under an itemised inventory.",
        },
        {
          name: "Notify the State Services Centre",
          text: "No later than the working day after the resolution, submit a copy to the State Services Centre. It enters the liquidation status in the state register and notifies the tax authorities and other bodies through the system. Creditors have a minimum of two months to file claims. Within three working days, notify the tax authority of any balances of labelled goods.",
        },
        {
          name: "Notify banks",
          text: "By the next working day, send the liquidation decision and specimen signature/seal cards to the main account bank and any bank holding foreign currency. Instruct all other banks to close secondary accounts and transfer balances to the main account.",
        },
        {
          name: "Conduct inventory and calculate tax obligations",
          text: "Conduct a full inventory of assets and liabilities, compile a register of outstanding enforcement documents, and prepare tax calculations from the start of the year to the notification date.",
        },
        {
          name: "Tax authority and Enforcement Bureau checks",
          text: "The Enforcement Bureau checks for enforcement documents within 10 days. The tax authority starts an audit within three working days; it lasts up to 30 calendar days and covers up to three years. No audit is held for companies that qualify for an exemption.",
        },
        {
          name: "Approve the interim liquidation balance sheet",
          text: "After the creditor claims deadline expires, prepare and obtain the participants' approval of the draft interim liquidation balance sheet.",
        },
        {
          name: "Settle creditor claims",
          text: "Within five working days of approving the interim balance sheet, notify all creditors and settle claims in priority order: (1) employees, alimony, royalties and personal injury claims; (2) state budget and funds; (3) all remaining creditors. If the claims cannot be paid in full, file for insolvency with the economic court.",
        },
        {
          name: "Approve the final liquidation balance sheet",
          text: "After settling all creditors and distributing remaining assets, have the participants approve the final liquidation balance sheet and submit it to the tax authority within one working day. Obtain the tax conclusion and the Enforcement Bureau's no-outstanding-documents notice.",
        },
        {
          name: "Close the main bank account",
          text: "Once the tax conclusion and Enforcement Bureau notice are in hand, apply to close the main bank account. Accounts under attachment cannot be closed.",
        },
        {
          name: "Transfer documents to an archive",
          text: "Within three working days of closing the main account, transfer all accounting and company records to a state or non-state archive.",
        },
        {
          name: "Final submission to the State Services Centre",
          text: "Submit a securities cancellation certificate, if applicable. The Centre checks the tax conclusion, Enforcement Bureau notice, account closure and archive transfer through the system within two working days and enters the liquidation record in the state register.",
        },
      ],
    },
  },
  ru: {
    subtitle: "Практическое руководство по упрощённой процедуре добровольной ликвидации коммерческих организаций в Узбекистане после президентской реформы 2019 года и изменений 2025–2026 годов.",
    author: "Юридическая практика Advizen",
    readTime: "8 мин чтения",
    inShort: {
      figures: [
        {
          value: "УП-5739",
          label: "Указ Президента от 7 июня 2019 года, упростивший добровольную ликвидацию",
        },
        {
          value: "6 месяцев",
          label: "Максимальный срок добровольной ликвидации с момента получения уведомления Центром государственных услуг",
        },
        {
          value: "30 дней",
          label: "Максимальный срок налоговой проверки ликвидируемой организации; проверяется не более трёх лет",
        },
        { value: "2 месяца", label: "Минимальный срок для предъявления требований кредиторами" },
      ],
      points: [
        "Для добровольной ликвидации в Узбекистане больше не требуется публикация в газете: Центр государственных услуг размещает сообщение на своём сайте и автоматически уведомляет налоговые органы, органы статистики и Бюро принудительного исполнения.",
        "Налоговой проверки нет, если компания с момента регистрации не вела деятельность и не имеет налоговых долгов, или если её доход от реализации за последние три года не превысил 10 млрд сум, долгов нет, отчётность сдаётся регулярно, а налоговый риск низкий.",
        "Упрощённая процедура не применяется к банкам и кредитным бюро, градообразующим организациям, государственным органам, некоммерческим негосударственным организациям и коммерческим организациям с признаками несостоятельности.",
        "Требования кредиторов удовлетворяются по очерёдности: сначала работники, алименты, авторские вознаграждения и вред жизни и здоровью, затем бюджет и государственные целевые фонды, затем все остальные.",
      ],
    },
    content: [
      {
        type: "p",
        text: "Прекращение деятельности бизнеса в Узбекистане осуществляется в установленной последовательности обязательных этапов. После вступления в силу Указа Президента № УП-5739 от 7 июня 2019 года процедура добровольной ликвидации существенно упрощена: публикация уведомления о ликвидации в печатных СМИ более не требуется; весь процесс ведётся через автоматизированную систему Центра государственных услуг; и общий срок добровольной ликвидации не может превышать шести месяцев с даты получения Центром уведомления о ликвидации.",
      },
      { type: "h2", text: "Законодательная база" },
      {
        type: "ul",
        items: [
          "Гражданский кодекс Республики Узбекистан, ст. 53–56 (ликвидация юридического лица, очерёдность требований кредиторов)",
          "Закон № ЗРУ-1137 от 21 апреля 2026 года «Об обществах с ограниченной ответственностью», в силе с 22 июля 2026 года; прежний закон об ООО от 6 декабря 2001 года утратил силу (ст. 31 и 66 о решении о ликвидации)",
          "Указ Президента № УП-5739 от 7 июня 2019 года «О мерах по упрощению процедуры ликвидации субъектов предпринимательства»",
          "Постановление Кабинета Министров № 704 от 21 августа 2019 года, Приложение № 1 «Положение о порядке добровольной ликвидации субъектов предпринимательства и прекращения их деятельности», с изменениями по ноябрь 2026 года",
        ],
      },
      { type: "h2", text: "Ключевые упрощения с 2019 года" },
      {
        type: "ul",
        items: [
          "Не требуется публикация в газете — уведомления о ликвидации размещаются на официальном сайте Центра государственных услуг.",
          "Если компания с момента регистрации не вела хозяйственную деятельность и не имеет налоговой задолженности, налоговая проверка не проводится.",
          "С изменений ноября 2025 года проверки нет и в том случае, если доход компании от реализации за последние три года не превысил 10 млрд сум, у неё нет долгов перед бюджетом и кредиторами, она регулярно сдаёт налоговую отчётность и имеет низкую степень налогового риска по системе анализа рисков. При средней степени риска и годовом обороте за последние три года не выше 10 млрд сум проверку заменяет заключение по налогам от организации налоговых консультантов или аудиторской организации.",
          "Налоговые проверки ликвидируемой организации охватывают максимум три года.",
          "Информация о ликвидации обрабатывается через единую автоматизированную систему регистрации бизнеса.",
          "Максимальный срок ликвидации: шесть месяцев с момента уведомления.",
        ],
      },
      { type: "h2", text: "Сфера применения — на кого процедура не распространяется" },
      { type: "p", text: "Упрощённая процедура добровольной ликвидации не применяется к:" },
      {
        type: "ul",
        items: [
          "Банкам, кредитным бюро, их филиалам и представительствам",
          "Градообразующим коммерческим организациям и приравненным к ним субъектам",
          "Государственным органам, некоммерческим негосударственным организациям (включая их юридически обособленные структурные подразделения) и представительствам международных и иностранных ННО",
          "Коммерческим организациям с признаками несостоятельности по применимому законодательству",
        ],
      },
      { type: "h2", text: "Пошаговая процедура" },
      {
        type: "steps",
        items: [
          {
            title: "Принятие решения о ликвидации",
            text: [
              "В ООО решение о добровольной ликвидации и назначении ликвидатора принимает общее собрание участников по предложению наблюдательного совета, исполнительного органа или участника (Закон № ЗРУ-1137, ст. 31 и 66). Решение принимается большинством голосов, которое установлено законом и уставом. В решении указываются: полное и сокращённое наименование организации, ИНН и почтовый адрес; паспортные данные ликвидатора, его телефон и электронная почта; место и срок приёма требований кредиторов; причина ликвидации и предполагаемый срок ликвидации. Для индивидуального предпринимателя достаточно личного письменного заявления.",
            ],
          },
          {
            title: "Назначение ликвидатора",
            text: [
              "Участники назначают ликвидатора — ликвидационную комиссию или физическое лицо (Гражданский кодекс, ст. 54). Если в уставном фонде ООО есть доля государства, назначается комиссия, в которую входит представитель органа по управлению государственным имуществом. С момента назначения все управленческие полномочия переходят к ликвидатору, он же выступает от имени компании в суде. При создании комиссии решения принимаются большинством голосов; голос председателя является решающим. К полномочиям ликвидатора относятся: проведение ликвидации и защита интересов кредиторов и участников; управление исполнительными документами, по которым компания выступает должником; подписание всех финансовых и операционных документов без доверенности; издание обязательных для всех работников приказов; иные полномочия, предоставленные решением участников.",
            ],
          },
          {
            title: "Передача активов и документации ликвидатору",
            due: "3 рабочих дня",
            text: [
              "В течение трёх рабочих дней с момента назначения органы управления компании обязаны передать ликвидатору по описи все документы, печати и штампы (если они есть) и иное имущество компании.",
            ],
          },
          {
            title: "Уведомление Центра государственных услуг",
            due: "Следующий рабочий день",
            key: true,
            text: [
              "Не позднее рабочего дня, следующего за принятием решения о ликвидации, ликвидатор представляет его копию в Центр государственных услуг лично или онлайн. В течение одного рабочего дня Центр: вносит статус ликвидации в государственный реестр; через систему уведомляет налоговые органы, орган статистики, Бюро принудительного исполнения, регистрирующие органы по недвижимости и транспортным средствам, Министерство финансов, а также газо-, электро- и водоснабжающие организации; и публикует на своём сайте уведомление с указанием наименования организации, ИНН, адреса, даты и номера решения и срока для предъявления требований кредиторами (не менее двух месяцев).",
              "С даты уведомления хозяйственная деятельность приостанавливается, прекращается начисление земельного налога, налога на имущество, налога за пользование водными ресурсами и пеней по всем налогам и сборам. Начислять дивиденды из чистой прибыли и вносить изменения в учредительные документы запрещено, сделки по отчуждению имущества совершаются только в порядке, установленном Положением, а все обязательства считаются наступившими.",
              "Кроме того, не позднее трёх рабочих дней после решения ликвидатор направляет в налоговый орган уведомление об остатках маркируемых товаров на балансе компании, если они есть.",
            ],
          },
          {
            title: "Уведомление банков",
            due: "Следующий рабочий день",
            text: [
              "Не позднее рабочего дня, следующего за принятием решения, ликвидатор направляет копию решения о ликвидации и две карточки с образцами подписей/печатей в банк, ведущий основной счёт, и в любой банк, в котором размещены валютные средства. Одновременно ликвидатор поручает всем иным банкам, в которых открыты вспомогательные счета, закрыть эти счета и перевести остатки на основной счёт.",
            ],
          },
          {
            title: "Проведение инвентаризации и расчёт налоговых обязательств",
            text: [
              "Ликвидатор принимает меры к прекращению трудовых отношений с работниками, проводит полную инвентаризацию активов и обязательств, составляет реестр непогашенных исполнительных документов, готовит налоговые расчёты за период с начала года до даты уведомления Центра государственных услуг, взыскивает дебиторскую задолженность и письменно уведомляет известных кредиторов о ликвидации.",
            ],
          },
          {
            title: "Проверки налогового органа и Бюро принудительного исполнения",
            due: "До 30 дней",
            text: [
              "В течение 10 дней с момента уведомления Бюро принудительного исполнения проверяет, есть ли у него исполнительные документы, по которым компания выступает должником. Налоговый орган приступает к проверке финансово-хозяйственной деятельности в течение трёх рабочих дней после уведомления; проверка длится не более 30 календарных дней и охватывает период с даты последней проверки (или регистрации) до уведомления о ликвидации, но не более трёх лет. Если проверка не завершена в срок, налоговый долг определяется по расчётам ликвидатора.",
              "Проверка не проводится в случаях, перечисленных выше: нет деятельности с момента регистрации и налоговых долгов; доход от реализации за три года до 10 млрд сум без долгов, с регулярной отчётностью и низким налоговым риском; или средний налоговый риск при наличии заключения организации налоговых консультантов или аудиторской организации.",
            ],
          },
          {
            title: "Утверждение промежуточного ликвидационного баланса",
            text: [
              "По истечении срока для предъявления требований кредиторов ликвидатор с учётом результатов налоговой проверки и реестра исполнительных документов готовит проект промежуточного ликвидационного баланса для утверждения участниками.",
            ],
          },
          {
            title: "Удовлетворение требований кредиторов",
            due: "5 рабочих дней",
            text: [
              "В течение пяти рабочих дней с момента утверждения промежуточного баланса ликвидатор уведомляет всех кредиторов о принятии или отклонении их требований и удовлетворяет их в очерёдности, показанной ниже. Если денежных средств не хватает, ликвидатор привлекает оценщика и продаёт имущество на открытых торгах.",
              "Если выясняется, что удовлетворить требования кредиторов в полном объёме невозможно, ликвидатор обязан обратиться в экономический суд с заявлением о несостоятельности. С момента признания компании банкротом добровольная ликвидация прекращается и дальше действуют правила о несостоятельности.",
            ],
          },
          {
            title: "Утверждение окончательного ликвидационного баланса",
            text: [
              "После расчётов со всеми кредиторами, погашения налогов и распределения оставшихся активов между участниками ликвидатор готовит окончательный ликвидационный баланс. Участники его утверждают, и в течение одного рабочего дня ликвидатор сдаёт его в налоговый орган. Ликвидатор также запрашивает у Бюро принудительного исполнения подтверждение об отсутствии непогашенных исполнительных документов.",
              "При отсутствии налоговой задолженности, дебиторской и кредиторской задолженности по внешнеторговым операциям, имущества, остатков готовой продукции и иных активов налоговый орган в течение одного рабочего дня направляет заключение ликвидатору и через систему в Центр государственных услуг. Бюро принудительного исполнения направляет уведомление об отсутствии непогашенных документов в течение трёх рабочих дней.",
            ],
          },
          {
            title: "Закрытие основного банковского счёта",
            text: [
              "Получив заключение налогового органа и уведомление Бюро принудительного исполнения, ликвидатор обращается в банк о закрытии основного счёта. Банк закрывает его в течение одного рабочего дня и через систему направляет справку о закрытии в Центр государственных услуг. Счёт, на который наложен арест, закрыть нельзя, пока не погашен долг и не снят арест.",
            ],
          },
          {
            title: "Передача документов в архив",
            due: "3 рабочих дня",
            text: [
              "В течение трёх рабочих дней с момента закрытия основного счёта ликвидатор передаёт всю бухгалтерскую и иную документацию компании в государственный или негосударственный архив. Справку о передаче Центр государственных услуг получает сам через Единую национальную архивную информационную систему.",
            ],
          },
          {
            title: "Окончательное обращение в Центр государственных услуг",
            due: "2 рабочих дня",
            key: true,
            text: [
              "Ликвидатор представляет только справку об аннулировании ценных бумаг, если компания их выпускала. В течение двух рабочих дней Центр через систему проверяет, что есть заключение налогового органа, уведомление Бюро, справка о закрытии счёта и сведения о передаче документов в архив, и вносит запись о ликвидации в государственный реестр. Если чего-то не хватает, Центр отказывает во внесении записи. Решение выдаётся ликвидатору в течение одного рабочего дня после его принятия.",
            ],
          },
        ],
        summary: [
          { label: "Вся процедура:", value: "до 6 месяцев" },
          { label: "Срок для требований кредиторов:", value: "не менее 2 месяцев" },
        ],
      },
      { type: "h3", text: "Очерёдность требований кредиторов" },
      {
        type: "priority",
        items: [
          {
            title: "Работники, алименты, авторские вознаграждения и возмещение вреда",
            text: "Требования из трудовых отношений, по взысканию алиментов и выплатам по авторским договорам, а также о возмещении вреда жизни или здоровью, причинённого компанией",
          },
          { title: "Государственный бюджет и целевые фонды", text: "Налоги и другие обязательные платежи" },
          { title: "Все остальные кредиторы", text: "Из оставшихся средств" },
        ],
      },
      {
        type: "p",
        text: "Требования, обеспеченные залогом, удовлетворяются за счёт средств, полученных от продажи заложенного актива. Недостающая сумма покрывается в указанной выше очерёдности.",
      },
      {
        type: "checklist",
        title: "Окончательное обращение: документы",
        meta: "Центр государственных услуг · шаг 13",
        items: [
          {
            text: "Справка об аннулировании выпущенных ценных бумаг",
            note: "Только если компания выпускала ценные бумаги",
          },
          {
            text: "Заключение налогового органа, уведомление Бюро, справка о закрытии счёта",
            note: "Не подаются: поступают в Центр через систему",
          },
          {
            text: "Справка архива",
            note: "Не подаётся: Центр получает её сам",
          },
        ],
      },
      { type: "h3", text: "Если прошло шесть месяцев" },
      {
        type: "p",
        text: "Если окончательное обращение не подано в течение шести месяцев с даты уведомления, добровольная ликвидация прекращается, а закрытые банковские счета восстанавливаются. Льготы перестают действовать: земельный налог, налог на имущество, налог за пользование водными ресурсами и пени за период заморозки взыскиваются в полном объёме. Участники также вправе на любом этапе ликвидации решить возобновить деятельность компании.",
      },
      { type: "h2", text: "Чем может помочь Advizen" },
      {
        type: "p",
        text: "Добровольная ликвидация требует координации с несколькими государственными органами — Центром государственных услуг, налоговой службой, Бюро принудительного исполнения, банками и архивом — в сжатые установленные законом сроки. Advizen помогает компаниям в подготовке решения о ликвидации, назначении ликвидатора, управлении уведомлениями кредиторов, погашении налоговых обязательств и проведении процесса до окончательного снятия с регистрации.",
      },
      { type: "h2", text: "Источники" },
      {
        type: "sources",
        items: [
          { title: "Гражданский кодекс Республики Узбекистан", meta: "ст. 53–56", href: "https://lex.uz/ru/docs/111181" },
          { title: "Закон № ЗРУ-1137 «Об обществах с ограниченной ответственностью»", meta: "21.04.2026, в силе с 22.07.2026, ст. 31, 66", href: "https://lex.uz/ru/docs/8152146" },
          { title: "Указ Президента № УП-5739", meta: "07.06.2019", href: "https://lex.uz/docs/4367644" },
          { title: "Положение о порядке добровольной ликвидации, приложение № 1 к ПКМ № 704", meta: "21.08.2019, с изменениями по 19.11.2026", href: "https://lex.uz/docs/4483862" },
        ],
      },
    ],
    faq: [
      {
        question: "Сколько длится добровольная ликвидация в Узбекистане?",
        answer: "Максимальный срок составляет 6 месяцев с даты получения Центром государственных услуг уведомления о ликвидации. Эти упрощённые сроки введены Указом Президента № УП-5739 от 7 июня 2019 года, который заменил прежнюю более громоздкую процедуру. Если окончательное обращение не подано за 6 месяцев, ликвидация прекращается, а налоги и пени, замороженные на время процедуры, взыскиваются полностью. Упрощённая процедура также отменяет требование о публикации в газете — уведомления о ликвидации теперь размещаются исключительно на официальном сайте Центра государственных услуг.",
      },
      {
        question: "Требуется ли публикация в газете при добровольной ликвидации в Узбекистане?",
        answer: "Нет. Реформа 2019 года отменила требование о публикации в газете. Уведомления о ликвидации теперь размещаются исключительно на официальном сайте Центра государственных услуг. Минимальный срок для предъявления требований кредиторов — 2 месяца с момента размещения на сайте. Налоговая проверка не проводится, если компания с момента регистрации не вела деятельность и не имеет налоговых долгов, или если её доход от реализации за последние три года не превысил 10 млрд сум, долгов нет, отчётность сдаётся регулярно, а налоговый риск низкий.",
      },
      {
        question: "Какова очерёдность удовлетворения требований кредиторов при ликвидации в Узбекистане?",
        answer: "Требования удовлетворяются в следующем порядке: первая очередь — требования работников из трудовых отношений, по взысканию алиментов, выплатам по авторским договорам и требования физических лиц о возмещении вреда жизни или здоровью, причинённого компанией; вторая очередь — платежи в государственный бюджет и государственные целевые фонды; третья очередь — все остальные требования. Залоговые требования удовлетворяются в первую очередь за счёт реализации заложенного актива; недостающая сумма покрывается в указанной очерёдности. Если погасить требования полностью невозможно, ликвидатор обязан подать в экономический суд заявление о несостоятельности.",
      },
      {
        question: "Каковы ключевые шаги для завершения добровольной ликвидации в Узбекистане?",
        answer: "13-шаговая процедура включает: (1) принятие решения о ликвидации общим собранием участников; (2) назначение ликвидатора — ликвидационной комиссии или физического лица; (3) уведомление Центра государственных услуг не позднее следующего рабочего дня — он через систему уведомляет налоговые органы, статистику, Бюро принудительного исполнения и других; (4) уведомление банков; (5) налоговая проверка: начинается в течение 3 рабочих дней, длится до 30 дней и охватывает до 3 лет, если нет оснований для освобождения; (6) удовлетворение требований кредиторов по истечении 2-месячного срока; (7) утверждение промежуточного ликвидационного баланса; (8) утверждение окончательного ликвидационного баланса; (9) получение заключения налогового органа; (10) закрытие основного банковского счёта; (11) передача документов в государственный или негосударственный архив; (12) окончательное обращение в Центр государственных услуг — только справка об аннулировании ценных бумаг, если они были.",
      },
    ],
    howTo: {
      name: "Как провести добровольную ликвидацию компании в Узбекистане",
      description: "13-шаговая процедура добровольной ликвидации субъекта предпринимательства в Узбекистане в соответствии с Указом Президента № УП-5739 от 7 июня 2019 года и Постановлением Кабинета Министров № 704.",
      steps: [
        {
          name: "Принять решение о ликвидации",
          text: "Общее собрание участников большинством голосов, установленным законом и уставом, принимает решение с указанием наименования организации, ИНН, адреса, данных ликвидатора, срока для предъявления требований кредиторов и причины ликвидации.",
        },
        {
          name: "Назначить ликвидатора",
          text: "Все управленческие полномочия переходят к ликвидатору — ликвидационной комиссии или физическому лицу, назначенному участниками. Ликвидатор подписывает все документы без доверенности и издаёт обязательные приказы для работников.",
        },
        {
          name: "Передать активы и документацию ликвидатору",
          text: "В течение трёх рабочих дней с момента назначения органы управления передают ликвидатору по описи все документы, печати и штампы (если они есть) и иное имущество компании.",
        },
        {
          name: "Уведомить Центр государственных услуг",
          text: "Не позднее рабочего дня, следующего за решением, представить его копию в Центр государственных услуг. Центр вносит статус ликвидации в реестр и через систему уведомляет налоговые органы и другие ведомства. Минимальный срок для предъявления требований кредиторами — два месяца. В течение трёх рабочих дней уведомить налоговый орган об остатках маркируемых товаров, если они есть.",
        },
        {
          name: "Уведомить банки",
          text: "Не позднее следующего рабочего дня направить решение и карточки с образцами подписей/печатей в основной банк и банки с валютными средствами. Поручить остальным банкам закрыть вспомогательные счета и перевести остатки на основной счёт.",
        },
        {
          name: "Провести инвентаризацию и рассчитать налоговые обязательства",
          text: "Провести полную инвентаризацию активов и обязательств, составить реестр непогашенных исполнительных документов и подготовить налоговые расчёты с начала года до даты уведомления Центра.",
        },
        {
          name: "Проверки налогового органа и Бюро принудительного исполнения",
          text: "Бюро принудительного исполнения в течение 10 дней проверяет наличие исполнительных документов. Налоговый орган начинает проверку в течение трёх рабочих дней; она длится не более 30 календарных дней и охватывает не более трёх лет. При наличии оснований для освобождения проверка не проводится.",
        },
        {
          name: "Утвердить промежуточный ликвидационный баланс",
          text: "По истечении срока для предъявления требований кредиторов подготовить проект промежуточного ликвидационного баланса и получить его утверждение участниками.",
        },
        {
          name: "Удовлетворить требования кредиторов",
          text: "В течение пяти рабочих дней с момента утверждения промежуточного баланса уведомить всех кредиторов и погасить требования в порядке очерёдности: (1) работники, алименты, авторские вознаграждения и вред жизни и здоровью; (2) государственный бюджет и фонды; (3) все остальные кредиторы. Если погасить требования полностью невозможно, обратиться в экономический суд с заявлением о несостоятельности.",
        },
        {
          name: "Утвердить окончательный ликвидационный баланс",
          text: "После расчётов со всеми кредиторами и распределения активов утвердить окончательный ликвидационный баланс у участников и в течение одного рабочего дня сдать его в налоговый орган. Получить заключение налогового органа и уведомление Бюро принудительного исполнения.",
        },
        {
          name: "Закрыть основной банковский счёт",
          text: "Имея заключение налогового органа и уведомление Бюро принудительного исполнения, обратиться в банк о закрытии основного счёта. Счёт под арестом закрыть нельзя.",
        },
        {
          name: "Передать документы в архив",
          text: "В течение трёх рабочих дней с момента закрытия основного счёта передать всю бухгалтерскую и иную документацию компании в государственный или негосударственный архив.",
        },
        {
          name: "Окончательное обращение в Центр государственных услуг",
          text: "Представить справку об аннулировании ценных бумаг (при наличии). В течение двух рабочих дней Центр через систему проверяет заключение налогового органа, уведомление Бюро, закрытие счёта и передачу документов в архив и вносит запись о ликвидации в государственный реестр.",
        },
      ],
    },
  },
  uz: {
    subtitle: "Prezidentning 2019-yilgi islohoti va 2025–2026-yillardagi oʻzgarishlardan keyin Oʻzbekistondagi tijorat tashkilotlari uchun ixtiyoriy tugatishning soddalashtirilgan tartibi boʻyicha amaliy qoʻllanma.",
    author: "Advizen yuridik amaliyoti",
    readTime: "8 daqiqa oʻqish",
    inShort: {
      figures: [
        {
          value: "PF-5739",
          label: "Ixtiyoriy tugatishni soddalashtirgan 2019-yil 7-iyundagi Prezident Farmoni",
        },
        {
          value: "6 oy",
          label: "Davlat xizmatlari markazi xabarnomani olgan kundan boshlab ixtiyoriy tugatishning eng uzoq muddati",
        },
        {
          value: "30 kun",
          label: "Tugatilayotgan tashkilot soliq tekshiruvining eng uzoq muddati; uch yildan koʻp boʻlmagan davr tekshiriladi",
        },
        { value: "2 oy", label: "Kreditorlar talablarini taqdim etishi uchun eng qisqa muddat" },
      ],
      points: [
        "Oʻzbekistonda ixtiyoriy tugatish uchun gazetada eʼlon berish endi talab qilinmaydi: Davlat xizmatlari markazi eʼlonni oʻz saytida joylashtiradi va soliq, statistika organlari hamda Ijro byurosini avtomatik xabardor qiladi.",
        "Kompaniya roʻyxatdan oʻtgandan beri faoliyat yuritmagan va soliq qarzi boʻlmasa yoki oxirgi uch yildagi realizatsiyadan olingan daromadi oʻn milliard soʻmdan oshmagan, qarzi yoʻq, soliq hisobotlarini muntazam topshiradigan va soliq xavfi past boʻlsa, soliq tekshiruvi oʻtkazilmaydi.",
        "Soddalashtirilgan tartib banklar va kredit byurolari, shahar shakllantiruvchi tijorat tashkilotlari, davlat organlari, notijorat nodavlat tashkilotlari va toʻlovga qobiliyatsizlik belgilari bor tijorat tashkilotlariga qoʻllanilmaydi.",
        "Kreditorlar talablari navbat tartibida qondiriladi: avval xodimlar, aliment, mualliflik toʻlovlari va hayot yoki sogʻliqqa yetkazilgan zarar boʻyicha talablar, soʻng byudjet va davlat maqsadli jamgʻarmalari, keyin qolgan barcha talablar.",
      ],
    },
    content: [
      {
        type: "p",
        text: "Oʻzbekistonda biznes faoliyatini tugatish belgilangan ketma-ketlikdagi majburiy bosqichlardan iborat. 2019-yil 7-iyundagi PF-5739-sonli Prezident Farmoni kuchga kirgandan beri ixtiyoriy tugatish tartibi sezilarli darajada soddalashtirildi: tugatish toʻgʻrisidagi eʼlonni bosma OAVda chop etish endi talab qilinmaydi; butun jarayon Davlat xizmatlari markazining avtomatlashtirilgan tizimi orqali boshqariladi; ixtiyoriy tugatishning umumiy muddati Markaz tugatish toʻgʻrisidagi xabarnomani olgan kundan boshlab olti oydan oshmasligi kerak.",
      },
      { type: "h2", text: "Qonunchilik bazasi" },
      {
        type: "ul",
        items: [
          "Oʻzbekiston Respublikasi Fuqarolik kodeksi, 53–56-moddalar (yuridik shaxsni tugatish, kreditorlar talablarining navbati)",
          "2026-yil 21-apreldagi «Masʼuliyati cheklangan jamiyatlar toʻgʻrisida»gi OʻRQ-1137-son Qonun, 2026-yil 22-iyuldan kuchda; 2001-yil 6-dekabrdagi MChJ toʻgʻrisidagi avvalgi qonun kuchini yoʻqotgan (tugatish toʻgʻrisidagi qaror haqida 31 va 66-moddalar)",
          "2019-yil 7-iyundagi «Tadbirkorlik subyektlarini tugatish tartibini soddalashtirish chora-tadbirlari toʻgʻrisida»gi PF-5739-sonli Prezident Farmoni",
          "Vazirlar Mahkamasining 2019-yil 21-avgustdagi 704-son qarori, 1-ilova «Tadbirkorlik subyektlarini ixtiyoriy tugatish va ularning faoliyatini toʻxtatish tartibi toʻgʻrisida Nizom», 2026-yil noyabrgacha kiritilgan oʻzgarishlar bilan",
        ],
      },
      { type: "h2", text: "2019-yildan buyon asosiy soddalashtirishlar" },
      {
        type: "ul",
        items: [
          "Gazetada chop etish talab qilinmaydi — tugatish toʻgʻrisidagi eʼlonlar Davlat xizmatlari markazining rasmiy veb-saytida joylashtiriladi.",
          "Agar kompaniya roʻyxatdan oʻtgandan beri hech qanday xoʻjalik faoliyati yuritmagan boʻlsa va soliq qarzlari boʻlmasa, soliq tekshiruvi oʻtkazilmaydi.",
          "2025-yil noyabridagi oʻzgarishlardan buyon kompaniyaning oxirgi uch yilda tovarlar (xizmatlar) realizatsiyasidan olgan jami daromadi oʻn milliard soʻmdan oshmagan, byudjet va kreditorlar oldida qarzi yoʻq, soliq hisobotlarini muntazam topshirayotgan va «xavfni tahlil qilish» tizimi boʻyicha soliq xavfi past boʻlsa ham tekshiruv oʻtkazilmaydi. Soliq xavfi oʻrta va oxirgi uch yildagi yillik aylanmasi oʻn milliard soʻmdan oshmagan boʻlsa, tekshiruv oʻrniga soliq maslahatchilari tashkiloti yoki auditorlik tashkilotining soliqlar boʻyicha xulosasi taqdim etiladi.",
          "Tugatilayotgan tashkilotning soliq tekshiruvlari maksimal uch yilni qamrab oladi.",
          "Tugatish maʼlumotlari yagona avtomatlashtirilgan biznes roʻyxatga olish tizimi orqali qayta ishlanadi.",
          "Maksimal tugatish muddati: xabardor qilish kunidan boshlab olti oy.",
        ],
      },
      { type: "h2", text: "Qoʻllanish doirasi — tartib kimga nisbatan qoʻllanilmaydi" },
      {
        type: "p",
        text: "Soddalashtirilgan ixtiyoriy tugatish tartibi quyidagilarga nisbatan qoʻllanilmaydi:",
      },
      {
        type: "ul",
        items: [
          "Banklar, kredit byurolari va ularning filiallari hamda vakolatxonalari",
          "Shahar shakllantiruvchi tijorat tashkilotlari va ularga tenglashtirilgan subyektlar",
          "Davlat organlari, notijorat nodavlat tashkilotlari (jumladan, ularning huquqiy jihatdan ajratilgan tarkibiy boʻlinmalari) va xalqaro hamda xorijiy NNTlarning vakolatxonalari",
          "Amaldagi qonunchilikka muvofiq toʻlovga qobiliyatsizlik belgilariga ega tijorat tashkilotlari",
        ],
      },
      { type: "h2", text: "Bosqichma-bosqich tartib" },
      {
        type: "steps",
        items: [
          {
            title: "Tugatish toʻgʻrisida qaror qabul qilish",
            text: [
              "MChJda ixtiyoriy tugatish va tugatuvchini tayinlash toʻgʻrisidagi qarorni kuzatuv kengashi, ijroiya organi yoki ishtirokchining taklifiga koʻra ishtirokchilarning umumiy yigʻilishi qabul qiladi (OʻRQ-1137-son Qonun, 31 va 66-moddalar). Qaror qonun va ustavda belgilangan koʻpchilik ovoz bilan qabul qilinadi. Qarorda quyidagilar koʻrsatilishi shart: tashkilotning toʻliq va qisqa nomi, STIR va pochta manzili; tugatuvchining pasport maʼlumotlari, telefon raqami va elektron pochtasi; kreditorlar talablarini qabul qilish joyi va muddati; tugatish sababi va moʻljallanayotgan tugatish muddati. Yakka tartibdagi tadbirkor uchun shaxsiy yozma ariza yetarli.",
            ],
          },
          {
            title: "Tugatuvchini tayinlash",
            text: [
              "Ishtirokchilar tugatuvchini — tugatish komissiyasini yoki jismoniy shaxsni tayinlaydi (Fuqarolik kodeksi, 54-modda). MChJ ustav fondida davlat ulushi boʻlsa, tarkibiga davlat mulkini boshqarish organi vakili kiritilgan komissiya tayinlanadi. Tayinlangan paytdan boshlab barcha boshqaruv vakolatlari tugatuvchiga oʻtadi, u sudda ham kompaniya nomidan ish yuritadi. Komissiya tashkil etilgan taqdirda qarorlar koʻpchilik ovoz bilan qabul qilinadi; raisning ovozi hal qiluvchi hisoblanadi. Tugatuvchining vakolatlari quyidagilarni oʻz ichiga oladi: tugatishni amalga oshirish va kreditorlar hamda ishtirokchilar manfaatlarini himoya qilish; kompaniya qarzdor boʻlgan ijro hujjatlarini boshqarish; barcha moliyaviy va operatsion hujjatlarni ishonchnomasiz imzolash; barcha xodimlar uchun majburiy boʻlgan buyruqlarni chiqarish; ishtirokchilar qarori bilan berilgan boshqa vakolatlar.",
            ],
          },
          {
            title: "Aktivlar va hujjatlarni tugatuvchiga topshirish",
            due: "3 ish kuni",
            text: [
              "Tayinlangan paytdan boshlab uch ish kuni ichida kompaniyaning boshqaruv organlari tugatuvchiga roʻyxat asosida barcha hujjatlarni, muhr va shtamplarni (agar mavjud boʻlsa) va boshqa kompaniya mulkini topshirishi shart.",
            ],
          },
          {
            title: "Davlat xizmatlari markazini xabardor qilish",
            due: "Keyingi ish kuni",
            key: true,
            text: [
              "Tugatish toʻgʻrisidagi qaror qabul qilinganidan keyingi ish kunidan kechiktirmay tugatuvchi uning nusxasini Davlat xizmatlari markaziga shaxsan yoki onlayn taqdim etadi. Markaz bir ish kuni ichida: tugatish maqomini davlat reyestriga kiritadi; tizim orqali soliq organlarini, statistika organini, Ijro byurosini, koʻchmas mulk va transport vositalarini roʻyxatga oluvchi organlarni, Moliya vazirligini hamda gaz, elektr va suv taʼminoti tashkilotlarini xabardor qiladi; oʻz saytida tashkilot nomini, STIRni, manzilni, qaror sanasi va raqamini hamda kreditorlar talablarini taqdim etish muddatini (kamida ikki oy) koʻrsatuvchi eʼlonni joylashtiradi.",
              "Xabardor qilish sanasidan boshlab xoʻjalik faoliyati toʻxtatiladi, yer soligʻi, mol-mulk soligʻi, suv resurslaridan foydalanganlik uchun soliq hamda barcha soliqlar va yigʻimlar boʻyicha penyalarni hisoblash toʻxtatiladi. Sof foydadan dividendlar hisoblash va taʼsis hujjatlariga oʻzgartirish kiritish taqiqlanadi, mol-mulkni begonalashtirish bitimlari faqat Nizomda belgilangan tartibda amalga oshiriladi, barcha majburiyatlarni bajarish muddati boshlangan hisoblanadi.",
              "Bundan tashqari, qarordan keyin uch ish kunidan kechiktirmay tugatuvchi soliq organiga balansdagi markirovkalanadigan tovarlar qoldiqlari toʻgʻrisida xabarnoma yuboradi (agar ular mavjud boʻlsa).",
            ],
          },
          {
            title: "Banklarni xabardor qilish",
            due: "Keyingi ish kuni",
            text: [
              "Qaror qabul qilinganidan keyingi ish kunidan kechiktirmay tugatuvchi tugatish toʻgʻrisidagi qaror nusxasini va imzo/muhr namunalari bilan ikki kartochkani asosiy hisobvaraqni yurituvchi bankka va xorijiy valyuta mablagʻlarini saqlovchi har qanday bankka joʻnatadi. Bir vaqtning oʻzida tugatuvchi qoʻshimcha hisobvaraqlarga ega boʻlgan barcha boshqa banklarga bu hisobvaraqlarni yopish va qoldiqlarni asosiy hisobvaraqqa oʻtkazishni topshiradi.",
            ],
          },
          {
            title: "Inventarizatsiya oʻtkazish va soliq majburiyatlarini hisoblash",
            text: [
              "Tugatuvchi xodimlar bilan mehnat munosabatlarini toʻxtatish choralarini koʻradi, aktivlar va majburiyatlarning toʻliq inventarizatsiyasini oʻtkazadi, bajarilmagan ijro hujjatlari reyestrini tuzadi, yil boshidan Davlat xizmatlari markazini xabardor qilish sanasigacha boʻlgan davr uchun soliq hisob-kitoblarini tayyorlaydi, debitorlik qarzlarini undiradi va maʼlum kreditorlarni tugatish haqida yozma xabardor qiladi.",
            ],
          },
          {
            title: "Soliq organi va Ijro byurosi tekshiruvlari",
            due: "30 kungacha",
            text: [
              "Xabarnoma olingan kundan boshlab oʻn kundan kechiktirmay Ijro byurosi tugatilayotgan kompaniya qarzdor boʻlgan ijro hujjatlari mavjudligini aniqlaydi. Soliq organi xabardor qilingan kundan boshlab uch ish kuni ichida moliya-xoʻjalik faoliyatini tekshirishga kirishadi; tekshiruv oʻttiz kalendar kundan oshmasligi kerak va soʻnggi tekshiruv (yoki roʻyxatdan oʻtish) sanasidan tugatish toʻgʻrisidagi xabarnoma sanasigacha, lekin uch yildan koʻp boʻlmagan davrni qamrab oladi. Tekshiruv muddatida tugallanmasa, soliq qarzi tugatuvchi taqdim etgan hisob-kitoblar asosida aniqlanadi.",
              "Yuqorida sanab oʻtilgan hollarda tekshiruv oʻtkazilmaydi: roʻyxatdan oʻtgandan beri faoliyat yoʻq va soliq qarzi yoʻq; uch yildagi realizatsiya daromadi oʻn milliard soʻmgacha, qarz yoʻq, hisobotlar muntazam va soliq xavfi past; yoki soliq xavfi oʻrta va soliq maslahatchilari tashkiloti yoki auditorlik tashkilotining xulosasi mavjud.",
            ],
          },
          {
            title: "Oraliq tugatish balansini tasdiqlash",
            text: [
              "Kreditorlar talablarini taqdim etish muddati tugagandan soʻng tugatuvchi soliq tekshiruvi natijalari va ijro hujjatlari reyestrini hisobga olib, ishtirokchilar tomonidan tasdiqlash uchun oraliq tugatish balansi loyihasini tayyorlaydi.",
            ],
          },
          {
            title: "Kreditorlar talablarini qondirish",
            due: "5 ish kuni",
            text: [
              "Oraliq balans tasdiqlanganidan boshlab besh ish kuni ichida tugatuvchi barcha kreditorlarni ularning talablari qabul qilinganligi yoki rad etilganligi haqida xabardor qiladi va ularni quyida koʻrsatilgan navbatda qondiradi. Pul mablagʻlari yetarli boʻlmasa, tugatuvchi baholovchi tashkilotni jalb qiladi va mol-mulkni ochiq savdolarda sotadi.",
              "Kreditorlar talablarini toʻliq qondirish mumkin emasligi aniqlansa, tugatuvchi toʻlovga qobiliyatsizlik toʻgʻrisida ish qoʻzgʻatish haqidagi ariza bilan iqtisodiy sudga murojaat qilishi shart. Kompaniya bankrot deb topilgan paytdan boshlab ixtiyoriy tugatish toʻxtatiladi va toʻlovga qobiliyatsizlik toʻgʻrisidagi qoidalar qoʻllaniladi.",
            ],
          },
          {
            title: "Yakuniy tugatish balansini tasdiqlash",
            text: [
              "Barcha kreditorlar bilan hisob-kitob qilingach, soliqlar toʻlangach va qolgan aktivlar ishtirokchilar oʻrtasida taqsimlangach, tugatuvchi yakuniy tugatish balansini tayyorlaydi. Ishtirokchilar uni tasdiqlaydi va tugatuvchi bir ish kuni ichida uni soliq organiga topshiradi. Tugatuvchi shuningdek Ijro byurosidan bajarilmagan ijro hujjatlari yoʻqligi haqida tasdiq soʻraydi.",
              "Soliq qarzi, tashqi savdo operatsiyalari boʻyicha debitorlik va kreditorlik qarzi, mol-mulk, tayyor mahsulot qoldiqlari va boshqa aktivlar boʻlmagan taqdirda soliq organi bir ish kuni ichida xulosani tugatuvchiga va tizim orqali Davlat xizmatlari markaziga yuboradi. Ijro byurosi bajarilmagan hujjatlar yoʻqligi haqidagi xabarnomani uch ish kuni ichida yuboradi.",
            ],
          },
          {
            title: "Asosiy bank hisobvaragʻini yopish",
            text: [
              "Soliq organining xulosasi va Ijro byurosining xabarnomasi olingach, tugatuvchi asosiy hisobvaraqni yopish uchun bankka murojaat qiladi. Bank uni bir ish kuni ichida yopadi va yopilganlik toʻgʻrisidagi maʼlumotnomani tizim orqali Davlat xizmatlari markaziga yuboradi. Xatlangan hisobvaraqni qarz toʻlanib, xatlov bekor qilinmaguncha yopish mumkin emas.",
            ],
          },
          {
            title: "Hujjatlarni arxivga topshirish",
            due: "3 ish kuni",
            text: [
              "Asosiy hisobvaraq yopilgan kundan boshlab uch ish kuni ichida tugatuvchi barcha buxgalteriya va boshqa kompaniya hujjatlarini davlat yoki nodavlat arxiviga topshiradi. Topshirilganlik toʻgʻrisidagi maʼlumotnomani Davlat xizmatlari markazi Yagona milliy arxiv axborot tizimi orqali mustaqil oladi.",
            ],
          },
          {
            title: "Davlat xizmatlari markaziga yakuniy murojaat",
            due: "2 ish kuni",
            key: true,
            text: [
              "Tugatuvchi faqat qimmatli qogʻozlarni bekor qilish toʻgʻrisidagi maʼlumotnomani taqdim etadi (agar kompaniya ularni chiqargan boʻlsa). Markaz ikki ish kuni ichida soliq organi xulosasi, Ijro byurosi xabarnomasi, hisobvaraq yopilgani va hujjatlar arxivga topshirilganini tizim orqali tekshiradi va tugatish toʻgʻrisidagi yozuvni davlat reyestriga kiritadi. Biror maʼlumot yetishmasa, Markaz yozuv kiritishni rad etadi. Qaror tugatuvchiga uni qabul qilingan kundan keyin bir ish kuni ichida beriladi.",
            ],
          },
        ],
        summary: [
          { label: "Butun jarayon:", value: "6 oygacha" },
          { label: "Kreditorlar talablari muddati:", value: "kamida 2 oy" },
        ],
      },
      { type: "h3", text: "Kreditorlar talablarining navbati" },
      {
        type: "priority",
        items: [
          {
            title: "Xodimlar, aliment, mualliflik toʻlovlari va zararni qoplash",
            text: "Mehnat munosabatlaridan kelib chiqadigan, aliment undirish va mualliflik shartnomalari boʻyicha toʻlovlarga doir talablar hamda kompaniya tomonidan hayot yoki sogʻliqqa yetkazilgan zararni qoplash talablari",
          },
          {
            title: "Davlat byudjeti va maqsadli jamgʻarmalar",
            text: "Soliqlar va boshqa majburiy toʻlovlar",
          },
          { title: "Barcha qolgan kreditorlar", text: "Qolgan mablagʻlar hisobidan" },
        ],
      },
      {
        type: "p",
        text: "Garov bilan taʼminlangan talablar garovga qoʻyilgan aktivni sotishdan tushgan mablagʻ hisobidan qondiriladi. Yetishmayotgan summa yuqorida koʻrsatilgan navbatda qoplanadi.",
      },
      {
        type: "checklist",
        title: "Yakuniy murojaat: hujjatlar",
        meta: "Davlat xizmatlari markazi · 13-bosqich",
        items: [
          {
            text: "Chiqarilgan qimmatli qogʻozlarni bekor qilish toʻgʻrisidagi maʼlumotnoma",
            note: "Faqat kompaniya qimmatli qogʻozlar chiqargan boʻlsa",
          },
          {
            text: "Soliq organi xulosasi, Ijro byurosi xabarnomasi, hisobvaraq yopilganligi haqidagi maʼlumotnoma",
            note: "Topshirilmaydi: Markazga tizim orqali keladi",
          },
          {
            text: "Arxiv maʼlumotnomasi",
            note: "Topshirilmaydi: Markaz uni oʻzi oladi",
          },
        ],
      },
      { type: "h3", text: "Olti oy oʻtib ketsa" },
      {
        type: "p",
        text: "Yakuniy murojaat xabardor qilingan kundan boshlab olti oy ichida topshirilmasa, ixtiyoriy tugatish toʻxtatiladi va yopilgan bank hisobvaraqlari qayta tiklanadi. Imtiyozlar qoʻllanilmaydi: yer soligʻi, mol-mulk soligʻi, suv resurslaridan foydalanganlik uchun soliq va penyalar toʻxtatib qoʻyilgan davr uchun toʻliq undiriladi. Ishtirokchilar tugatishning istalgan bosqichida kompaniya faoliyatini tiklash toʻgʻrisida qaror qabul qilishi ham mumkin.",
      },
      { type: "h2", text: "Advizen qanday yordam bera oladi" },
      {
        type: "p",
        text: "Ixtiyoriy tugatish bir nechta davlat organlari — Davlat xizmatlari markazi, soliq xizmati, Ijro byurosi, banklar va arxiv — bilan qonunda belgilangan qisqa muddatlar ichida muvofiqlashtirishni talab qiladi. Advizen kompaniyalarga tugatish toʻgʻrisidagi qarorni tayyorlash, tugatuvchini tayinlash, kreditorlarni xabardor qilishni boshqarish, soliq majburiyatlarini hal etish va jarayonni yakuniy roʻyxatdan chiqarishgacha olib borishda yordam beradi.",
      },
      { type: "h2", text: "Manbalar" },
      {
        type: "sources",
        items: [
          { title: "Oʻzbekiston Respublikasi Fuqarolik kodeksi", meta: "53–56-moddalar", href: "https://lex.uz/docs/111181" },
          { title: "«Masʼuliyati cheklangan jamiyatlar toʻgʻrisida»gi OʻRQ-1137-son Qonun", meta: "21.04.2026, 22.07.2026 dan kuchda, 31, 66-moddalar", href: "https://lex.uz/docs/8152146" },
          { title: "PF-5739-sonli Prezident Farmoni", meta: "07.06.2019", href: "https://lex.uz/docs/4367644" },
          { title: "Ixtiyoriy tugatish tartibi toʻgʻrisidagi Nizom, VM 704-son qaroriga 1-ilova", meta: "21.08.2019, 19.11.2026 gacha oʻzgarishlar bilan", href: "https://lex.uz/docs/4483862" },
        ],
      },
    ],
    faq: [
      {
        question: "Oʻzbekistonda ixtiyoriy tugatish qancha vaqt oladi?",
        answer: "Maksimal muddat — Davlat xizmatlari markazi tugatish toʻgʻrisidagi xabarnomani olgan kundan boshlab 6 oy. Bu soddalashtirilgan muddat 2019-yil 7-iyundagi PF-5739-sonli Prezident Farmoni bilan kiritilgan va oldingi murakkabroq tartibni almashtirdi. Yakuniy murojaat 6 oy ichida topshirilmasa, tugatish toʻxtatiladi, jarayon davomida toʻxtatib qoʻyilgan soliqlar va penyalar esa toʻliq undiriladi. Soddalashtirilgan tartib gazetada eʼlon chop etish talabini ham bekor qildi — tugatish toʻgʻrisidagi eʼlonlar endi faqat Davlat xizmatlari markazining rasmiy veb-saytida joylashtiriladi.",
      },
      {
        question: "Oʻzbekistonda ixtiyoriy tugatish uchun gazetada eʼlon chop etish talab etiladimi?",
        answer: "Yoʻq. 2019-yilgi islohot gazetada eʼlon chop etish talabini bekor qildi. Tugatish toʻgʻrisidagi eʼlonlar endi faqat Davlat xizmatlari markazining rasmiy veb-saytida joylashtiriladi. Kreditorlar talablarini taqdim etishning minimal muddati veb-saytda joylashtirilgan kundan boshlab 2 oyni tashkil etadi. Kompaniya roʻyxatdan oʻtgandan beri faoliyat yuritmagan va soliq qarzi boʻlmasa yoki oxirgi uch yildagi realizatsiya daromadi oʻn milliard soʻmdan oshmagan, qarzi yoʻq, hisobotlarini muntazam topshiradigan va soliq xavfi past boʻlsa, soliq tekshiruvi oʻtkazilmaydi.",
      },
      {
        question: "Oʻzbekistonda tugatish jarayonida kreditorlar talablarini qondirish navbati qanday?",
        answer: "Talablar quyidagi navbatda qondiriladi: birinchi navbat — mehnat munosabatlaridan kelib chiqadigan xodimlar talablari, aliment undirish va mualliflik shartnomalari boʻyicha toʻlovlarga doir talablar hamda kompaniya tomonidan jismoniy shaxslarning hayotiga yoki sogʻligʻiga yetkazilgan zararni qoplash boʻyicha talablar; ikkinchi navbat — davlat byudjetiga va davlat maqsadli jamgʻarmalariga toʻlovlar; uchinchi navbat — barcha qolgan talablar. Garov bilan taʼminlangan talablar birinchi navbatda garovga qoʻyilgan aktivni sotishdan tushgan mablagʻ hisobidan qondiriladi; yetishmayotgan summa yuqoridagi navbatda qoplanadi. Talablarni toʻliq qondirish mumkin boʻlmasa, tugatuvchi iqtisodiy sudga toʻlovga qobiliyatsizlik toʻgʻrisida ariza berishi shart.",
      },
      {
        question: "Oʻzbekistonda ixtiyoriy tugatishni yakunlash uchun asosiy bosqichlar qanday?",
        answer: "13 bosqichli tartib quyidagilarni oʻz ichiga oladi: (1) ishtirokchilar umumiy yigʻilishi tomonidan tugatish toʻgʻrisida qaror qabul qilish; (2) tugatuvchini — tugatish komissiyasini yoki jismoniy shaxsni tayinlash; (3) Davlat xizmatlari markazini keyingi ish kunidan kechiktirmay xabardor qilish — u tizim orqali soliq organlari, statistika, Ijro byurosi va boshqalarni xabardor qiladi; (4) banklarni xabardor qilish; (5) soliq tekshiruvi: uch ish kuni ichida boshlanadi, 30 kungacha davom etadi va 3 yilgacha boʻlgan davrni qamraydi, agar ozod qilish asoslari boʻlmasa; (6) 2 oylik eʼlon muddati tugagandan soʻng kreditorlar talablarini qondirish; (7) oraliq tugatish balansini tasdiqlash; (8) yakuniy tugatish balansini tasdiqlash; (9) soliq organi xulosasini olish; (10) asosiy bank hisobvaragʻini yopish; (11) hujjatlarni davlat yoki nodavlat arxiviga topshirish; (12) Davlat xizmatlari markaziga yakuniy murojaat — faqat qimmatli qogʻozlarni bekor qilish toʻgʻrisidagi maʼlumotnoma (agar mavjud boʻlsa).",
      },
    ],
    howTo: {
      name: "Oʻzbekistonda kompaniyani ixtiyoriy tugatish tartibi",
      description: "2019-yil 7-iyundagi PF-5739-sonli Prezident Farmoni va Vazirlar Mahkamasining 704-son qaroriga muvofiq Oʻzbekistonda tadbirkorlik subyektini ixtiyoriy tugatishning 13 bosqichli tartibi.",
      steps: [
        {
          name: "Tugatish toʻgʻrisida qaror qabul qilish",
          text: "Ishtirokchilarning umumiy yigʻilishi qonun va ustavda belgilangan koʻpchilik ovoz bilan tashkilot nomi, STIR, manzili, tugatuvchi maʼlumotlari, kreditorlar talablarini qabul qilish muddati va tugatish sababini koʻrsatuvchi qaror qabul qiladi.",
        },
        {
          name: "Tugatuvchini tayinlash",
          text: "Barcha boshqaruv vakolatlari tugatuvchiga — ishtirokchilar tayinlagan tugatish komissiyasi yoki jismoniy shaxsga oʻtadi. Tugatuvchi barcha hujjatlarni ishonchnomasiz imzolaydi va xodimlar uchun majburiy buyruqlar chiqaradi.",
        },
        {
          name: "Aktivlar va hujjatlarni tugatuvchiga topshirish",
          text: "Tayinlangan paytdan boshlab uch ish kuni ichida boshqaruv organlari roʻyxat asosida barcha hujjatlar, muhr va shtamplar (agar mavjud boʻlsa) va kompaniya mulkini tugatuvchiga topshiradi.",
        },
        {
          name: "Davlat xizmatlari markazini xabardor qilish",
          text: "Qarordan keyingi ish kunidan kechiktirmay nusxasini Davlat xizmatlari markaziga topshirish. Markaz tugatish maqomini reyestrga kiritadi va tizim orqali soliq organlari va boshqa idoralarni xabardor qiladi. Kreditorlar kamida ikki oy davomida talablarini taqdim etishi mumkin. Uch ish kuni ichida soliq organini markirovkalanadigan tovarlar qoldiqlari haqida xabardor qilish (agar mavjud boʻlsa).",
        },
        {
          name: "Banklarni xabardor qilish",
          text: "Keyingi ish kunidan kechiktirmay tugatish qarorini va imzo/muhr namunalari kartochkalarini asosiy hisobvaraq bankiga va valyuta mablagʻlari saqlanadigan banklarga yuborish. Qolgan banklarga qoʻshimcha hisobvaraqlarni yopish va qoldiqlarni asosiy hisobvaraqqa oʻtkazishni topshirish.",
        },
        {
          name: "Inventarizatsiya oʻtkazish va soliq majburiyatlarini hisoblash",
          text: "Aktivlar va majburiyatlarning toʻliq inventarizatsiyasini oʻtkazish, bajarilmagan ijro hujjatlari reyestrini tuzish va yil boshidan Markaz xabardor qilingan sanagacha boʻlgan davr uchun soliq hisob-kitoblarini tayyorlash.",
        },
        {
          name: "Soliq organi va Ijro byurosi tekshiruvlari",
          text: "Ijro byurosi oʻn kun ichida ijro hujjatlari mavjudligini aniqlaydi. Soliq organi uch ish kuni ichida tekshiruvni boshlaydi; u oʻttiz kalendar kundan oshmaydi va uch yilgacha boʻlgan davrni qamraydi. Ozod qilish asoslari boʻlsa, tekshiruv oʻtkazilmaydi.",
        },
        {
          name: "Oraliq tugatish balansini tasdiqlash",
          text: "Kreditorlar talablarini taqdim etish muddati tugagandan soʻng oraliq tugatish balansi loyihasini tayyorlab, ishtirokchilar tomonidan tasdiqlatish.",
        },
        {
          name: "Kreditorlar talablarini qondirish",
          text: "Oraliq balans tasdiqlanganidan boshlab besh ish kuni ichida barcha kreditorlarni xabardor qilish va talablarni navbatda qondirish: (1) xodimlar, aliment, mualliflik toʻlovlari va hayot yoki sogʻliqqa yetkazilgan zarar; (2) davlat byudjeti va jamgʻarmalari; (3) barcha qolgan kreditorlar. Talablarni toʻliq qondirish mumkin boʻlmasa, iqtisodiy sudga toʻlovga qobiliyatsizlik toʻgʻrisida ariza berish.",
        },
        {
          name: "Yakuniy tugatish balansini tasdiqlash",
          text: "Barcha kreditorlar bilan hisob-kitob qilib, aktivlarni taqsimlashdan soʻng yakuniy tugatish balansini ishtirokchilar tomonidan tasdiqlatish va bir ish kuni ichida soliq organiga topshirish. Soliq organi xulosasi va Ijro byurosi xabarnomasini olish.",
        },
        {
          name: "Asosiy bank hisobvaragʻini yopish",
          text: "Soliq organi xulosasi va Ijro byurosi xabarnomasi olingach, asosiy bank hisobvaragʻini yopish uchun bankka murojaat qilish. Xatlangan hisobvaraqni yopib boʻlmaydi.",
        },
        {
          name: "Hujjatlarni arxivga topshirish",
          text: "Asosiy hisobvaraq yopilgan kundan boshlab uch ish kuni ichida barcha buxgalteriya va kompaniya hujjatlarini davlat yoki nodavlat arxiviga topshirish.",
        },
        {
          name: "Davlat xizmatlari markaziga yakuniy murojaat",
          text: "Qimmatli qogʻozlarni bekor qilish toʻgʻrisidagi maʼlumotnomani (mavjud boʻlsa) topshirish. Markaz ikki ish kuni ichida soliq organi xulosasi, Ijro byurosi xabarnomasi, hisobvaraq yopilgani va arxivga topshirilganini tizim orqali tekshirib, davlat reyestriga tugatish yozuvini kiritadi.",
        },
      ],
    },
  },
};

export default article;
