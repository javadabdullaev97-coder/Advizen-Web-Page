# Crypto and AI legal/business cases for short-video breakdowns (status as of mid-November 2026)

Legend used throughout:
- **[verified this session]** = fact confirmed in a search/fetch during this research run (link given).
- **[from prior knowledge, verify]** = well-established fact with a primary-source URL I am confident exists, but I did not re-open it in this session. The writer should click through before scripting numbers on screen.
- **RISK** = alleged, pending, appealed, or sources conflict. Do not state as settled fact in a reel.
- Hooks (RU), "why viewers care" and "UZ relevance" lines are editorial inferences, not sourced facts.

Uzbekistan background used for the UZ-relevance lines (general, not re-verified this session): crypto-asset turnover is licensed and supervised by the National Agency of Perspective Projects (NAPP / НАПП); under Presidential Resolution PP-3832 (3 July 2018) operations with crypto-assets are not treated as taxable for individuals/legal entities in the way ordinary income is; IT Park residents get a special tax regime; the country adopted an AI development strategy to 2030 in 2024 [from prior knowledge, verify the exact act number before citing].

---

## Key question 1: Which famous crypto cases work as "case → mistake → lesson" reels, with verified facts and current status?

### Takeaway
The strongest crypto stories all reduce to four teachable concepts: (1) client funds must be segregated (FTX, Celsius, QuadrigaCX), (2) custody/key management is the real product of an exchange (Mt. Gox, QuadrigaCX, Bybit), (3) KYC/AML is not optional even for the biggest player (Binance), and (4) "is this token a security?" decides who regulates you (Telegram, Ripple, Terra). Statuses moved a lot in 2025–2026: SBF lost his appeal (June 2026), CZ was pardoned (Oct 2025), Do Kwon got 15 years (Dec 2025), Mt. Gox pushed repayment to Oct 2027.

### Cited Findings

#### 1. FTX and Sam Bankman-Fried (2022–2026)
- **Parties:** United States v. Samuel Bankman-Fried (S.D.N.Y.); FTX, Alameda Research.
- **What happened:** FTX froze withdrawals in November 2022; customer money had been routed to the affiliated trading firm Alameda and spent. SBF convicted on 7 counts (Nov 2023), sentenced on 28 March 2024 to 25 years and ordered to forfeit ~$11bn; DOJ put customer losses at ~$8bn — [DOJ SDNY press release](https://www.justice.gov/usao-sdny/pr/samuel-bankman-fried-sentenced-25-years-his-orchestration-multiple-fraudulent-schemes) [from prior knowledge, verify].
- **Status 2026:** The Second Circuit unanimously affirmed the conviction and 25-year sentence on 12 June 2026; it held prosecutors did not need to prove intent to cause economic loss, that later appreciation of assets is irrelevant to fraud, and rejected his challenge to the $11bn forfeiture — [Courthouse News](https://www.courthousenews.com/second-circuit-denies-sam-bankman-frieds-bid-to-overturn-ftx-crypto-fraud-conviction/); [Litigation Logic](https://www.litigationlogic.io/law-policy/bankman-fried-second-circuit-appeal-ruling-2026/) [verified this session]. Remaining route: Supreme Court cert petition — [Crypto Economy](https://crypto-economy.com/no-more-appeals-sam-bankman-frieds-legal-options-collapse-to-one-last-route/).
- **RISK:** One outlet gave a different decision date (4 August); most sources say 12 June 2026. Also persistent public speculation about a Trump pardon for SBF — unconfirmed, do not claim.
- **Mistake / concept:** commingling and misuse of customer funds; no segregation; no independent board/CFO; related-party exchange + trading firm. Argument "customers got repaid later" was rejected by the appeals court — great lesson line.
- **Hook (RU):** «Он вернул деньги клиентам — и всё равно получил 25 лет. Почему?»
- **Why viewers care:** anyone who keeps money on an exchange/broker/app is exposed to exactly this.
- **UZ relevance:** NAPP-licensed providers are expected to keep client assets separate; lesson for any Uzbek fintech, payment agent or investment platform: client money ≠ company money (accounting segregation, separate accounts).

#### 2. Binance and Changpeng "CZ" Zhao (2023–2025)
- **Parties:** DOJ, Treasury (FinCEN, OFAC), CFTC v. Binance and Zhao.
- **What happened:** In November 2023 Binance agreed to a ~$4.3bn resolution and CZ pleaded guilty to failing to maintain an effective AML program — [DOJ press release](https://www.justice.gov/opa/pr/binance-and-ceo-plead-guilty-federal-charges-4b-resolution) [from prior knowledge, verify]. CZ served four months in prison in 2024, stepped down as CEO but kept his controlling stake — [Gulf News](https://gulfnews.com/business/markets/trump-pardons-binance-founder-changpeng-zhao-citing-unfair-crypto-prosecution-1.500318941); [TechCrunch](https://techcrunch.com/2025/10/23/trump-pardons-binance-founder-changpeng-zhao) [verified this session].
- **Pardon:** President Trump pardoned CZ on 23 October 2025 (announced by the White House; first reported by WSJ) — [Fortune](https://fortune.com/crypto/2025/10/23/binance-changpeng-zhao-cz-pardon-president-donald-trump/) [verified this session]. The pardon covers Zhao personally, not Binance the company; DOJ has not said whether the corporate settlement obligations could be revisited — [Fortune](https://fortune.com/crypto/2025/10/23/binance-changpeng-zhao-cz-pardon-president-donald-trump/); [FinanceFeeds](https://financefeeds.com/cz-pardoned-by-trump-after-binances-4-3b-settlement/).
- **RISK:** Criticism (e.g., Sen. Warren) links the pardon to Binance's dealings with a Trump-family crypto venture — political allegation, present as "critics say" — [Reuters via Yahoo](https://www.yahoo.com/news/articles/trump-pardons-convicted-binance-founder-202135684.html).
- **Concept:** KYC/AML, sanctions screening, "compliance as a cost centre" vs. existential risk.
- **Hook (RU):** «Самая большая криптобиржа мира заплатила $4,3 млрд — из-за того, что не проверяла клиентов».
- **Why viewers care:** explains why apps ask for passport selfies and freeze transfers.
- **UZ relevance:** Uzbekistan's AML law and NAPP rules require KYC for crypto service providers; same lesson for banks, payment orgs and anyone onboarding foreign clients.

#### 3. Terra/Luna and Do Kwon (2022–2025)
- **What happened:** TerraUSD (algorithmic stablecoin) and Luna collapsed in May 2022, wiping out ~$40bn. Kwon was arrested in Montenegro (2023), extradited to the US, pleaded guilty, and on 11 December 2025 Judge Paul Engelmayer sentenced him to 15 years — above the 12 years prosecutors asked for; the judge called the fraud "epic" and "generational" — [The Block](https://www.theblock.co/amp/post/382204/terraform-labs-founder-do-kwon-sentenced-to-15-years-over-40-billion-terra-luna-collapse-inner-city-press); [TechRepublic](https://www.techrepublic.com/article/news-do-kwon-crypto-fraud/) [verified this session].
- **Transfer:** He can apply to transfer to South Korea after serving half the sentence, with credit for ~17 months in Montenegrin custody; prosecutors said they'd support it if he complies with the plea; he may face further charges in Korea — [The Standard HK](https://www.thestandard.com.hk/finance/article/319143/TerraUSD-creator-Do-Kwon-sentenced-to-15-years-over-US40-billion-crypto-collapse) [verified this session].
- **RISK:** Korean prosecution outcome pending/unknown.
- **Concept:** "stable" is a marketing word, not a legal guarantee; misrepresentation (a 2021 de-peg was secretly propped up by a trading firm — per SEC/DOJ allegations he admitted in plea; verify wording); disclosure.
- **Hook (RU):** «$40 млрд исчезли за неделю. Монета называлась "стабильной"».
- **UZ relevance:** stablecoins are among the most-used crypto instruments in Central Asia for cross-border payments — explain what backs a stablecoin.

#### 4. Telegram (TON / Grams) vs SEC (2019–2020)
- **What happened:** Telegram raised ~$1.7bn selling future "Grams"; SEC obtained an injunction (2020). Telegram agreed to return ~$1.224bn to investors and pay an $18.5m civil penalty; TON was abandoned by Telegram — [SEC press release 2020-146](https://www.sec.gov/news/press-release/2020-146) [from prior knowledge, verify].
- **Concept:** Howey test — selling tokens to investors before the network exists = investment contract; "SAFT" structure didn't save it.
- **Hook (RU):** «Telegram пришлось вернуть инвесторам $1,2 млрд. Из-за одного теста из 1946 года».
- **Why viewers care:** Telegram is the default messenger in Uzbekistan/CIS; TON is now heavily promoted inside Telegram (independent community project) — high familiarity.
- **UZ relevance:** any token/ICO-style fundraising by an Uzbek startup touches securities and NAPP rules — get the structure right before raising.

#### 5. Ripple vs SEC (2020–2025)
- **What happened:** SEC sued Ripple (Dec 2020) for unregistered XRP sales. Judge Analisa Torres (13 July 2023) held institutional sales (~$728.9m) were investment contracts but programmatic exchange sales to the public were not — [court opinion, SDNY](https://www.nysd.uscourts.gov/sites/default/files/2023-07/SEC%20vs%20Ripple%207-13-23.pdf) [from prior knowledge, verify]. Final judgment (Aug 2024) imposed a ~$125m penalty. In 2025 the SEC under new leadership sought to cut the penalty; the court declined, and both sides then dropped their appeals, leaving the $125m judgment in place (mid-2025) [from prior knowledge, verify with Reuters].
- **Concept:** what is a security depends on how and to whom it is sold, not on the token's code.
- **Hook (RU):** «Один и тот же токен — ценная бумага для одних покупателей и не ценная бумага для других».
- **RISK:** exact final penalty mechanics (escrow release, reduced amount request) — confirm before stating.

#### 6. Mt. Gox (2014–2027)
- **What happened:** Tokyo exchange handling the majority of bitcoin trades collapsed in 2014 after hackers drained ~850,000 BTC over years (around 200,000 later found) [from prior knowledge, verify]. Repayments started 2024. On 27 Oct 2025 the deadline moved to Oct 2026; trustee still held ~34,689 BTC (~$4bn) — [The Block](https://www.theblock.co/post/376205/mt-gox-postpones-repayment-deadline); [Decrypt](https://decrypt.co/346053/mt-gox-pushes-back-bitcoin-repayments-by-another-year) [verified this session].
- **Status Oct 2026:** The Tokyo District Court approved another extension to 31 Oct 2027 (sixth since 2023); ~34,400 BTC (~$2.8bn) still held — [Cointelegraph](https://cointelegraph.com/news/mt-gox-creditor-repayment-deadline-extended-2027) [verified via search snippet; open to confirm].
- **Concept:** hot-wallet security, reconciliation (losses went unnoticed for years), insolvency waterfall — creditors waiting 13 years.
- **Hook (RU):** «Люди ждут свои биткоины уже 12 лет. И срок снова перенесли».

#### 7. QuadrigaCX (2018–2020)
- **What happened:** Founder Gerald Cotten died in India in December 2018; the exchange said only he controlled the cold wallets. The Ontario Securities Commission concluded (2020) that it was largely fraud: ~76,000 clients lost at least C$169m, ~C$115m of it due to Cotten's own fraud (fake accounts, trading with client assets); the "cold wallets" were mostly empty — [OSC QuadrigaCX review](https://www.osc.ca/en/news-events/news/osc-releases-report-quadrigacx-investigation) [from prior knowledge, verify URL and figures]. Netflix documentary "Trust No One: The Hunt for the Crypto King" (2022) [from prior knowledge].
- **Concept:** key-person risk, single-signature custody, no audit, no board oversight; segregation again.
- **Hook (RU):** «Основатель биржи умер — и вместе с ним "умерли" $190 млн клиентов. Но всё было не так просто».
- **RISK:** conspiracy theories that Cotten faked his death are unproven; do not imply.

#### 8. Celsius Network and Alex Mashinsky (2022–2025)
- **What happened:** Crypto "yield" lender froze withdrawals June 2022, bankrupt July 2022 (~$4.7bn later cited in FTC settlement). Mashinsky pleaded guilty (Dec 2024) and was sentenced on 8 May 2025 to 12 years — [DOJ SDNY](https://www.justice.gov/usao-sdny/pr/former-ceo-celsius-network-alex-mashinsky-sentenced-12-years-prison) [from prior knowledge, verify URL].
- **Concept:** a "deposit with 18% yield" that isn't a bank deposit; who owns your coins under the terms of use (the bankruptcy court held "Earn" assets belonged to Celsius) [from prior knowledge, verify].
- **Hook (RU):** «"Безопаснее банка" — говорил он. Получил 12 лет».
- **UZ relevance:** high-yield "staking"/"deposit" offers aimed at Uzbek users; read the ToS — who owns the asset.

#### 9. (Extra) Bybit hack, February 2025
- ~$1.5bn in ETH stolen from a Bybit cold wallet; FBI attributed it to North Korea's Lazarus Group ("TraderTraitor") [from prior knowledge, verify: FBI PSA Feb 2025 https://www.ic3.gov/PSA/2025/PSA250226]. Exchange covered client losses.
- **Concept:** custody/multisig UI attack; counterpoint to Mt. Gox — exchange with reserves survived.
- **Hook (RU):** «Крупнейшее ограбление в истории — $1,5 млрд за минуты. И клиенты не потеряли ни цента».

### Inferences
- Best crypto openers for an Uzbek audience: Telegram/TON (familiar brand), FTX (appeal lost in 2026 = fresh news peg), Binance/CZ pardon (political twist), Mt. Gox (2027 extension = news peg).
- "Repaid customers ≠ innocent" (SBF appeal) is a strong counter-intuitive hook that also sells Advizen's compliance services.

### Gaps
- Several primary URLs (DOJ, SEC, OSC) are from prior knowledge, not reopened this session; verify before on-screen citation.
- Ripple final 2025 settlement mechanics not re-verified this session.
- Whether SBF has filed a Supreme Court cert petition by Nov 2026: not found.

---

## Key question 2: Which famous AI legal and business cases work as breakdowns, and what is their current status?

### Takeaway
The AI cases teach governance and IP: nonprofit control and capped profit (OpenAI/Musk), board power (Altman ouster), investor rights (Microsoft), copyright/fair use (NYT, Getty, Anthropic), right of publicity (Johansson), and deal structuring to avoid merger review (Inflection, Character.AI). The two biggest 2026 news pegs: Musk lost his jury trial against OpenAI on statute-of-limitations grounds (18 May 2026) and the $1.5bn Anthropic authors settlement got final approval (20 July 2026).

### Cited Findings

#### 10. Musk vs OpenAI / Altman (2024–2026)
- **Parties:** Elon Musk v. Samuel Altman, OpenAI, Microsoft et al., N.D. Cal. No. 4:24-cv-04722, Judge Yvonne Gonzalez Rogers — [Wikipedia summary](https://en.wikipedia.org/wiki/Musk_v._Altman) [verified this session].
- **Claims:** Musk (who contributed ~$44m 2016–2020) alleged OpenAI broke its founding nonprofit commitment. Suit first filed Feb 2024; claims for false advertising and breach of fiduciary duty dismissed 1 May 2025, fraud and unjust enrichment proceeded; OpenAI countersued (April 2025) alleging harassment — [Wikipedia](https://en.wikipedia.org/wiki/Musk_v._Altman). In January 2026 Musk sought up to $134bn in damages from OpenAI and Microsoft — [Bloomberg](https://www.bloomberg.com/news/articles/2026-01-17/musk-seeks-up-to-134-billion-damages-from-openai-microsoft) [headline verified]; in April 2026 he amended to ask that damages go to OpenAI's charity and that Altman be removed — [Wikipedia](https://en.wikipedia.org/wiki/Musk_v._Altman).
- **Trial:** Jury selection 27 April 2026; Musk testified 28–30 April (asked if xAI distilled OpenAI models for Grok, answered "Partly"); Satya Nadella testified 11 May — [Wikipedia](https://en.wikipedia.org/wiki/Musk_v._Altman). Court audio streamed on YouTube — [Tubefilter](https://www.tubefilter.com/2026/05/04/elon-musk-sam-altman-trial-broadcast-live-youtube/).
- **Verdict:** 18 May 2026 — a unanimous nine-person jury found Musk's claims time-barred after less than two hours; Altman, Brockman, OpenAI and Microsoft not liable; merits of "betraying the mission" never decided — [NPR](https://www.npr.org/2026/05/18/nx-s1-5822366/musk-altman-openai-jury-verdict-claims-dismissed); [NBC News](https://www.nbcnews.com/tech/tech-news/openai-elon-musk-case-verdict-rcna345655); [Al Jazeera](https://www.aljazeera.com/news/2026/5/18/elon-musk-loses-lawsuit-against-openai) [verified this session]. Musk said he will appeal; the judge noted limitations was a factual issue, making appeal uphill — [Al Jazeera explainer](https://www.aljazeera.com/news/2026/5/19/musk-vs-altman-what-to-know-about-the-openai-verdict).
- **RISK:** Fortune described the jury verdict as advisory (judge decides equitable claims) — [Fortune](https://fortune.com/2026/05/18/jury-rules-against-elon-musk-in-suit-against-openai/); final judgment and appeal filing status as of Nov 2026 not confirmed. Mark "appeal expected/pending".
- **Restructuring (the background):** On 28 Oct 2025 OpenAI completed its recapitalization: nonprofit OpenAI Foundation controls OpenAI Group PBC; Foundation holds ~26%, Microsoft ~27% (~$135bn, down from 32.5%), employees/investors ~47%; Microsoft keeps IP access through 2032 including AGI models verified by an independent panel; Delaware and California AGs did not object, with conditions on board independence — [Fortune](https://fortune.com/2025/10/28/openai-for-profit-restructuring-microsoft-stake/); [AP via Washington Times](https://www.washingtontimes.com/news/2025/oct/28/openai-says-new-profit-business-structure-adjusts-partnership/); [Built In](https://builtin.com/articles/openai-new-corporate-structure) [verified this session]. Earlier, on 5 May 2025, OpenAI had abandoned a plan to escape nonprofit control — [Wikipedia](https://en.wikipedia.org/wiki/Musk_v._Altman).
- **Concepts:** nonprofit governance, capped-profit → PBC, statute of limitations (the biggest lesson: he waited too long), donation vs. investment (Musk's $44m gave him no equity).
- **Hook (RU):** «Маск дал OpenAI $44 млн и потребовал $134 млрд. Присяжные решили за 2 часа».
- **Why viewers care:** Musk + ChatGPT = two of the most famous names on Earth; universal "I gave money, got nothing" story.
- **UZ relevance:** donation vs. share contribution; documenting founder agreements (устав, корпоративный договор); limitation periods (исковая давность) apply in Uzbekistan too — general 3-year period under the Civil Code [from prior knowledge, verify].

#### 11. Sam Altman's ouster and return — governance angle only (Nov 2023)
- Board removed Altman on 17 Nov 2023 saying he was "not consistently candid in his communications" — [OpenAI announcement](https://openai.com/index/openai-announces-leadership-transition/) [from prior knowledge, verify]. Within ~5 days he was reinstated with a new board after most employees threatened to leave and Microsoft offered to hire them [from prior knowledge, verify with Reuters/The Verge].
- **Concept:** a nonprofit board legally owes duty to the mission, not investors — it could fire the CEO without Microsoft's consent; but economic power (employees, the investor) overrode legal power. Led directly to the 2025 restructuring.
- **Hook (RU):** «Совет директоров уволил CEO самой горячей компании мира. Через 5 дней уволили совет».

#### 12. Microsoft's investment structure in OpenAI (2019–2025)
- Microsoft invested $1bn in 2019 and roughly $13bn in total, into the capped-profit LP (first-round returns capped at 100x) [from prior knowledge, verify]. Post-Oct 2025: ~27% of OpenAI Group PBC worth ~$135bn; IP rights through 2032; AGI declaration verified by an independent expert panel — [Fortune](https://fortune.com/2025/10/28/openai-for-profit-restructuring-microsoft-stake/) [verified this session].
- In the Musk trial, the jury also rejected the claim that Microsoft aided and abetted breach (time-barred) — [NPR](https://www.npr.org/2026/05/18/nx-s1-5822366/musk-altman-openai-jury-verdict-claims-dismissed).
- **Concept:** profit participation without control; capped-profit units; "AGI clause" as contract trigger.
- **Hook (RU):** «Microsoft вложил $13 млрд и не получил ни одного места с правом голоса. Как так?» (RISK: board-observer seat existed 2023–2024; phrase carefully.)

#### 13. New York Times vs OpenAI and Microsoft (2023–ongoing)
- Filed Dec 2023; in March 2025 Judge Sidney Stein let the core copyright claims proceed — [NPR](https://npr.org/2025/03/26/nx-s1-5288157/new-york-times-openai-copyright-case-goes-forward) [verified this session]. Consolidated as In re OpenAI Copyright Litigation, No. 25-md-3143 (SDNY).
- 2026: Stein affirmed an order requiring OpenAI to produce 20 million de-identified ChatGPT logs (Jan 2026); cross-motions for summary judgment on fair use filed ~4 Sept 2026; no fair-use ruling and no trial date as of late Oct 2026; a sanctions motion over alleged evidence deletion pending — [AI Vortex tracker](https://www.aivortex.io/legal/ai-case-law/nyt-v-openai/); [AI Lawsuit Tracker](https://ailawsuittracker.com/cases/new-york-times-v-openai/) [verified this session; trackers, not dockets].
- **RISK: PENDING.** Dates come from trackers; confirm on the docket.
- **Concept:** fair use (transformative use vs. market substitution); output "regurgitation"; data-retention duties in litigation.
- **Hook (RU):** «New York Times требует уничтожить ChatGPT. Суд вот-вот решит».(soften "уничтожить" — NYT sought destruction of models trained on its works per its complaint; verify).

#### 14. Getty Images vs Stability AI — UK High Court (judgment 4 Nov 2025)
- [2025] EWHC 2863 (Ch), Joanna Smith J. The court held model weights can be an "article" but Stable Diffusion is not an "infringing copy" because it does not store Getty's works; secondary infringement claim failed entirely; Getty won only a narrow trade-mark point on historic watermark outputs; primary training claims had been dropped during trial (training happened outside the UK) — [AIPPI](https://www.aippi.org/news/getty-images-v-stability-ai-uk-high-court-finds-no-secondary-copyright-infringement-in-landmark-genai-ruling/); [CMS tracker](https://cms.law/en/gbr/publication/artificial-intelligence-and-copyright-case-tracker/united-kingdom-getty-images-us-inc-ors-v-stability-ai-ltd2) [verified this session].
- **Appeal:** Getty granted permission to appeal on secondary infringement — [Burges Salmon](https://www.burges-salmon.com/articles/102lydc/getty-images-v-stability-ai-getty-granted-permission-to-appeal). **RISK:** CMS tracker wording suggests Stability was granted leave (17 Dec 2025) — conflict; Court of Appeal outcome not found.
- **Concept:** territoriality of copyright (where training happens matters), "model ≠ copy".
- **Hook (RU):** «Getty судилась за 12 млн фото — и проиграла почти всё. Из-за того, где обучали ИИ».

#### 15. Scarlett Johansson's voice vs OpenAI (May 2024)
- OpenAI demoed a ChatGPT voice "Sky"; Altman posted "her"; Johansson said she had declined OpenAI's offer to voice it and hired counsel; OpenAI paused Sky and said it was a different actress — [NPR](https://www.npr.org/2024/05/20/1252495087/openai-pulls-ai-voice-that-was-compared-to-scarlett-johansson-in-the-movie-her) [from prior knowledge, verify].
- **RISK:** No lawsuit was filed — it's a dispute, not a case. Frame as "what would a court look at": US right-of-publicity precedent on sound-alike voices (Midler v. Ford, 1988) [from prior knowledge].
- **Concept:** right of publicity / personality rights; one tweet as evidence of intent.
- **Hook (RU):** «Она сказала "нет". Они сделали голос, похожий на неё. Один твит всё испортил».
- **UZ relevance:** deepfake ads with Uzbek celebrities/bloggers; image rights under civil law (right to one's image) — general.

#### 16. Bartz v. Anthropic — $1.5bn authors settlement (2024–2026)
- Judge William Alsup (June 2025) held training on lawfully acquired books was fair use, but downloading pirated copies was not; case settled for $1.5bn, preliminary approval Sept 2025 — [Jurist](https://www.jurist.org/news/2026/07/judge-approves-record-1-5-billion-settlement-involving-anthropic/) [verified this session].
- Final approval 20 July 2026 by Judge Araceli Martínez-Olguín (after Alsup retired); ~$3,000–3,100 per work across ~480,000–500,000 works; >91% claims rate per Anthropic; fee award reported ~$101m vs. $187.5m requested — [Bloomberg Law](https://news.bloomberglaw.com/ip-law/anthropic-authors-1-5-billion-deal-receives-final-approval); [Techstrong](https://techstrong.ai/articles/federal-judge-approves-landmark-1-5-billion-anthropic-copyright-settlement/) [verified this session].
- **RISK:** per-work and fee figures differ across reports; some authors opted out to sue separately.
- **Concept:** fair use vs. piracy — the *source* of training data, not the training itself, created the liability. Note: Advizen should disclose if it uses Claude (Anthropic product) in production — conflict-of-interest optics.
- **Hook (RU):** «Обучать ИИ на книгах — законно. Скачать эти книги с пиратского сайта — $1,5 млрд».

#### 17. "Acqui-hire / license" deals: Microsoft–Inflection, Google–Character.AI (2024–2026)
- **Google–Character.AI (Aug 2024):** ~$2.7bn non-exclusive licence; co-founders Noam Shazeer and Daniel De Freitas rejoined Google; Google said it holds no ownership stake. DOJ antitrust enforcers examined (2025) whether the deal was structured to avoid merger review; no wrongdoing alleged — [Bloomberg Law](https://news.bloomberglaw.com/antitrust/google-faces-doj-antitrust-probe-over-deal-for-ai-technology); [Reuters via Yahoo](https://finance.yahoo.com/news/us-doj-probing-google-over-150045054.html) [verified this session]. **RISK:** probe outcome unknown.
- **Spin-off liability:** In January 2026 Character.AI, its founders and Google agreed to settle five lawsuits over teen suicides/self-harm (incl. Megan Garcia's case re 14-year-old Sewell Setzer III); terms confidential; Google was pulled in via the $2.7bn deal — [CNN via KVIA](https://kvia.com/news/business-technology/cnn-business-consumer/2026/01/07/character-ai-and-google-agree-to-settle-lawsuits-over-teen-mental-health-harms-and-suicides/); [WTOP/AP](https://wtop.com/national/2026/01/google-and-chatbot-maker-character-to-settle-lawsuit-alleging-chatbot-pushed-teen-to-suicide/) [verified this session].
- **Microsoft–Inflection (March 2024):** Microsoft hired Mustafa Suleyman and most staff and paid ~$650m (licence + waiver of claims) [from prior knowledge, verify]; UK CMA found it was a "relevant merger situation" but cleared it (Sept 2024) — [CMA case page](https://www.gov.uk/cma-cases/microsoft-slash-inflection-ai-inquiry) [from prior knowledge, verify].
- **Concept:** acqui-hire structured as licence + hiring to avoid HSR/merger filing; but regulators can still review, and you may still inherit liability.
- **Hook (RU):** «Google заплатил $2,7 млрд за компанию — но формально её не купил. Зачем?»
- **UZ relevance:** Uzbekistan's competition law has merger-control thresholds; "buying the team, not the company" also raises employment, IP assignment and tax questions (licence royalty vs. share deal; withholding tax on royalties to non-residents).

#### 18. Nvidia antitrust (2024–2026)
- China's SAMR said (Sept 2025) a preliminary probe found Nvidia violated anti-monopoly law by not fully meeting conditions attached to its 2020 Mellanox approval; probe opened Dec 2024; possible fines 1–10% of prior-year China sales — [Fortune](https://fortune.com/2025/09/15/china-nvidia-mellanox-antitrust-trade-trump-tariffs-talks-beijing-washington/); [DCD](https://www.datacenterdynamics.com/en/news/chinese-regulator-says-nvidias-mellanox-acquisition-violated-antitrust-law-as-govt-opens-two-separate-chip-probes-ahead-of-china-us-trade-talks/) [verified this session].
- **RISK:** preliminary finding, widely seen as trade-talk leverage; no final penalty found. US DOJ probe: no current reporting found. Lower priority for reels — less "human".
- **Concept:** merger conditions (behavioural remedies) survive closing for years.

### Inferences
- The two best AI reels: Musk v OpenAI (huge names, clean lesson "limitation periods") and Anthropic $1.5bn (clean lesson "data source matters"). Character.AI is emotionally strong but sensitive (teen suicide) — handle soberly or skip.
- The acqui-hire topic is the most "B2B-useful" for Advizen clients (deal structuring, tax on licence payments).

### Gaps
- Musk appeal filing/final judgment status after May 2026 not confirmed.
- Getty appeal direction (Getty vs Stability as appellant) conflicting; no Court of Appeal date found.
- Microsoft–Inflection $650m and CMA details not re-verified this session.

---

## Key question 3: What other big 2025–2026 cases are worth adding?

### Takeaway
Several 2025–2026 cases extend the list to 20+ and give fresh news pegs, mostly in AI copyright and "license-not-acquire" deals. All below are [from prior knowledge, verify] — I did not re-check them this session because of the tool-call budget.

### Cited Findings
- **19. Thomson Reuters v. Ross Intelligence (Feb 2025):** Judge Stephanos Bibas (D. Del.) held that copying Westlaw headnotes to train a competing legal-AI tool was not fair use — first major US AI fair-use loss; interlocutory appeal to the Third Circuit [from prior knowledge, verify; RISK pending appeal]. Hook: «Первый ИИ, который проиграл суд за обучение на чужих данных — юридический».
- **20. Disney & Universal v. Midjourney (filed June 2025):** studios sued over images of their characters [from prior knowledge, verify; RISK pending]. Hook: «Disney подал в суд на ИИ, который рисует Шрека и Йоду».
- **21. Meta–Scale AI (June 2025):** Meta took a 49% non-voting stake for ~$14.3bn and hired CEO Alexandr Wang — avoids control and thus classic merger review [from prior knowledge, verify].
- **22. Google–Windsurf (July 2025):** ~$2.4bn licence + hiring CEO after OpenAI's ~$3bn acquisition fell through [from prior knowledge, verify].
- **23. Nvidia–Groq (Dec 2025):** reported ~$20bn non-exclusive licence plus hiring of Groq leadership — largest "license + hire" deal [from prior knowledge, verify; RISK].
- **24. Tornado Cash / Roman Storm (Aug 2025):** jury convicted on conspiracy to operate an unlicensed money-transmitting business, hung on money-laundering and sanctions counts [from prior knowledge, verify; RISK post-trial]. Concept: is code a financial service?

### Inferences
- A "license-not-acquire" mini-series (Inflection → Character.AI → Scale → Windsurf → Groq) would be unique content in Russian-language business media.

### Gaps
- None of items 19–24 verified this session; check Reuters/The Verge before scripting.

---

## Key question 4: Which of these topics have high search or viral interest?

### Takeaway
Hard evidence is thin, but what exists points to FTX/SBF and Musk-vs-Altman as the clear peaks; general crypto search interest was low in 2026, so crypto reels need a fresh hook (appeal loss, pardon, Mt. Gox delay) rather than relying on topic interest alone.

### Cited Findings
- "Sam Bankman-Fried" hit Google Trends 100 in the FTX crash week (13–19 Nov 2022) and was still 81 in mid-Dec 2022 — [Cointelegraph](https://cointelegraph.com/news/ftx-collapse-drives-curiosity-around-sam-bankman-fried-google-data-shows); his trial in 2023 did not surpass the collapse peak — [Bitcoin.com News](https://news.bitcoin.com/sam-bankman-frieds-digital-footprint-jumps-amid-trial-but-fails-to-surpass-ftx-collapse-peak) [verified via search snippet].
- The FTX collapse raised overall crypto search interest by ~3.6 points, equal to the combined effect of Luna, Celsius and 3AC collapses — [crypto search analysis via search snippet](https://cryptotrader.tax/blog/year-in-crypto-search-2022) (secondary).
- Crypto search interest hit a one-year low in 2026 (~70 points below an Aug 2025 peak) — [crypto.news](https://crypto.news/why-crypto-search-interest-hit-a-one-year-low-in-2026/); but fear searches ("Bitcoin going to zero", "Bitcoin dead") spiked in early 2026 to post-FTX highs — [Cointelegraph](https://cointelegraph.com/news/bitcoin-going-to-zero-searches-spike-extreme-fear); [Stocktwits](https://stocktwits.com/news-articles/markets/cryptocurrency/bitcoin-is-dead-searches-spike-on-google-to-post-ftx-highs-but-traders-not-over-with-crypto-yet/cZRF6dFR4xy).
- Musk v Altman: the court's YouTube audio stream drew almost 13,000 views on the day Altman testified; the overflow room hit capacity the day Musk testified — [Yahoo News](https://www.yahoo.com/news/articles/elon-musk-v-sam-altman-162157144.html); [Tubefilter](https://www.tubefilter.com/2026/05/04/elon-musk-sam-altman-trial-broadcast-live-youtube/); verdict covered by NPR, NBC, Al Jazeera, Fortune same day (links above).
- QuadrigaCX has mainstream reach via a Netflix documentary (2022) [from prior knowledge].

### Inferences
- Ranking for reels (interest × freshness × lesson clarity): 1) Musk vs OpenAI; 2) FTX/SBF appeal loss; 3) Anthropic $1.5bn; 4) Binance/CZ pardon; 5) Telegram/TON (local familiarity); 6) QuadrigaCX (mystery); 7) Johansson voice; 8) Google–Character.AI acqui-hire; 9) Do Kwon; 10) Mt. Gox.
- For Russian-speaking CIS audiences, Telegram, Binance and Durov-related topics likely outperform US-only stories (inference; no regional data found).

### Gaps
- No direct Google Trends data for Uzbekistan/Russian-language queries; no view counts for specific viral YouTube explainers were verified. Suggest the owner check Google Trends (region: Uzbekistan) for "FTX", "Binance", "Маск OpenAI", "Telegram TON" before finalizing the calendar.
