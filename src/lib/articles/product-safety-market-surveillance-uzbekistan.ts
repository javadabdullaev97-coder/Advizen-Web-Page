import type { LocalizedArticle } from "../publications";

/* Written from the official Uzbek texts on lex.uz (scans, read in full on 22.12.2026):
   Law No. ZRU-1207 of 18.12.2026 "On General Product Safety" (lex.uz 8673278),
   Law No. ZRU-1208 of 18.12.2026 "On Market Surveillance" (lex.uz 8673283),
   Law No. ZRU-1209 of 18.12.2026 amending laws on technical regulation, standardization, accreditation and metrology (lex.uz 8673288).
   ZRU-1207 and ZRU-1208 take effect 12 months after publication (20.12.2027), ZRU-1209 six months after (20.06.2027).
   USD equivalents: BCV 440,000 UZS, CBU rate 12,071.14 on 22.12.2026. */

const en: LocalizedArticle = {
  subtitle:
    "Two new laws signed on 18 December 2026 set out who answers for the safety of goods sold in Uzbekistan and how the state will check them on the market. They take effect on 20 December 2027.",
  author: "Advizen Legal Practice",
  inShort: {
    figures: [
      { value: "20.12.2027", label: "Laws No. ZRU-1207 and ZRU-1208 take effect" },
      { value: "10 years", label: "Manufacturers and importers keep the technical documentation" },
      { value: "2 working days", label: "For a marketplace to take down a dangerous product after an official order" },
      { value: "15 working days", label: "To withdraw or recall a product after a regulator's decision" },
    ],
    points: [
      "The laws cover non-food products, including software and digital goods, whether new, used, repaired or sold online.",
      "The Law on Technical Regulation (ZRU-819) is repealed on 20 December 2027. Technical regulations move into the new product safety law.",
      "A company is fined for ignoring a regulator's decision: 100–150 BCV (about $3,600–5,500), or 300–600 BCV (about $11,000–22,000) if the product poses a serious risk.",
      "From 20 June to 20 December 2027 a transitional regime applies, with fines of 30–100% of the value of non-compliant goods sold.",
    ],
  },
  content: [
    {
      type: "p",
      text: "On 18 December 2026 the President signed two laws: No. ZRU-1207 \"On General Product Safety\" and No. ZRU-1208 \"On Market Surveillance\". The first says what a business must do before it sells a product. The second says how the state checks goods that are already on sale and what happens if they are dangerous.",
    },
    {
      type: "p",
      text: "Both laws take effect on 20 December 2027. A foreign manufacturer that sells in Uzbekistan through an importer, a distributor or a marketplace has a year to prepare its documents, labels in Uzbek, online listings and supply contracts.",
    },
    {
      type: "p",
      text: "So far the laws are published only in Uzbek. This article is based on the official texts.",
    },

    { type: "h2", text: "Three laws, two dates" },
    {
      type: "table",
      head: ["Law", "What it does", "In force from"],
      rows: [
        {
          cells: [
            "ZRU-1209",
            "Amends the laws on technical regulation, standardization, accreditation and metrology",
            "20.06.2027",
          ],
        },
        {
          cells: [
            "ZRU-1207 \"On General Product Safety\"",
            "Safety requirements, duties of manufacturers, importers, distributors and marketplaces, technical regulations. Repeals the Law on Technical Regulation",
            "20.12.2027",
          ],
          highlight: true,
        },
        {
          cells: [
            "ZRU-1208 \"On Market Surveillance\"",
            "Control purchases, testing, withdrawal and recall, fines",
            "20.12.2027",
          ],
          highlight: true,
        },
      ],
    },
    {
      type: "p",
      text: "Between June and December 2027 a transitional regime applies under the amended Law on Technical Regulation. It is covered in its own section below.",
    },

    { type: "h2", text: "Which products are covered" },
    {
      type: "p",
      text: "ZRU-1207 covers new, used, repaired and refurbished products, however they are sold, including through e-commerce (Art. 2). A product means a physical object or software (Art. 4). ZRU-1208 covers non-food products, including digital goods, once they are on the market (Art. 2).",
    },
    {
      type: "p",
      text: "Both laws exclude food and feed, live animals and plants, medicines and veterinary drugs, narcotics, nuclear materials, military goods, antiques, works of art and products that must be repaired before sale. ZRU-1208 also excludes works and services, alcohol and tobacco, and handicrafts. The lists differ, so check each product against both laws.",
    },
    {
      type: "p",
      text: "Where another law sets special safety rules for a product, ZRU-1207 still applies to the risks those rules do not cover (Art. 2).",
    },

    { type: "h2", text: "When a product counts as safe" },
    {
      type: "p",
      text: "A product is safe if it meets the technical regulations and safety laws, does not threaten public interests, and carries no risk, or only an acceptable minimal one, in normal and reasonably foreseeable use (Art. 6). Any other product is dangerous.",
    },
    {
      type: "p",
      text: "The assessment looks at eight aspects (Art. 7). Besides design, composition, packaging and instructions, these include:",
    },
    {
      type: "ul",
      items: [
        "Effects on other products used together with it",
        "Users at risk: children, pregnant women, nursing mothers, persons with disabilities and the elderly",
        "The risk that the product is mistaken for food or used by children",
        "Learning and predictive functions",
        "Cybersecurity, where an outside attack could affect safety",
      ],
    },
    {
      type: "p",
      text: "A product that meets the standards on a list published by the Uzbek Agency for Technical Regulation is presumed safe (Art. 8).",
    },

    { type: "h2", text: "Manufacturer" },
    {
      type: "checklist",
      title: "Before a product goes on sale",
      meta: "ZRU-1207, Art. 11",
      items: [
        { text: "Internal risk analysis" },
        {
          text: "Technical documentation: description, risks and how they are reduced, test results, standards applied",
          note: "Kept for 10 years from placing on the market",
        },
        { text: "Type, batch or serial number on the product", note: "Or on the label, packaging or accompanying documents" },
        { text: "Name or trademark, postal address, phone and e-mail of the manufacturer" },
        {
          text: "Instructions and safety information in the state language",
          note: "Not needed if the product is safe to use without them",
        },
        { text: "Public complaint channels that people with disabilities can use" },
        { text: "Internal register of accidents, complaints and recalls", note: "Each entry kept for 5 years" },
      ],
    },
    {
      type: "p",
      text: "If a manufacturer finds that its product is dangerous, it must act immediately: withdraw or recall it, tell consumers and tell the regulators, stating the risks and the quantity on the market (Art. 11).",
    },
    {
      type: "p",
      text: "A manufacturer can act through an authorised representative: an Uzbek resident appointed by written power of attorney. The representative keeps the documentation for 10 years and provides it in the state language on request (Art. 12).",
    },

    { type: "h2", text: "Importer and distributor" },
    {
      type: "p",
      text: "Before placing a product on the market, the importer checks that it is safe and that the manufacturer has done the risk analysis, documentation and marking. If the importer has doubts, it holds the product back until it complies (Art. 13).",
    },
    {
      type: "ul",
      items: [
        "Keeps copies of the technical documentation for 10 years and provides them in the state language on request",
        "Puts its own name and contacts on the product without covering the manufacturer's",
        "Makes sure the instructions are in the state language",
        "Sets up complaint channels if the manufacturer has none, and keeps a register for 5 years",
      ],
    },
    {
      type: "p",
      text: "A distributor is anyone else who puts the product on the market through the supply chain. It checks the marking, contacts and instructions in the state language, does not sell a product it suspects is non-compliant, and immediately informs the manufacturer, the importer and the regulators (Art. 14).",
    },
    {
      type: "p",
      text: "These are the importer's and distributor's own duties under the law. In practice the documents sit with the foreign manufacturer, so the supply contract should give access to them.",
    },

    { type: "h2", text: "Change a product and you become its manufacturer" },
    {
      type: "p",
      text: "A business that significantly modifies another manufacturer's product takes on the manufacturer's duties, either for the part it changed or for the whole product if the change affects overall safety (Art. 15).",
    },
    {
      type: "p",
      text: "A change made by physical or digital means is significant if it affects safety and meets all three criteria. The original risk assessment did not foresee it. It changed the nature of a risk, created a new one or raised its level. And it was not made by a consumer for personal use. This matters for refurbishers, for anyone replacing components and for software updates.",
    },

    { type: "h2", text: "Online sales and marketplaces" },
    {
      type: "p",
      text: "An online offer must clearly show the manufacturer's name or trademark, postal address and e-mail, the importer's details, an image and the type of the product, and the warnings in the state language. For goods shipped directly from abroad, it must also show the foreign seller's contact details (Art. 18).",
    },
    {
      type: "risks",
      title: "What a marketplace must do (ZRU-1207, Art. 19)",
      items: [
        "Contact point. Name one for the market surveillance authorities.",
        "Seller information. Let sellers show the details required by Art. 18.",
        "Takedown. Remove or restrict a dangerous product within two working days of an official, reasoned order, and report back.",
        "Buyers. Notify by electronic message everyone who bought a product later found to pose a serious risk.",
        "Sellers. Temporarily suspend sellers of non-compliant products after a warning.",
      ],
    },
    {
      type: "p",
      text: "Under ZRU-1208 a regulator can also require a marketplace to remove product content or show users a warning. If the marketplace does not comply, the regulator can ask the competent authority to restrict access to the platform (Art. 8).",
    },

    { type: "h2", text: "How market surveillance will work" },
    {
      type: "p",
      text: "The law states that market surveillance measures are not control over business activity (Art. 12): the state checks products, not companies. The Cabinet of Ministers will name the surveillance bodies within 12 months. A coordinating council chaired by the Agency for Technical Regulation will set priorities (Arts. 7, 10, 41).",
    },
    {
      type: "steps",
      items: [
        {
          title: "Control purchase",
          text: [
            "Made in shops, markets, warehouses, at fairs or online, including on marketplaces. It is filmed continuously, with two witnesses present (Arts. 13–14).",
            "An online purchase needs no witnesses. It is recorded by video, digitally signed documents and transaction records, which are kept for three years.",
          ],
        },
        {
          title: "Testing",
          due: "10 working days",
          text: [
            "In an accredited laboratory that has not assessed this product before. The period can be extended to 30 working days, for example for a foreign laboratory (Art. 16).",
            "The business can ask for a repeat test at its own expense. If the product fails, the business pays for the purchase and the test (Arts. 15–16).",
          ],
        },
        {
          title: "Finding of non-compliance",
          text: [
            "The grounds include no required conformity document, a failed test, counterfeit goods, breach of storage or transport rules, damaged packaging, an expired shelf life, and labelling that does not meet the rules (Art. 21).",
          ],
        },
        {
          title: "Risk category",
          text: [
            "A non-compliant product either poses a serious risk or does not. The Cabinet of Ministers sets the criteria (Art. 22).",
          ],
        },
        {
          title: "The business's position",
          due: "5 days",
          key: true,
          text: [
            "Before applying measures, the regulator gives the business five days to present its view, except where urgent action is needed to protect the public (Art. 24).",
            "The regulator first issues an order to fix the problem. If the order is not followed, it takes a binding decision to suspend sales, withdraw or recall the product.",
          ],
        },
      ],
    },

    { type: "h2", text: "Withdrawal and recall: deadlines" },
    {
      type: "table",
      head: ["What the business does", "Deadline", "Article"],
      rows: [
        { cells: ["Tells the regulator whether the product can be fixed", "Up to 10 working days", "Art. 25"] },
        { cells: ["Withdraws the product from the market and/or recalls it", "15 working days", "Art. 25"], highlight: true },
        { cells: ["Notifies consumers", "3 working days", "Art. 25"], highlight: true },
        { cells: ["Reports on suspension or withdrawal", "15 working days", "Art. 25"] },
        { cells: ["Reports on the recall", "20 working days", "Art. 25"] },
        { cells: ["Reports a non-compliance it found itself", "3 days", "Art. 27"] },
      ],
      caption: "The Art. 25 deadlines run from when the business accepts the regulator's decision for execution.",
    },
    {
      type: "p",
      text: "A recall is possible only for a product that poses a serious risk, and it always comes with a full refund of the price to the consumer. The purchase price is also returned down the chain, to the business that bought the product from the operator (Art. 25).",
    },
    {
      type: "p",
      text: "Some press reports give 20 working days as the time to recall a product. Under the law, 20 working days is the deadline for reporting on the recall. The withdrawal or recall itself must be done within 15 working days.",
    },

    { type: "h2", text: "Fines" },
    {
      type: "figures",
      items: [
        { value: "100–150", unit: "BCV", label: "No serious risk (about $3,600–5,500)" },
        { value: "300–600", unit: "BCV", label: "Serious risk (about $11,000–22,000)" },
      ],
    },
    {
      type: "p",
      text: "The fine is for failing to carry out a regulator's decision, not for the non-compliance as such. It applies only to legal entities. Individuals face administrative liability (Art. 35).",
    },
    {
      type: "ul",
      items: [
        "Pay 50% within one month of the decision and the rest is waived",
        "Or pay in equal parts over six months: instalments start automatically once one sixth is paid within the first month",
        "Paying the fine does not release the business from compensating harm or carrying out the measures",
      ],
    },
    {
      type: "p",
      text: "There is no fine if the business, on its own initiative, reported the problem, fixed the product or withdrew and recalled it, and voluntarily compensated the harm. All three conditions must be met (Art. 35). A business is also not liable if it proves, for example, that it did not place the product on the market, or that the product became unsafe through a third party's actions or poor storage by another operator (Art. 36).",
    },
    {
      type: "p",
      text: "If a non-compliant product harms someone's life or health, a court can order compensation of at least one fifth of the established material damage for an injury, half for disability and the full amount for death (Art. 32). Moral damage is awarded separately (Art. 33).",
    },
    {
      type: "p",
      text: "Dollar amounts are at a BCV of UZS 440,000 and the Central Bank rate on 22 December 2026. The BCV usually changes each year.",
    },

    { type: "h2", text: "The transitional six months: 20 June to 20 December 2027" },
    {
      type: "p",
      text: "Law No. ZRU-1209 takes effect on 20 June 2027 and amends the Law on Technical Regulation. These amendments apply until ZRU-1207 takes effect (ZRU-1209, Art. 7). On 20 December 2027 the Law on Technical Regulation is repealed (ZRU-1207, Art. 26).",
    },
    {
      type: "p",
      text: "During these six months, fines for breaching technical regulations are a percentage of the value of the non-compliant product sold. They apply to the manufacturer, its authorised representative, the seller or the importer:",
    },
    {
      type: "table",
      head: ["Breach", "Fine, % of value sold"],
      rows: [
        { cells: ["Misleading or missing information on the label", "30%"], bar: 0.3 },
        { cells: ["Failed test, or sale without a required conformity confirmation", "50%"], bar: 0.5 },
        { cells: ["Repeat within a year", "60% or 100%"], bar: 1 },
        { cells: ["Ignoring an order to withdraw or recall at least 60% of the products", "100%"], bar: 1, highlight: true },
      ],
      caption: "Law on Technical Regulation, Art. 46, as amended by ZRU-1209. Imposed by a court unless paid voluntarily. Paying 50% within a month clears the fine.",
    },
    {
      type: "p",
      text: "ZRU-1209 also makes standards voluntary: mandatory requirements now come only from technical regulations. State inspectors gain the power to take samples and ban the sale of non-compliant goods, including imported ones.",
    },

    { type: "h2", text: "Technical regulations after 2027" },
    {
      type: "p",
      text: "With the Law on Technical Regulation repealed, its rules move into Chapter 5 of ZRU-1207. The Cabinet of Ministers approves technical regulations, and each must provide a transitional period during which products already on the market cannot be banned (Art. 22).",
    },
    {
      type: "p",
      text: "Conformity is assessed by notified bodies. After a positive result the business draws up a declaration of conformity and, where the regulation requires it, applies the national conformity mark (Art. 24). Businesses get two months to comment on a draft regulation (Art. 25).",
    },
    {
      type: "p",
      text: "Much depends on government resolutions that are still to come. Within six months of publication the Cabinet must approve the conformity assessment rules and the national mark (ZRU-1207, Art. 30). Within twelve months it must name the surveillance bodies and set the serious-risk criteria (ZRU-1208, Art. 41). We will update this article as they appear.",
    },

    {
      type: "takeaway",
      title: "What to do in 2027",
      items: [
        "Work out your role for each product: manufacturer, representative, importer, distributor or marketplace",
        "Prepare the risk analysis and technical documentation, and agree how the importer gets access to them",
        "Check the marking: batch or serial number, contacts, instructions in Uzbek",
        "Bring online listings in line with Art. 18 of ZRU-1207",
        "Set up complaint channels and an internal register",
        "Write document access, incident reporting and recall costs into supply and marketplace contracts",
        "Prepare a withdrawal and recall procedure that meets the 3, 10 and 15 working-day deadlines",
      ],
    },

    {
      type: "offer",
      title: "We will prepare your business for the new rules",
      text: "We work with foreign manufacturers, importers and online sellers in Uzbekistan.",
      items: [
        "Review your products and your role in the supply chain",
        "Check technical documentation, labels and online listings",
        "Draft supply, distribution and marketplace contract clauses",
        "Set up the internal safety system and the recall procedure",
        "Represent you in surveillance proceedings, objections and appeals",
      ],
      button: { label: "Discuss your products", href: "/contact" },
      secondary: { label: "Message us on Telegram", href: "https://t.me/advizen" },
    },

    { type: "h2", text: "Sources" },
    {
      type: "sources",
      items: [
        {
          title: "Law No. ZRU-1207 \"On General Product Safety\"",
          meta: "18.12.2026, in force from 20.12.2027, text in Uzbek",
          href: "https://lex.uz/docs/8673278",
        },
        {
          title: "Law No. ZRU-1208 \"On Market Surveillance\"",
          meta: "18.12.2026, in force from 20.12.2027, text in Uzbek",
          href: "https://lex.uz/docs/8673283",
        },
        {
          title: "Law No. ZRU-1209 on amendments in connection with improving technical regulation",
          meta: "18.12.2026, in force from 20.06.2027, text in Uzbek",
          href: "https://lex.uz/docs/8673288",
        },
      ],
    },
  ],
  faq: [
    {
      question: "When do the new product safety laws in Uzbekistan take effect?",
      answer:
        "Laws No. ZRU-1207 \"On General Product Safety\" and No. ZRU-1208 \"On Market Surveillance\" take effect on 20 December 2027, twelve months after publication. Law No. ZRU-1209, which amends the Law on Technical Regulation for a transitional period, takes effect on 20 June 2027.",
    },
    {
      question: "Do the rules apply to goods sold through online marketplaces?",
      answer:
        "Yes. ZRU-1207 applies however a product is sold, including e-commerce (Art. 2). Online offers must show the manufacturer's and importer's details and warnings in Uzbek, and for cross-border sales the foreign seller's contacts (Art. 18). A marketplace must remove a dangerous product within two working days of an official order (Art. 19).",
    },
    {
      question: "What are the fines under the Law on Market Surveillance?",
      answer:
        "A legal entity that fails to carry out a regulator's decision is fined 100–150 BCV (about $3,600–5,500), or 300–600 BCV (about $11,000–22,000) if the product poses a serious risk (Art. 35). Paying 50% within a month clears the fine, or it can be paid over six months. There is no fine if the business reported the problem itself, fixed or recalled the product and compensated the harm.",
    },
    {
      question: "Does a foreign manufacturer need a representative in Uzbekistan?",
      answer:
        "ZRU-1207 allows a manufacturer to act through an authorised representative, an Uzbek resident appointed by written power of attorney (Art. 12). Whether or not there is one, the importer must check the product before sale and keep copies of the technical documentation for 10 years, providing them in Uzbek on request (Art. 13).",
    },
    {
      question: "Is product certification still required after 2027?",
      answer:
        "Conformity assessment remains where a technical regulation requires it. After a positive assessment by a notified body, the business draws up a declaration of conformity and, if required, applies the national conformity mark (ZRU-1207, Art. 24). Standards become voluntary, and mandatory requirements come from technical regulations.",
    },
  ],
};

const ru: LocalizedArticle = {
  subtitle:
    "18 декабря 2026 года подписаны два закона: кто отвечает за безопасность товаров в Узбекистане и как государство будет проверять их на рынке. Они вступают в силу 20 декабря 2027 года.",
  author: "Юридическая практика Advizen",
  inShort: {
    figures: [
      { value: "20.12.2027", label: "Вступают в силу законы № ЗРУ-1207 и ЗРУ-1208" },
      { value: "10 лет", label: "Производитель и импортёр хранят техническую документацию" },
      { value: "2 рабочих дня", label: "Маркетплейсу на снятие опасного товара после предписания" },
      { value: "15 рабочих дней", label: "На изъятие или отзыв товара после решения органа" },
    ],
    points: [
      "Законы касаются непродовольственных товаров, включая программы и цифровые товары: новых, б/у, отремонтированных и проданных онлайн.",
      "Закон «О техническом регулировании» (ЗРУ-819) утрачивает силу 20 декабря 2027 года. Технические регламенты переходят в новый закон о безопасности продукции.",
      "Компанию штрафуют за неисполнение решения органа: 100–150 БРВ (около $3 600–5 500), а если товар создаёт серьёзный риск, 300–600 БРВ (около $11 000–22 000).",
      "С 20 июня по 20 декабря 2027 года действует переходный режим со штрафами 30–100% от стоимости проданного несоответствующего товара.",
    ],
  },
  content: [
    {
      type: "p",
      text: "18 декабря 2026 года Президент подписал два закона: № ЗРУ-1207 «Об общей безопасности продукции» и № ЗРУ-1208 «О рыночном надзоре». Первый говорит, что бизнес должен сделать до начала продаж. Второй определяет, как государство проверяет товары, которые уже продаются, и что происходит, если они опасны.",
    },
    {
      type: "p",
      text: "Оба закона вступают в силу 20 декабря 2027 года. У иностранного производителя, который продаёт в Узбекистане через импортёра, дистрибьютора или маркетплейс, есть год, чтобы подготовить документы, маркировку на узбекском, карточки товаров и договоры поставки.",
    },
    {
      type: "p",
      text: "Пока законы опубликованы только на узбекском языке. Статья написана по официальным текстам.",
    },

    { type: "h2", text: "Три закона и две даты" },
    {
      type: "table",
      head: ["Закон", "Что делает", "В силе с"],
      rows: [
        {
          cells: [
            "ЗРУ-1209",
            "Меняет законы о техническом регулировании, стандартизации, аккредитации и метрологии",
            "20.06.2027",
          ],
        },
        {
          cells: [
            "ЗРУ-1207 «Об общей безопасности продукции»",
            "Требования безопасности, обязанности производителей, импортёров, дистрибьюторов и маркетплейсов, технические регламенты. Отменяет закон о техническом регулировании",
            "20.12.2027",
          ],
          highlight: true,
        },
        {
          cells: [
            "ЗРУ-1208 «О рыночном надзоре»",
            "Контрольные закупки, экспертиза, изъятие и отзыв, штрафы",
            "20.12.2027",
          ],
          highlight: true,
        },
      ],
    },
    {
      type: "p",
      text: "С июня по декабрь 2027 года действует переходный режим по изменённому закону о техническом регулировании. О нём отдельный раздел ниже.",
    },

    { type: "h2", text: "На какие товары распространяются законы" },
    {
      type: "p",
      text: "ЗРУ-1207 распространяется на новые, бывшие в употреблении, отремонтированные и восстановленные товары при любом способе продажи, в том числе через электронную коммерцию (ст. 2). Продукция означает материальный объект или программное обеспечение (ст. 4). ЗРУ-1208 распространяется на непродовольственные товары, включая цифровые, после их выпуска в оборот (ст. 2).",
    },
    {
      type: "p",
      text: "Оба закона не касаются продуктов питания и кормов, живых животных и растений, лекарств и ветпрепаратов, наркотических средств, ядерных материалов, военной продукции, антиквариата, произведений искусства и товаров, которые нужно отремонтировать до продажи. ЗРУ-1208 вдобавок исключает работы и услуги, алкоголь и табак, изделия ремесленников. Списки не совпадают, поэтому каждый товар стоит проверить по обоим законам.",
    },
    {
      type: "p",
      text: "Если другой закон устанавливает для товара особые требования безопасности, ЗРУ-1207 всё равно применяется к рискам, которые эти требования не покрывают (ст. 2).",
    },

    { type: "h2", text: "Когда товар считается безопасным" },
    {
      type: "p",
      text: "Товар безопасен, если он соответствует техническим регламентам и законодательству о безопасности, не угрожает общественным интересам и при обычном и разумно предсказуемом использовании не несёт риска или несёт только приемлемый минимальный риск (ст. 6). Любой другой товар считается опасным.",
    },
    {
      type: "p",
      text: "При оценке учитывают восемь аспектов (ст. 7). Кроме конструкции, состава, упаковки и инструкций, это:",
    },
    {
      type: "ul",
      items: [
        "Влияние на другие товары при совместном использовании",
        "Уязвимые пользователи: несовершеннолетние, беременные, кормящие матери, люди с инвалидностью и пожилые",
        "Риск, что товар спутают с едой или им воспользуются дети",
        "Обучающиеся и прогнозирующие функции",
        "Кибербезопасность, если внешнее воздействие может повлиять на безопасность",
      ],
    },
    {
      type: "p",
      text: "Товар, который соответствует стандартам из перечня Узбекского агентства по техническому регулированию, считается безопасным (ст. 8).",
    },

    { type: "h2", text: "Производитель" },
    {
      type: "checklist",
      title: "До начала продаж",
      meta: "ЗРУ-1207, ст. 11",
      items: [
        { text: "Внутренний анализ рисков" },
        {
          text: "Техническая документация: описание, риски и меры по их снижению, результаты испытаний, применённые стандарты",
          note: "Хранится 10 лет с выпуска на рынок",
        },
        { text: "Тип, партия или серийный номер на товаре", note: "Или на этикетке, упаковке, в сопроводительных документах" },
        { text: "Наименование или товарный знак, почтовый адрес, телефон и e-mail производителя" },
        {
          text: "Инструкция и сведения о безопасности на государственном языке",
          note: "Не нужны, если товаром можно безопасно пользоваться без них",
        },
        { text: "Открытые каналы для жалоб, доступные людям с инвалидностью" },
        { text: "Внутренний реестр несчастных случаев, жалоб и отзывов", note: "Каждая запись хранится 5 лет" },
      ],
    },
    {
      type: "p",
      text: "Если производитель узнал, что его товар опасен, он действует незамедлительно: изымает или отзывает товар, сообщает потребителям и органам надзора, указывает риски и количество товара на рынке (ст. 11).",
    },
    {
      type: "p",
      text: "Производитель может действовать через уполномоченного представителя. Это резидент Узбекистана, назначенный письменной доверенностью. Представитель хранит документацию 10 лет и по запросу предоставляет её на государственном языке (ст. 12).",
    },

    { type: "h2", text: "Импортёр и дистрибьютор" },
    {
      type: "p",
      text: "До выпуска товара на рынок импортёр проверяет, что товар безопасен и что производитель провёл анализ рисков, подготовил документацию и маркировку. Если у импортёра есть сомнения, он не выпускает товар, пока тот не будет соответствовать требованиям (ст. 13).",
    },
    {
      type: "ul",
      items: [
        "Хранит копии технической документации 10 лет и по запросу предоставляет их на государственном языке",
        "Указывает на товаре своё наименование и контакты, не закрывая данные производителя",
        "Следит, чтобы инструкции были на государственном языке",
        "Если у производителя нет каналов для жалоб, создаёт их сам и ведёт реестр 5 лет",
      ],
    },
    {
      type: "p",
      text: "Дистрибьютор означает любое другое лицо, которое выпускает товар в оборот через цепочку поставок. Он проверяет маркировку, контакты и инструкции на государственном языке, не продаёт товар, который вызывает сомнения, и сразу сообщает производителю, импортёру и органам надзора (ст. 14).",
    },
    {
      type: "p",
      text: "Это собственные обязанности импортёра и дистрибьютора по закону. На практике документы хранятся у иностранного производителя, поэтому доступ к ним стоит закрепить в договоре поставки.",
    },

    { type: "h2", text: "Кто изменил товар, тот становится производителем" },
    {
      type: "p",
      text: "Компания, которая существенно изменила чужой товар, берёт на себя обязанности производителя: для изменённой части или для всего товара, если изменение повлияло на его общую безопасность (ст. 15).",
    },
    {
      type: "p",
      text: "Изменение физическими или цифровыми средствами считается существенным, если оно влияет на безопасность и отвечает сразу трём критериям. Его не предусматривала первоначальная оценка рисков. Оно изменило характер риска, создало новый или повысило его уровень. И его сделал не потребитель для личного пользования. Это касается компаний, которые восстанавливают технику, меняют комплектующие или обновляют программное обеспечение.",
    },

    { type: "h2", text: "Онлайн-продажи и маркетплейсы" },
    {
      type: "p",
      text: "В предложении товара в интернете должны быть видны наименование или товарный знак производителя, его почтовый адрес и e-mail, данные импортёра, изображение и тип товара, предупреждения на государственном языке. Для товаров, которые везут напрямую из-за рубежа, нужны ещё контакты иностранного продавца (ст. 18).",
    },
    {
      type: "risks",
      title: "Что должен сделать маркетплейс (ЗРУ-1207, ст. 19)",
      items: [
        "Контактное лицо. Назначить контакт для органов рыночного надзора.",
        "Данные продавцов. Дать продавцам возможность разместить сведения по ст. 18.",
        "Снятие товара. Удалить или ограничить опасный товар в течение двух рабочих дней после официального мотивированного предписания и отчитаться.",
        "Покупатели. Электронным сообщением уведомить всех, кто купил товар, позднее признанный создающим серьёзный риск.",
        "Продавцы. После предупреждения временно приостановить обслуживание продавцов несоответствующих товаров.",
      ],
    },
    {
      type: "p",
      text: "По ЗРУ-1208 орган надзора может также потребовать удалить карточку товара или показывать пользователям предупреждение. Если маркетплейс не выполнит требование, орган вправе обратиться к уполномоченному органу об ограничении доступа к площадке (ст. 8).",
    },

    { type: "h2", text: "Как будет работать надзор" },
    {
      type: "p",
      text: "Закон прямо говорит, что мероприятия рыночного надзора не являются контролем за деятельностью предпринимателей (ст. 12): проверяют товар, а не компанию. Перечень органов надзора Кабинет Министров утвердит в течение 12 месяцев. Приоритеты будет определять координационный совет под председательством Агентства по техническому регулированию (ст. 7, 10, 41).",
    },
    {
      type: "steps",
      items: [
        {
          title: "Контрольная закупка",
          text: [
            "Проводится в магазинах, на рынках, складах, ярмарках и онлайн, в том числе на маркетплейсах. Её непрерывно снимают на видео в присутствии двух понятых (ст. 13–14).",
            "Для онлайн-закупки понятые не нужны. Её фиксируют видеозаписью, документами с цифровой подписью и записями транзакций, которые хранят три года.",
          ],
        },
        {
          title: "Экспертиза",
          due: "10 рабочих дней",
          text: [
            "В аккредитованной лаборатории, которая раньше не оценивала этот товар. Срок можно продлить до 30 рабочих дней, например для зарубежной лаборатории (ст. 16).",
            "Бизнес может потребовать повторную экспертизу за свой счёт. Если товар не прошёл проверку, расходы на закупку и экспертизу взыскивают с бизнеса (ст. 15–16).",
          ],
        },
        {
          title: "Признание несоответствующим",
          text: [
            "Основания: нет обязательного документа о соответствии, экспертиза выявила несоответствие, товар контрафактный, нарушены правила хранения или перевозки, повреждена упаковка, истёк срок годности, маркировка не отвечает требованиям (ст. 21).",
          ],
        },
        {
          title: "Категория риска",
          text: [
            "Несоответствующий товар либо создаёт серьёзный риск, либо нет. Критерии устанавливает Кабинет Министров (ст. 22).",
          ],
        },
        {
          title: "Позиция бизнеса",
          due: "5 дней",
          key: true,
          text: [
            "До применения мер орган даёт бизнесу пять дней, чтобы изложить свою позицию, кроме случаев, когда нужно срочно защитить общественные интересы (ст. 24).",
            "Сначала орган выдаёт предписание устранить нарушение. Если его не выполнили, орган принимает обязательное решение о приостановке продаж, изъятии или отзыве.",
          ],
        },
      ],
    },

    { type: "h2", text: "Изъятие и отзыв: сроки" },
    {
      type: "table",
      head: ["Что делает бизнес", "Срок", "Статья"],
      rows: [
        { cells: ["Сообщает органу, можно ли устранить несоответствие", "До 10 рабочих дней", "Ст. 25"] },
        { cells: ["Изымает товар из оборота и (или) отзывает его", "15 рабочих дней", "Ст. 25"], highlight: true },
        { cells: ["Уведомляет потребителей", "3 рабочих дня", "Ст. 25"], highlight: true },
        { cells: ["Отчитывается о приостановке или изъятии", "15 рабочих дней", "Ст. 25"] },
        { cells: ["Отчитывается об отзыве", "20 рабочих дней", "Ст. 25"] },
        { cells: ["Сообщает о несоответствии, которое выявил сам", "3 дня", "Ст. 27"] },
      ],
      caption: "Сроки по ст. 25 идут с момента, когда бизнес принял решение органа к исполнению.",
    },
    {
      type: "p",
      text: "Отзыв возможен только для товара, который создаёт серьёзный риск, и всегда сопровождается полным возвратом цены покупателю. Деньги за отозванный товар возвращают и по цепочке, компании, которая купила его у оператора (ст. 25).",
    },
    {
      type: "p",
      text: "В части публикаций 20 рабочих дней названы сроком отзыва товара. По тексту закона 20 рабочих дней составляют срок отчёта об отзыве. Сами изъятие или отзыв нужно провести в течение 15 рабочих дней.",
    },

    { type: "h2", text: "Штрафы" },
    {
      type: "figures",
      items: [
        { value: "100–150", unit: "БРВ", label: "Без серьёзного риска (около $3 600–5 500)" },
        { value: "300–600", unit: "БРВ", label: "Серьёзный риск (около $11 000–22 000)" },
      ],
    },
    {
      type: "p",
      text: "Штраф назначают за неисполнение решения органа надзора, а не за само несоответствие товара. Штраф применяется только к юридическим лицам. Физлица несут административную ответственность (ст. 35).",
    },
    {
      type: "ul",
      items: [
        "Если заплатить 50% в течение месяца после решения, остальное прощается",
        "Или можно платить равными частями шесть месяцев: рассрочка включается автоматически, если в первый месяц внесена шестая часть",
        "Уплата штрафа не освобождает от возмещения вреда и исполнения мер",
      ],
    },
    {
      type: "p",
      text: "Штрафа нет, если бизнес по своей инициативе сообщил о проблеме, устранил несоответствие либо изъял и отозвал товар и добровольно возместил вред. Нужны все три условия (ст. 35). Бизнес не отвечает и в том случае, если докажет, например, что не выпускал товар в оборот или что товар стал опасным из-за действий третьих лиц или плохого хранения у другого оператора (ст. 36).",
    },
    {
      type: "p",
      text: "Если несоответствующий товар причинил вред жизни или здоровью, суд может взыскать компенсацию не меньше одной пятой установленного материального ущерба при травме, половины при инвалидности и полной суммы при смерти (ст. 32). Моральный вред возмещается отдельно (ст. 33).",
    },
    {
      type: "p",
      text: "Суммы в долларах посчитаны по БРВ 440 000 сумов и курсу ЦБ на 22 декабря 2026 года. БРВ обычно меняется раз в год.",
    },

    { type: "h2", text: "Переходные полгода: с 20 июня по 20 декабря 2027 года" },
    {
      type: "p",
      text: "Закон № ЗРУ-1209 вступает в силу 20 июня 2027 года и меняет закон о техническом регулировании. Эти изменения действуют до вступления в силу ЗРУ-1207 (ЗРУ-1209, ст. 7). 20 декабря 2027 года закон о техническом регулировании утрачивает силу (ЗРУ-1207, ст. 26).",
    },
    {
      type: "p",
      text: "В эти полгода штрафы за нарушение техрегламентов считают в процентах от стоимости проданного несоответствующего товара. Они применяются к производителю, его уполномоченному представителю, продавцу или импортёру:",
    },
    {
      type: "table",
      head: ["Нарушение", "Штраф, % от стоимости проданного"],
      rows: [
        { cells: ["Ложные или неполные сведения на этикетке", "30%"], bar: 0.3 },
        { cells: ["Несоответствие по экспертизе или продажа без обязательного подтверждения соответствия", "50%"], bar: 0.5 },
        { cells: ["Повторно в течение года", "60% или 100%"], bar: 1 },
        { cells: ["Неисполнение предписания об изъятии или отзыве не менее 60% товара", "100%"], bar: 1, highlight: true },
      ],
      caption: "Ст. 46 закона о техническом регулировании в редакции ЗРУ-1209. Назначается судом, если не уплачен добровольно. Уплата 50% в течение месяца закрывает штраф.",
    },
    {
      type: "p",
      text: "ЗРУ-1209 также делает стандарты добровольными: обязательные требования теперь устанавливают только технические регламенты. Государственные инспекторы получают право отбирать образцы и запрещать продажу несоответствующих товаров, в том числе импортных.",
    },

    { type: "h2", text: "Технические регламенты после 2027 года" },
    {
      type: "p",
      text: "После отмены закона о техническом регулировании его нормы переходят в главу 5 ЗРУ-1207. Технические регламенты утверждает Кабинет Министров. В каждом должен быть переходный период, в течение которого нельзя запретить товары, уже находящиеся в обороте (ст. 22).",
    },
    {
      type: "p",
      text: "Соответствие оценивают нотифицированные органы. После положительного результата бизнес оформляет декларацию о соответствии и, если этого требует регламент, наносит национальный знак соответствия (ст. 24). На замечания к проекту регламента бизнесу дают два месяца (ст. 25).",
    },
    {
      type: "p",
      text: "Многое зависит от постановлений правительства, которых ещё нет. В течение шести месяцев после опубликования Кабинет Министров должен утвердить порядок оценки соответствия и национального знака (ЗРУ-1207, ст. 30), а в течение двенадцати месяцев перечень органов надзора и критерии серьёзного риска (ЗРУ-1208, ст. 41). Мы дополним статью, когда они выйдут.",
    },

    {
      type: "takeaway",
      title: "Что сделать в 2027 году",
      items: [
        "Определить свою роль по каждому товару: производитель, представитель, импортёр, дистрибьютор или маркетплейс",
        "Подготовить анализ рисков и техническую документацию, договориться о доступе к ним для импортёра",
        "Проверить маркировку: номер партии или серийный номер, контакты, инструкции на узбекском",
        "Привести карточки товаров онлайн в соответствие со ст. 18 ЗРУ-1207",
        "Создать каналы для жалоб и внутренний реестр",
        "Прописать в договорах поставки и с маркетплейсами доступ к документам, уведомления об инцидентах и расходы на отзыв",
        "Подготовить порядок изъятия и отзыва под сроки 3, 10 и 15 рабочих дней",
      ],
    },

    {
      type: "offer",
      title: "Подготовим бизнес к новым правилам",
      text: "Работаем с иностранными производителями, импортёрами и онлайн-продавцами в Узбекистане.",
      items: [
        "Проверим товары и вашу роль в цепочке поставок",
        "Проверим техническую документацию, маркировку и карточки товаров",
        "Подготовим условия договоров поставки, дистрибуции и с маркетплейсами",
        "Выстроим внутреннюю систему безопасности и порядок отзыва",
        "Представим вас при проверках, возражениях и обжаловании",
      ],
      button: { label: "Обсудить ваши товары", href: "/contact" },
      secondary: { label: "Написать в Telegram", href: "https://t.me/advizen" },
    },

    { type: "h2", text: "Источники" },
    {
      type: "sources",
      items: [
        {
          title: "Закон № ЗРУ-1207 «Об общей безопасности продукции»",
          meta: "18.12.2026, в силе с 20.12.2027, текст на узбекском",
          href: "https://lex.uz/docs/8673278",
        },
        {
          title: "Закон № ЗРУ-1208 «О рыночном надзоре»",
          meta: "18.12.2026, в силе с 20.12.2027, текст на узбекском",
          href: "https://lex.uz/docs/8673283",
        },
        {
          title: "Закон № ЗРУ-1209 о внесении изменений в связи с совершенствованием технического регулирования",
          meta: "18.12.2026, в силе с 20.06.2027, текст на узбекском",
          href: "https://lex.uz/docs/8673288",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Когда вступают в силу новые законы о безопасности продукции в Узбекистане?",
      answer:
        "Законы № ЗРУ-1207 «Об общей безопасности продукции» и № ЗРУ-1208 «О рыночном надзоре» вступают в силу 20 декабря 2027 года, через двенадцать месяцев после опубликования. Закон № ЗРУ-1209, который на переходный период меняет закон о техническом регулировании, вступает в силу 20 июня 2027 года.",
    },
    {
      question: "Касаются ли новые правила товаров на маркетплейсах?",
      answer:
        "Да. ЗРУ-1207 действует при любом способе продажи, включая электронную коммерцию (ст. 2). В онлайн-предложении должны быть данные производителя и импортёра и предупреждения на узбекском, а при трансграничной продаже контакты иностранного продавца (ст. 18). Маркетплейс снимает опасный товар в течение двух рабочих дней после предписания (ст. 19).",
    },
    {
      question: "Какие штрафы предусматривает закон о рыночном надзоре?",
      answer:
        "Юрлицо, которое не исполнило решение органа надзора, платит 100–150 БРВ (около $3 600–5 500), а если товар создаёт серьёзный риск, 300–600 БРВ (около $11 000–22 000) (ст. 35). При уплате 50% в течение месяца остальное прощается, также можно платить шесть месяцев частями. Штрафа нет, если бизнес сам сообщил о проблеме, устранил её или отозвал товар и возместил вред.",
    },
    {
      question: "Нужен ли иностранному производителю представитель в Узбекистане?",
      answer:
        "ЗРУ-1207 позволяет производителю действовать через уполномоченного представителя. Это резидент Узбекистана, назначенный письменной доверенностью (ст. 12). Есть представитель или нет, импортёр обязан проверить товар до продажи и хранить копии технической документации 10 лет, предоставляя их на узбекском по запросу (ст. 13).",
    },
    {
      question: "Нужна ли сертификация товаров после 2027 года?",
      answer:
        "Оценка соответствия остаётся там, где её требует технический регламент. После положительной оценки нотифицированным органом бизнес оформляет декларацию о соответствии и, если нужно, наносит национальный знак соответствия (ЗРУ-1207, ст. 24). Стандарты становятся добровольными, обязательные требования задают технические регламенты.",
    },
  ],
};

const uz: LocalizedArticle = {
  subtitle:
    "2026-yil 18-dekabrda ikki qonun imzolandi: Oʻzbekistonda sotiladigan tovarlar xavfsizligi uchun kim javob beradi va davlat ularni bozorda qanday tekshiradi. Qonunlar 2027-yil 20-dekabrda kuchga kiradi.",
  author: "Advizen yuridik amaliyoti",
  inShort: {
    figures: [
      { value: "20.12.2027", label: "OʻRQ-1207 va OʻRQ-1208-son qonunlar kuchga kiradi" },
      { value: "10 yil", label: "Ishlab chiqaruvchi va import qiluvchi texnik hujjatlarni saqlaydi" },
      { value: "2 ish kuni", label: "Marketpleys koʻrsatmadan keyin xavfli tovarni olib tashlashi uchun" },
      { value: "15 ish kuni", label: "Organ qaroridan keyin tovarni muomaladan chiqarish yoki chaqirib olish uchun" },
    ],
    points: [
      "Qonunlar nooziq-ovqat mahsulotlariga, jumladan dasturiy taʼminot va raqamli tovarlarga tatbiq etiladi: yangi, foydalanilgan, taʼmirlangan va onlayn sotilganlarga.",
      "«Texnik jihatdan tartibga solish toʻgʻrisida»gi Qonun (OʻRQ-819) 2027-yil 20-dekabrda oʻz kuchini yoʻqotadi. Texnik reglamentlar yangi qonunga oʻtadi.",
      "Kompaniya organ qarorini bajarmagani uchun jarimaga tortiladi: 100–150 BHM (taxminan $3 600–5 500), tovar jiddiy xavf-xatar tugʻdirsa 300–600 BHM (taxminan $11 000–22 000).",
      "2027-yil 20-iyundan 20-dekabrgacha oʻtish rejimi amal qiladi: jarimalar sotilgan nomuvofiq tovar qiymatining 30–100 foizi.",
    ],
  },
  content: [
    {
      type: "p",
      text: "2026-yil 18-dekabrda Prezident ikki qonunni imzoladi: OʻRQ-1207-son «Mahsulotlarning umumiy xavfsizligi toʻgʻrisida» va OʻRQ-1208-son «Bozor nazorati toʻgʻrisida». Birinchisi biznes sotuvdan oldin nima qilishi kerakligini belgilaydi. Ikkinchisi davlat sotuvdagi tovarlarni qanday tekshirishi va ular xavfli boʻlsa nima boʻlishini belgilaydi.",
    },
    {
      type: "p",
      text: "Ikkala qonun 2027-yil 20-dekabrda kuchga kiradi. Oʻzbekistonda import qiluvchi, distribyutor yoki marketpleys orqali sotadigan xorijiy ishlab chiqaruvchida hujjatlar, oʻzbek tilidagi yorliqlar, onlayn kartochkalar va yetkazib berish shartnomalarini tayyorlash uchun bir yil bor.",
    },
    {
      type: "p",
      text: "Maqola qonunlarning rasmiy matnlari asosida yozilgan.",
    },

    { type: "h2", text: "Uch qonun va ikki sana" },
    {
      type: "table",
      head: ["Qonun", "Nimani tartibga soladi", "Kuchga kirish sanasi"],
      rows: [
        {
          cells: [
            "OʻRQ-1209",
            "Texnik jihatdan tartibga solish, standartlashtirish, akkreditatsiya va metrologiya toʻgʻrisidagi qonunlarni oʻzgartiradi",
            "20.06.2027",
          ],
        },
        {
          cells: [
            "OʻRQ-1207 «Mahsulotlarning umumiy xavfsizligi toʻgʻrisida»",
            "Xavfsizlik talablari, ishlab chiqaruvchi, import qiluvchi, distribyutor va marketpleys majburiyatlari, texnik reglamentlar. Texnik jihatdan tartibga solish toʻgʻrisidagi qonunni bekor qiladi",
            "20.12.2027",
          ],
          highlight: true,
        },
        {
          cells: [
            "OʻRQ-1208 «Bozor nazorati toʻgʻrisida»",
            "Nazorat xaridlari, ekspertiza, muomaladan chiqarish va chaqirib olish, jarimalar",
            "20.12.2027",
          ],
          highlight: true,
        },
      ],
    },
    {
      type: "p",
      text: "2027-yil iyundan dekabrgacha oʻzgartirilgan texnik jihatdan tartibga solish toʻgʻrisidagi qonun boʻyicha oʻtish rejimi amal qiladi. Bu haqda quyida alohida boʻlim bor.",
    },

    { type: "h2", text: "Qonunlar qaysi tovarlarga tatbiq etiladi" },
    {
      type: "p",
      text: "OʻRQ-1207 yangi, foydalanilgan, taʼmirlangan va tiklangan mahsulotlarga, sotish usulidan qatʼi nazar, jumladan elektron tijorat orqali sotilganlarga tatbiq etiladi (2-modda). Mahsulot moddiy obyekt yoki dasturiy taʼminot (4-modda). OʻRQ-1208 nooziq-ovqat mahsulotlariga, jumladan raqamli tovarlarga, ular muomalaga kiritilganidan keyin tatbiq etiladi (2-modda).",
    },
    {
      type: "p",
      text: "Ikkala qonun oziq-ovqat va ozuqalar, tirik hayvon va oʻsimliklar, dori vositalari va veterinariya preparatlari, giyohvandlik vositalari, yadroviy materiallar, harbiy mahsulotlar, antikvariat, sanʼat asarlari va sotuvdan oldin taʼmirlanishi kerak boʻlgan mahsulotlarga tatbiq etilmaydi. OʻRQ-1208 bundan tashqari ishlar va xizmatlar, alkogol va tamaki, hunarmandchilik mahsulotlarini ham chiqarib tashlaydi. Roʻyxatlar bir xil emas, shuning uchun har bir tovarni ikkala qonun boʻyicha tekshirish kerak.",
    },
    {
      type: "p",
      text: "Agar boshqa qonun tovar uchun maxsus xavfsizlik talablarini belgilagan boʻlsa, OʻRQ-1207 bu talablar qamrab olmagan xavf-xatarlarga nisbatan ham qoʻllaniladi (2-modda).",
    },

    { type: "h2", text: "Tovar qachon xavfsiz hisoblanadi" },
    {
      type: "p",
      text: "Tovar texnik reglamentlar va xavfsizlik toʻgʻrisidagi qonunchilikka mos kelsa, jamoat manfaatlariga xavf solmasa va oddiy hamda oqilona kutiladigan foydalanishda xavf-xatar tugʻdirmasa yoki faqat maqbul minimal xavf-xatar tugʻdirsa, xavfsiz hisoblanadi (6-modda). Boshqa har qanday tovar xavfli hisoblanadi.",
    },
    {
      type: "p",
      text: "Baholashda sakkiz jihat hisobga olinadi (7-modda). Konstruksiya, tarkib, qadoq va yoʻriqnomadan tashqari bular:",
    },
    {
      type: "ul",
      items: [
        "Birga foydalanilganda boshqa mahsulotlarga taʼsiri",
        "Zaif foydalanuvchilar: voyaga yetmaganlar, homilador ayollar, emizikli onalar, nogironligi boʻlgan shaxslar va keksalar",
        "Tovarni oziq-ovqat bilan adashtirish yoki undan bolalar foydalanishi xavfi",
        "Oʻrganuvchi va prognoz qiluvchi funksiyalar",
        "Tashqi taʼsir xavfsizlikka taʼsir qilishi mumkin boʻlsa, kiberxavfsizlik",
      ],
    },
    {
      type: "p",
      text: "Oʻzbekiston texnik jihatdan tartibga solish agentligi eʼlon qilgan roʻyxatdagi standartlarga mos tovar xavfsiz deb hisoblanadi (8-modda).",
    },

    { type: "h2", text: "Ishlab chiqaruvchi" },
    {
      type: "checklist",
      title: "Sotuv boshlanishidan oldin",
      meta: "OʻRQ-1207, 11-modda",
      items: [
        { text: "Ichki xavf-xatar tahlili" },
        {
          text: "Texnik hujjatlar: tavsif, xavf-xatarlar va ularni kamaytirish choralari, sinov natijalari, qoʻllanilgan standartlar",
          note: "Bozorga kiritilgan paytdan 10 yil saqlanadi",
        },
        { text: "Tovarda turi, partiyasi yoki seriya raqami", note: "Yoki yorliq, qadoq yoxud ilova hujjatlarida" },
        { text: "Ishlab chiqaruvchining nomi yoki tovar belgisi, pochta manzili, telefoni va elektron pochtasi" },
        {
          text: "Davlat tilidagi yoʻriqnoma va xavfsizlik maʼlumotlari",
          note: "Tovardan ularsiz xavfsiz foydalanish mumkin boʻlsa, talab qilinmaydi",
        },
        { text: "Nogironligi boʻlgan shaxslar ham foydalana oladigan ochiq shikoyat kanallari" },
        { text: "Baxtsiz hodisalar, shikoyatlar va chaqirib olishlarning ichki reyestri", note: "Har bir yozuv 5 yil saqlanadi" },
      ],
    },
    {
      type: "p",
      text: "Agar ishlab chiqaruvchi tovari xavfli ekanini aniqlasa, darhol harakat qiladi: tovarni muomaladan chiqaradi yoki chaqirib oladi, isteʼmolchilar va bozor nazorati organlarini xabardor qiladi, xavf-xatarlar va bozordagi tovar miqdorini koʻrsatadi (11-modda).",
    },
    {
      type: "p",
      text: "Ishlab chiqaruvchi vakolatli vakil orqali ishlashi mumkin. Vakil yozma ishonchnoma asosida tayinlangan Oʻzbekiston rezidenti boʻladi. U hujjatlarni 10 yil saqlaydi va soʻrov boʻyicha davlat tilida taqdim etadi (12-modda).",
    },

    { type: "h2", text: "Import qiluvchi va distribyutor" },
    {
      type: "p",
      text: "Tovarni bozorga kiritishdan oldin import qiluvchi tovar xavfsiz ekanini hamda ishlab chiqaruvchi xavf-xatar tahlili, hujjatlar va markirovkani bajarganini tekshiradi. Shubhasi boʻlsa, tovar talablarga mos kelmaguncha uni muomalaga kiritmaydi (13-modda).",
    },
    {
      type: "ul",
      items: [
        "Texnik hujjatlar nusxalarini 10 yil saqlaydi va soʻrov boʻyicha davlat tilida taqdim etadi",
        "Tovarda ishlab chiqaruvchi maʼlumotlarini toʻsmasdan oʻz nomi va kontaktlarini koʻrsatadi",
        "Yoʻriqnomalar davlat tilida boʻlishini taʼminlaydi",
        "Ishlab chiqaruvchida shikoyat kanallari boʻlmasa, ularni oʻzi yaratadi va reyestrni 5 yil yuritadi",
      ],
    },
    {
      type: "p",
      text: "Distribyutor deganda tovarni yetkazib berish zanjiri orqali muomalaga kirituvchi boshqa har qanday shaxs tushuniladi. U markirovka, kontaktlar va davlat tilidagi yoʻriqnomalarni tekshiradi, shubhali tovarni sotmaydi va darhol ishlab chiqaruvchi, import qiluvchi hamda bozor nazorati organlariga xabar beradi (14-modda).",
    },
    {
      type: "p",
      text: "Bu import qiluvchi va distribyutorning qonun boʻyicha oʻz majburiyatlari. Amalda hujjatlar xorijiy ishlab chiqaruvchida turadi, shuning uchun ularga kirish huquqini yetkazib berish shartnomasida mustahkamlash kerak.",
    },

    { type: "h2", text: "Tovarni oʻzgartirgan ishlab chiqaruvchiga aylanadi" },
    {
      type: "p",
      text: "Boshqa ishlab chiqaruvchining tovarini sezilarli darajada oʻzgartirgan kompaniya ishlab chiqaruvchi majburiyatlarini oʻz zimmasiga oladi: oʻzgartirilgan qism uchun yoki oʻzgartirish umumiy xavfsizlikka taʼsir qilsa, butun tovar uchun (15-modda).",
    },
    {
      type: "p",
      text: "Jismoniy yoki raqamli vositalar orqali kiritilgan oʻzgartirish xavfsizlikka taʼsir qilsa va bir vaqtning oʻzida uch mezonga mos kelsa, sezilarli hisoblanadi. U dastlabki xavf-xatar baholashida nazarda tutilmagan. U xavf-xatar tabiatini oʻzgartirgan, yangisini yaratgan yoki darajasini oshirgan. U isteʼmolchi tomonidan shaxsiy foydalanish uchun kiritilmagan. Bu texnikani tiklaydigan, butlovchi qismlarni almashtiradigan va dasturiy taʼminotni yangilaydigan kompaniyalarga taalluqli.",
    },

    { type: "h2", text: "Onlayn savdo va marketpleyslar" },
    {
      type: "p",
      text: "Internetdagi taklifda ishlab chiqaruvchining nomi yoki tovar belgisi, pochta manzili va elektron pochtasi, import qiluvchi maʼlumotlari, tovar tasviri va turi, davlat tilidagi ogohlantirishlar aniq koʻrsatilishi kerak. Xorijdan toʻgʻridan-toʻgʻri yetkaziladigan tovarlar uchun xorijiy sotuvchining kontaktlari ham kerak (18-modda).",
    },
    {
      type: "risks",
      title: "Marketpleys nima qilishi kerak (OʻRQ-1207, 19-modda)",
      items: [
        "Aloqa nuqtasi. Bozor nazorati organlari uchun aloqa nuqtasini belgilash.",
        "Sotuvchi maʼlumotlari. Sotuvchilarga 18-moddada talab qilingan maʼlumotlarni joylash imkonini berish.",
        "Olib tashlash. Rasmiy va asoslantirilgan koʻrsatma olingandan keyin xavfli tovarni ikki ish kuni ichida olib tashlash yoki cheklash va bu haqda xabar berish.",
        "Xaridorlar. Keyinchalik jiddiy xavf-xatar tugʻdiradi deb topilgan tovarni xarid qilganlarni elektron xabarnoma orqali xabardor qilish.",
        "Sotuvchilar. Ogohlantirishdan keyin nomuvofiq tovar sotuvchilariga xizmat koʻrsatishni vaqtincha toʻxtatish.",
      ],
    },
    {
      type: "p",
      text: "OʻRQ-1208 boʻyicha nazorat organi tovar kontentini olib tashlashni yoki foydalanuvchilarga ogohlantirish koʻrsatishni ham talab qilishi mumkin. Marketpleys talabni bajarmasa, organ platformaga kirishni cheklash toʻgʻrisida vakolatli organga talabnoma kiritadi (8-modda).",
    },

    { type: "h2", text: "Bozor nazorati qanday ishlaydi" },
    {
      type: "p",
      text: "Qonunda bozor nazorati tadbirlari xoʻjalik yurituvchi subyektlar faoliyati ustidan nazorat jumlasiga kirmasligi toʻgʻridan-toʻgʻri aytilgan (12-modda): kompaniya emas, tovar tekshiriladi. Bozor nazorati organlari roʻyxatini Vazirlar Mahkamasi 12 oy ichida belgilaydi. Ustuvor yoʻnalishlarni Texnik jihatdan tartibga solish agentligi raislik qiladigan muvofiqlashtiruvchi kengash belgilaydi (7, 10, 41-moddalar).",
    },
    {
      type: "steps",
      items: [
        {
          title: "Nazorat xaridi",
          text: [
            "Doʻkonlarda, bozorlarda, omborlarda, yarmarkalarda va onlayn, jumladan marketpleyslarda oʻtkaziladi. Jarayon uzluksiz videoga olinadi, ikki nafar xolis ishtirok etadi (13–14-moddalar).",
            "Onlayn xaridda xolislar talab qilinmaydi. U video, raqamli imzo bilan tasdiqlangan hujjatlar va tranzaksiya qaydlari orqali qayd etiladi, ular uch yil saqlanadi.",
          ],
        },
        {
          title: "Ekspertiza",
          due: "10 ish kuni",
          text: [
            "Ilgari bu tovarni baholamagan akkreditatsiyalangan laboratoriyada. Muddat 30 ish kunigacha, masalan xorijiy laboratoriya uchun uzaytirilishi mumkin (16-modda).",
            "Biznes oʻz hisobidan qayta ekspertiza talab qilishi mumkin. Tovar tekshiruvdan oʻtmasa, xarid va ekspertiza xarajatlari biznesdan undiriladi (15–16-moddalar).",
          ],
        },
        {
          title: "Nomuvofiq deb topish",
          text: [
            "Asoslar: majburiy muvofiqlik hujjati yoʻq, ekspertiza nomuvofiqlikni aniqlagan, tovar kontrafakt, saqlash yoki tashish qoidalari buzilgan, qadoq shikastlangan, yaroqlilik muddati tugagan, yorliq talablarga mos emas (21-modda).",
          ],
        },
        {
          title: "Xavf-xatar toifasi",
          text: [
            "Nomuvofiq tovar jiddiy xavf-xatar tugʻdiradi yoki tugʻdirmaydi. Mezonlarni Vazirlar Mahkamasi belgilaydi (22-modda).",
          ],
        },
        {
          title: "Biznes fikri",
          due: "5 kun",
          key: true,
          text: [
            "Choralar qoʻllanishidan oldin organ biznesga oʻz fikrini bildirish uchun besh kun beradi, jamoat manfaatlarini himoya qilish uchun kechiktirib boʻlmaydigan holatlar bundan mustasno (24-modda).",
            "Avval organ nomuvofiqlikni bartaraf etish toʻgʻrisida koʻrsatma beradi. Bajarilmasa, sotuvni toʻxtatish, muomaladan chiqarish yoki chaqirib olish toʻgʻrisida majburiy qaror qabul qiladi.",
          ],
        },
      ],
    },

    { type: "h2", text: "Muomaladan chiqarish va chaqirib olish: muddatlar" },
    {
      type: "table",
      head: ["Biznes nima qiladi", "Muddat", "Modda"],
      rows: [
        { cells: ["Nomuvofiqlikni bartaraf etish mumkinligi haqida organga xabar beradi", "10 ish kunigacha", "25-modda"] },
        { cells: ["Tovarni muomaladan chiqaradi va (yoki) chaqirib oladi", "15 ish kuni", "25-modda"], highlight: true },
        { cells: ["Isteʼmolchilarni xabardor qiladi", "3 ish kuni", "25-modda"], highlight: true },
        { cells: ["Toʻxtatish yoki muomaladan chiqarish haqida hisobot beradi", "15 ish kuni", "25-modda"] },
        { cells: ["Chaqirib olish haqida hisobot beradi", "20 ish kuni", "25-modda"] },
        { cells: ["Oʻzi aniqlagan nomuvofiqlik haqida xabar beradi", "3 kun", "27-modda"] },
      ],
      caption: "25-moddadagi muddatlar biznes organ qarorini ijro uchun qabul qilgan paytdan boshlab hisoblanadi.",
    },
    {
      type: "p",
      text: "Chaqirib olish faqat jiddiy xavf-xatar tugʻdiradigan tovar uchun mumkin va har doim narxni isteʼmolchiga toʻliq qaytarish bilan birga amalga oshiriladi. Chaqirib olingan tovar summasi zanjir boʻylab, uni operatordan sotib olgan kompaniyaga ham qaytariladi (25-modda).",
    },
    {
      type: "p",
      text: "Ayrim nashrlarda 20 ish kuni tovarni chaqirib olish muddati deb koʻrsatilgan. Qonun matniga koʻra 20 ish kuni chaqirib olish haqida hisobot berish muddati. Muomaladan chiqarish yoki chaqirib olishning oʻzi 15 ish kuni ichida amalga oshirilishi kerak.",
    },

    { type: "h2", text: "Jarimalar" },
    {
      type: "figures",
      items: [
        { value: "100–150", unit: "BHM", label: "Jiddiy xavf-xatarsiz (taxminan $3 600–5 500)" },
        { value: "300–600", unit: "BHM", label: "Jiddiy xavf-xatar (taxminan $11 000–22 000)" },
      ],
    },
    {
      type: "p",
      text: "Jarima tovarning nomuvofiqligi uchun emas, balki bozor nazorati organi qarorini bajarmaganlik uchun qoʻllaniladi. U faqat yuridik shaxslarga nisbatan qoʻllaniladi, jismoniy shaxslar maʼmuriy javobgarlikka tortiladi (35-modda).",
    },
    {
      type: "ul",
      items: [
        "Qarordan keyin bir oy ichida 50 foizi toʻlansa, qolgan qismi kechiriladi",
        "Yoki olti oy davomida teng qismlarda toʻlash mumkin: birinchi oyda oltidan bir qismi toʻlansa, boʻlib toʻlash avtomatik amal qiladi",
        "Jarimani toʻlash zararni qoplash va choralarni bajarishdan ozod qilmaydi",
      ],
    },
    {
      type: "p",
      text: "Agar biznes oʻz tashabbusi bilan muammo haqida xabar bergan, nomuvofiqlikni bartaraf etgan yoki tovarni muomaladan chiqarib chaqirib olgan va zararni ixtiyoriy qoplagan boʻlsa, jarima qoʻllanilmaydi. Uchala shart ham kerak (35-modda). Biznes, masalan, tovarni muomalaga oʻzi kiritmaganini yoki tovar uchinchi shaxslar harakati yoki boshqa operatorda notoʻgʻri saqlanishi sababli xavfli boʻlib qolganini isbotlasa ham javobgar boʻlmaydi (36-modda).",
    },
    {
      type: "p",
      text: "Nomuvofiq tovar inson hayoti yoki sogʻligʻiga zarar yetkazsa, sud belgilangan moddiy zararning jarohatda kamida beshdan bir qismi, nogironlikda yarmi va vafotda bir barobari miqdorida tovon undirishi mumkin (32-modda). Maʼnaviy zarar alohida qoplanadi (33-modda).",
    },
    {
      type: "p",
      text: "Dollardagi summalar 440 000 soʻmlik BHM va Markaziy bankning 2026-yil 22-dekabrdagi kursi boʻyicha. BHM odatda yiliga bir marta oʻzgaradi.",
    },

    { type: "h2", text: "Oʻtish davri: 2027-yil 20-iyundan 20-dekabrgacha" },
    {
      type: "p",
      text: "OʻRQ-1209-son Qonun 2027-yil 20-iyunda kuchga kiradi va texnik jihatdan tartibga solish toʻgʻrisidagi qonunni oʻzgartiradi. Bu oʻzgartirishlar OʻRQ-1207 kuchga kirgunga qadar amal qiladi (OʻRQ-1209, 7-modda). 2027-yil 20-dekabrda texnik jihatdan tartibga solish toʻgʻrisidagi qonun oʻz kuchini yoʻqotadi (OʻRQ-1207, 26-modda).",
    },
    {
      type: "p",
      text: "Shu olti oyda texnik reglament talablarini buzganlik uchun jarimalar sotilgan nomuvofiq tovar qiymatidan foizda hisoblanadi. Ular ishlab chiqaruvchi, uning vakolatli vakili, sotuvchi yoki import qiluvchiga qoʻllaniladi:",
    },
    {
      type: "table",
      head: ["Huquqbuzarlik", "Jarima, sotilgan tovar qiymatidan %"],
      rows: [
        { cells: ["Yorliqda chalgʻituvchi yoki toʻliq boʻlmagan maʼlumotlar", "30%"], bar: 0.3 },
        { cells: ["Ekspertiza boʻyicha nomuvofiqlik yoki majburiy muvofiqlik tasdigʻisiz sotish", "50%"], bar: 0.5 },
        { cells: ["Bir yil ichida takroran", "60% yoki 100%"], bar: 1 },
        { cells: ["Muomaladan chiqarish yoki tovarning kamida 60 foizini chaqirib olish haqidagi koʻrsatmani bajarmaslik", "100%"], bar: 1, highlight: true },
      ],
      caption: "Texnik jihatdan tartibga solish toʻgʻrisidagi qonunning 46-moddasi, OʻRQ-1209 tahririda. Ixtiyoriy toʻlanmasa, sud orqali qoʻllaniladi. Bir oy ichida 50 foizini toʻlash jarimani yopadi.",
    },
    {
      type: "p",
      text: "OʻRQ-1209 standartlarni ixtiyoriy qiladi: majburiy talablarni endi faqat texnik reglamentlar belgilaydi. Davlat inspektorlari namunalar olish va nomuvofiq tovarlarni, jumladan import qilinganlarini sotishni taqiqlash huquqini oladi.",
    },

    { type: "h2", text: "2027-yildan keyin texnik reglamentlar" },
    {
      type: "p",
      text: "Texnik jihatdan tartibga solish toʻgʻrisidagi qonun bekor qilingach, uning qoidalari OʻRQ-1207 ning 5-bobiga oʻtadi. Texnik reglamentlarni Vazirlar Mahkamasi tasdiqlaydi. Har birida oʻtish davri boʻlishi kerak, bu davrda muomaladagi tovarlarni taqiqlab boʻlmaydi (22-modda).",
    },
    {
      type: "p",
      text: "Muvofiqlikni notifikatsiyalangan organlar baholaydi. Ijobiy natijadan keyin biznes muvofiqlik deklaratsiyasini rasmiylashtiradi va reglament talab qilsa, milliy muvofiqlik belgisini qoʻyadi (24-modda). Reglament loyihasiga fikr bildirish uchun ikki oy beriladi (25-modda).",
    },
    {
      type: "p",
      text: "Koʻp narsa hali chiqmagan hukumat qarorlariga bogʻliq. Rasmiy eʼlon qilinganidan keyin olti oy ichida Vazirlar Mahkamasi muvofiqlikni baholash va milliy belgi tartibini (OʻRQ-1207, 30-modda), oʻn ikki oy ichida bozor nazorati organlari roʻyxati va jiddiy xavf-xatar mezonlarini (OʻRQ-1208, 41-modda) tasdiqlashi kerak. Ular chiqqach, maqolani toʻldiramiz.",
    },

    {
      type: "takeaway",
      title: "2027-yilda nima qilish kerak",
      items: [
        "Har bir tovar boʻyicha rolingizni aniqlang: ishlab chiqaruvchi, vakil, import qiluvchi, distribyutor yoki marketpleys",
        "Xavf-xatar tahlili va texnik hujjatlarni tayyorlang, import qiluvchining ularga kirishini kelishib oling",
        "Markirovkani tekshiring: partiya yoki seriya raqami, kontaktlar, oʻzbek tilidagi yoʻriqnoma",
        "Onlayn kartochkalarni OʻRQ-1207 ning 18-moddasiga moslang",
        "Shikoyat kanallari va ichki reyestr yarating",
        "Yetkazib berish va marketpleys shartnomalarida hujjatlarga kirish, hodisalar haqida xabar berish va chaqirib olish xarajatlarini belgilang",
        "3, 10 va 15 ish kunlik muddatlarga mos muomaladan chiqarish va chaqirib olish tartibini tayyorlang",
      ],
    },

    {
      type: "offer",
      title: "Biznesingizni yangi qoidalarga tayyorlaymiz",
      text: "Oʻzbekistondagi xorijiy ishlab chiqaruvchilar, import qiluvchilar va onlayn sotuvchilar bilan ishlaymiz.",
      items: [
        "Tovarlaringiz va yetkazib berish zanjiridagi rolingizni tahlil qilamiz",
        "Texnik hujjatlar, yorliqlar va onlayn kartochkalarni tekshiramiz",
        "Yetkazib berish, distribyutorlik va marketpleys shartnomalari shartlarini tayyorlaymiz",
        "Ichki xavfsizlik tizimi va chaqirib olish tartibini yoʻlga qoʻyamiz",
        "Nazorat tadbirlari, eʼtirozlar va shikoyatlarda manfaatlaringizni himoya qilamiz",
      ],
      button: { label: "Tovarlaringizni muhokama qilish", href: "/contact" },
      secondary: { label: "Telegramda yozish", href: "https://t.me/advizen" },
    },

    { type: "h2", text: "Manbalar" },
    {
      type: "sources",
      items: [
        {
          title: "OʻRQ-1207-son «Mahsulotlarning umumiy xavfsizligi toʻgʻrisida»gi Qonun",
          meta: "18.12.2026, 20.12.2027 dan kuchga kiradi",
          href: "https://lex.uz/docs/8673278",
        },
        {
          title: "OʻRQ-1208-son «Bozor nazorati toʻgʻrisida»gi Qonun",
          meta: "18.12.2026, 20.12.2027 dan kuchga kiradi",
          href: "https://lex.uz/docs/8673283",
        },
        {
          title: "OʻRQ-1209-son texnik jihatdan tartibga solish tizimini takomillashtirish munosabati bilan oʻzgartirishlar toʻgʻrisidagi Qonun",
          meta: "18.12.2026, 20.06.2027 dan kuchga kiradi",
          href: "https://lex.uz/docs/8673288",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Oʻzbekistonda mahsulot xavfsizligi toʻgʻrisidagi yangi qonunlar qachon kuchga kiradi?",
      answer:
        "OʻRQ-1207-son «Mahsulotlarning umumiy xavfsizligi toʻgʻrisida» va OʻRQ-1208-son «Bozor nazorati toʻgʻrisida»gi qonunlar 2027-yil 20-dekabrda, rasmiy eʼlon qilinganidan oʻn ikki oy oʻtib kuchga kiradi. Oʻtish davri uchun texnik jihatdan tartibga solish toʻgʻrisidagi qonunni oʻzgartiruvchi OʻRQ-1209-son Qonun 2027-yil 20-iyunda kuchga kiradi.",
    },
    {
      question: "Yangi qoidalar marketpleyslardagi tovarlarga taalluqlimi?",
      answer:
        "Ha. OʻRQ-1207 sotish usulidan qatʼi nazar, jumladan elektron tijoratga tatbiq etiladi (2-modda). Onlayn taklifda ishlab chiqaruvchi va import qiluvchi maʼlumotlari hamda oʻzbek tilidagi ogohlantirishlar, transchegaraviy savdoda esa xorijiy sotuvchi kontaktlari boʻlishi kerak (18-modda). Marketpleys xavfli tovarni koʻrsatmadan keyin ikki ish kuni ichida olib tashlaydi (19-modda).",
    },
    {
      question: "Bozor nazorati toʻgʻrisidagi qonunda qanday jarimalar bor?",
      answer:
        "Nazorat organi qarorini bajarmagan yuridik shaxs 100–150 BHM (taxminan $3 600–5 500), tovar jiddiy xavf-xatar tugʻdirsa 300–600 BHM (taxminan $11 000–22 000) miqdorida jarima toʻlaydi (35-modda). Bir oy ichida 50 foizi toʻlansa, qolgani kechiriladi, olti oy davomida boʻlib toʻlash ham mumkin. Biznes muammo haqida oʻzi xabar bergan, uni bartaraf etgan yoki tovarni chaqirib olgan va zararni qoplagan boʻlsa, jarima qoʻllanilmaydi.",
    },
    {
      question: "Xorijiy ishlab chiqaruvchiga Oʻzbekistonda vakil kerakmi?",
      answer:
        "OʻRQ-1207 ishlab chiqaruvchiga yozma ishonchnoma asosida harakat qiladigan Oʻzbekiston rezidenti, yaʼni vakolatli vakil orqali ishlash imkonini beradi (12-modda). Vakil boʻlsa ham, boʻlmasa ham, import qiluvchi tovarni sotuvdan oldin tekshirishi va texnik hujjatlar nusxalarini 10 yil saqlab, soʻrov boʻyicha oʻzbek tilida taqdim etishi shart (13-modda).",
    },
    {
      question: "2027-yildan keyin tovarlarni sertifikatlash kerakmi?",
      answer:
        "Muvofiqlikni baholash texnik reglament talab qilgan joyda saqlanadi. Notifikatsiyalangan organ ijobiy baho bergach, biznes muvofiqlik deklaratsiyasini rasmiylashtiradi va kerak boʻlsa, milliy muvofiqlik belgisini qoʻyadi (OʻRQ-1207, 24-modda). Standartlar ixtiyoriy boʻladi, majburiy talablarni texnik reglamentlar belgilaydi.",
    },
  ],
};

const article: Record<string, LocalizedArticle> = { en, ru, uz };

export default article;
