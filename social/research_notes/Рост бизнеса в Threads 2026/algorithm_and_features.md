# Threads algorithm, distribution and product features (state as of 15 Dec 2026)

Scope: how a post gets reach on Threads today, and which features a brand account can use. Written for a small B2B consultancy in Tashkent (Russian-language posts, new account linked to a new Instagram profile).

Source labels used below:
- **[Meta]** = primary Meta source (newsroom about.fb.com, Transparency Center, developer docs, Meta for Business).
- **[Press]** = trade press reporting Meta/Mosseri statements (TechCrunch, Engadget, Social Media Today, 9to5Mac).
- **[Unofficial]** = creator/agency/tool-vendor blogs. Not confirmed by Meta.

Research ran on 15 Dec 2026. Two key primary documents are very fresh: the Transparency Center "Instagram Threads Feed AI system" card (updated 14 Dec 2026) and the Meta newsroom guide "Learn How to Make Your Posts Go Further on Threads" (7 Dec 2026). Both outrank older blog claims.

---

## 1. How the For You and Following feeds work, and what ranking signals Meta has named

### Takeaway
The default Threads feed (For You) is a personalized ML ranking of a pool of public posts plus all posts from followed accounts. Meta names predicted actions (like, reply, share, follow, save, time spent, scroll-past, hide/mute/report) but publishes **no weights**. Its December 2026 guidance says early response decides wider spread, replies are standalone recommendable posts, and specificity plus a relevant community/topic tag help matching. The Following tab is a pure reverse-chronological feed of followed accounts.

### Cited Findings

**Transparency Center system card (primary, updated 14 Dec 2026)** — [Meta: Instagram Threads Feed AI system](https://transparency.meta.com/features/explaining-ranking/ig-threads-feed/)
- Three steps: (1) gather inventory = "a portion of public Threads content" + all posts from accounts you follow; (2) use signals (your interests, your engagement with similar accounts/content, how others engaged with the post **and its replies**); (3) rank: "Content that the system predicts will provide more value for you is shown higher in your feed." [Meta]
- 10 predicted actions listed: like; scroll past rather than engage; "interested" vs "not interested"; open the share menu; reply; block/mute/report; tap the author's profile and then like a post; take a screenshot; follow the author; time spent viewing a post. [Meta]
- Reposts and quote posts are **not** listed as separate predictions on the card. Profile visits appear only inside "tap profile then like" and "follow". [Meta]
- Example signals per prediction: for *like* — time spent viewing feed posts in the past week, posts liked in the last 15 minutes, how often you like this author; for *share* — view count, how many people liked it, shares outside Threads; for *reply* — your replies over the past week, post position in feed, how often you viewed this account; for *follow* — whether the post is recommended or from a followed account. [Meta]
- Signal importance is not ranked; the models and inputs "change frequently." [Meta]
- Integrity: the system predicts whether a post may be low quality or break rules and "ranks those posts lower." It also spaces out posts from the same account for variety. [Meta]
- The "Following" option shows only followed accounts in reverse chronological order, with no recommended content. [Meta]
- User controls listed: block, unfollow, mute, Interested/Not interested, Following-only view, **Your Algo**, report. [Meta]

**Meta newsroom guide, 7 Dec 2026 (primary)** — [Meta: Learn How to Make Your Posts Go Further on Threads](https://about.fb.com/news/2026/12/how-to-make-your-posts-go-further-on-threads/)
- Posts always appear on your profile and can surface in followers' feeds and in feeds of non-followers. "There's no single ordered list of posts that everyone sees." [Meta]
- Each feed starts with thousands of candidate posts; people typically see a few dozen. [Meta]
- The system first makes an initial guess about who might be interested (based on who they follow, their topic interests, similar posts they engaged with, and what's happening in their communities). It then predicts responses: likes, replies, saves, shares, follows, time spent, scrolling past. It also predicts negatives: skip, hide, mute you. **Early performance affects whether a post is recommended more widely.** [Meta]
- "No single signal" decides visibility. Most significant named signals: posts a person has engaged with (liked, shared, replied, saved); how often a person has viewed/interacted with your posts; information about the post itself (author, topic, format, how people engage). [Meta]
- Replies are standalone posts that can be recommended to people who follow neither you nor the original author. Meta values replies that add a useful detail, first-hand experience or a different viewpoint. [Meta]
- Tactics Meta recommends: share your own perspective; reply thoughtfully; be specific (a post that resonates with a small interested audience can spread); use relevant communities or topic tags; post takes on trending topics while timely. [Meta]
- Meta "can't promise that any individual post will reach a particular number of people." [Meta]

**Mosseri statements**
- 21 Nov 2024: Threads rebalanced ranking to show more from accounts you follow and less unconnected recommended content; Mosseri warned creators their "unconnected" reach could dip. — [TechCrunch, 21 Nov 2024](https://techcrunch.com/2024/11/21/threads-adjusts-its-algorithm-to-show-you-more-content-from-accounts-you-follow/) [Press]. *Older; may have been retuned since.*
- July 2024 (Platformer interview, as quoted by blogs): "the sum of all your replies is about as valuable as the sum of all the value of all your posts" and "If you're really trying to grow your presence, you should reply much more than you post." — quoted by [PostEverywhere](https://posteverywhere.ai/blog/how-the-threads-algorithm-works) and [Postory](https://postory.io/blog/what-works-on-threads-2026) [Unofficial relay; original Platformer piece not retrieved]. Consistent with Meta's Dec 2026 guidance that replies are recommendable posts.
- ~1 Jan 2026 year-end memo: goals to "continue to improve ranking for originality" and "surface credibility signals about who's posting." — [Om Malik, 1 Jan 2026](https://om.co/2026/01/01/what-is-instagrams-adam-mosseri-really-saying-in-his-year-end-memo/) [Press/analysis].

**Feed reality for creators**
- Engadget (8 Sep 2026): the For You algorithm drives most views even for accounts with many followers, because the app defaults to recommended posts and also promotes Threads posts into Instagram and Facebook feeds. — [Engadget](https://engadget.com/2251592/threads-is-overhauling-its-in-app-analytics-with-more-details-except-for-link-clicks) [Press]
- Meta (22 Jul 2025): "eligible posts of yours can be recommended to people on Instagram and Facebook." — [Meta newsroom](https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/) [Meta]

**User-side feed steering (affects who sees you)**
- "Dear Algo" (11 Feb 2026): a public post starting "Dear Algo…" adjusts the user's feed for 3 days; others can repost a request to copy it. Launch countries: US, NZ, Australia, UK. — [Meta newsroom](https://about.fb.com/news/2026/02/threads-dear-algo/) [Meta]
- "Your Algo" (16 Jun 2026): private version; more/less of a topic for 1, 3 or 7 days; rolled out in US, Canada, UK, Australia, NZ. — [TechCrunch, 16 Jun 2026](https://techcrunch.com/2026/06/16/threads-adds-new-personalization-and-community-features-as-it-reaches-500m-monthly-users/) [Press]; Your Algo is now also on the [Transparency card](https://transparency.meta.com/features/explaining-ranking/ig-threads-feed/) [Meta]
- Users can reorder feeds and set a custom feed as default (24 Apr 2025). — [Meta newsroom](https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/) [Meta]

**Unverified signal lists**
- Blog lists like "four signals" or "six ranked signals" and a "30 reactions in the first hour" threshold have no Meta source. Vista Social itself flags these as invented. — [BulkPublish](https://www.bulkpublish.com/blog/threads-algorithm/), [Vista Social](https://vistasocial.com/insights/threads-algorithm) [Unofficial]

### Inferences
- The highest-value actions to design for are those Meta names in both documents: **reply, share (send), follow, save, time spent**. Likes count but are not singled out. A post that makes a reader stop, read a long attachment, reply, or send it to a colleague matches the predictions best.
- "Early performance decides wider recommendation" means the first hour or so of replies and dwell matters. Replying fast to the first commenters creates more reply events on the post (the card says engagement on replies is a signal).
- Replies under bigger accounts' posts are a distribution channel in their own right (they are recommendable standalone posts). For a zero-follower account this is likely the cheapest reach.
- "Tap profile then like" and "follow the author" are predictions. A clear bio and a profile full of useful pinned posts convert recommended views into follows.
- Feed spacing per account means many posts in a burst will not all show to the same person; spreading posts over the day is safer.

### Gaps
- No Meta source gives numeric weights or ranks reply vs repost vs quote vs like.
- Repost and quote are absent from the Transparency card's prediction list. Whether they feed "share" is not stated.
- No official statement on time-decay / how long a post stays eligible in For You.

---

## 2. Topic tags, Communities, custom feeds and trends

### Takeaway
Exactly **one topic tag per post**. Meta says tagged posts generally get more views. Communities (beta Oct 2025, out of beta Jun 2026) are now a named distribution route: Meta's Dec 2026 guide says posting in a relevant community helps reach people already discussing the topic, and community suggestions now appear in For You and Search (1 Dec 2026). Hashtags in the old sense are not encouraged.

### Cited Findings
- One topic tag per post; only the first valid tag counts in any post type; 1–50 characters; periods and "&" not allowed. — [Meta developer docs: Threads Posts](https://developers.facebook.com/documentation/threads/posts.md) [Meta]
- Tags launched globally Dec 2023; can include spaces; tapping opens search for that topic; one-per-post rule was chosen to limit spam/"engagement hacking" (Mosseri). — [MobileSyrup, 8 Dec 2023](https://mobilesyrup.com/2023/12/08/threads-now-has-tags-but-youre-limited-to-one-per-post/), [Social Media Today](https://www.socialmediatoday.com/news/threads-rolls-out-topic-tags-all-users-globally/701915/) [Press, older]
- "Posts with tagged topics generally receive more views than those without one" (Meta internal data, 24 Apr 2025). Users can add up to 10 topics to their profile bio. — [Meta newsroom](https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/) [Meta]
- Oct 2025: hashtags at the end of posts are hidden; Threads does not actively encourage hashtags. — [HeyOrca monthly roundup](https://www.heyorca.com/blog/threads-social-news) [Unofficial roundup]
- Communities: worldwide beta October 2025 with 100+ communities combining topic tags and custom feeds. — [9to5Mac, 2 Oct 2025](https://9to5mac.com/2025/10/02/threads-announces-topic-based-communities/) [Press]. Expanded to 200+ interests and testing champion badges and flair in Dec 2025. — [9to5Mac, 15 Dec 2025](https://9to5mac.com/2025/12/15/threads-communities-champion-badges/) [Press]
- 16 Jun 2026: Communities out of beta; new Communities/Discovery Hub; distinct icons. Connor Hayes (head of Threads): users found it hard to discover communities organically. Live Chats (launched Apr 2026) expanding; all communities able to start Live Chats by July 2026. — [TechCrunch](https://techcrunch.com/2026/06/16/threads-adds-new-personalization-and-community-features-as-it-reaches-500m-monthly-users/) [Press]
- Community flair (icons under username in that community) rolled out July 2026. — [Social Media Today](https://www.socialmediatoday.com/news/threads-adds-flair-tags-for-community-posts/825257/), [TechTimes, 16 Jul 2026](https://www.techtimes.com/articles/320741/20260716/threads-deploys-reddits-flair-system-across-communities-half-billion-users.htm) [Press]
- 1 Dec 2026: anyone can propose a community topic; users vote; Meta reviews for Community Standards and duplicates. Proposed communities appear as tags with a progress bar. Community suggestions now show in Search and the **For You feed**; trends tied to a user's interests appear at the top of the feed with links to conversations, communities and live chats. Option to limit replies to community members (posts stay public). "Community cards" for members. Hundreds of communities exist (GTA 6: 50,000+ members). — [TechCrunch, 1 Dec 2026](https://techcrunch.com/2026/12/01/threads-now-lets-users-propose-and-vote-on-new-communities-adds-recommendations/) [Press]; [Social Media Today](https://www.socialmediatoday.com/news/threads-expands-communities-features/876079/) [Press]
- Meta guide 7 Dec 2026: "Use relevant communities or topic tags"; the system's initial audience guess includes "what's happening in their communities." — [Meta newsroom](https://about.fb.com/news/2026/12/how-to-make-your-posts-go-further-on-threads/) [Meta]
- New Insights (8 Sep 2026) show which communities drive engagement on a post and which communities your viewers/followers belong to. — [Engadget](https://engadget.com/2251592/threads-is-overhauling-its-in-app-analytics-with-more-details-except-for-link-clicks) [Press]
- Trending: the "Threads highlighter" marks unique perspectives in Trending topics (1 Jul 2025). — [Meta newsroom](https://about.fb.com/news/2025/07/introducing-messaging-highlighted-perspectives-threads/) [Meta]

### Inferences
- Every post should carry one deliberate topic tag. For Russian-language business content the tag choice decides which topic pool the post enters; check whether a Russian or Uzbekistan-specific community/tag exists (e.g. business, taxes, Uzbekistan) and whether it has traction before defaulting to an English one.
- Communities are now the clearest "opt-in" route to a topical audience for a new account. Proposing a community (e.g. "Бизнес в Узбекистане" / "Налоги Узбекистан") is possible, but going live depends on votes plus Meta review.
- Community Insights can show which tags/communities actually drive views; test 2–3 tags and keep the winners.

### Gaps
- Whether a post can sit in a community and also carry a separate topic tag (or whether the community counts as the tag) is not explicitly documented in the sources read.
- No list of existing Russian-language or Central Asia communities was found.
- Custom feeds: exist (user-built, can be set as default) but no 2026 detail on whether they materially drive reach.

---

## 3. Links: still down-ranked?

### Takeaway
Meta's position: links are **not intentionally down-ranked**, but Threads historically placed little value on them and users rarely click or engage. Mosseri said in June 2025 links were now "ranked properly." Claims of a 2026 "link boost" are unverified. Link-click stats were dropped from in-app Insights in Sept 2026.

### Cited Findings
- Late 2024: Mosseri said Threads does not intentionally downrank links, but "we don't place much value on" them because "people don't like and comment on links much." — [Engadget](https://www.engadget.com/social-media/threads-users-still-barely-click-links-170139103.html) [Press]
- June 2025: "We've been working on making sure links are ranked properly… Links have been working much better for more than a month now." — [Mosseri on Threads](https://www.threads.com/@mosseri/post/DKdzO8fumTq) via [Social Media Today](https://www.socialmediatoday.com/news/meta-says-link-posts-ranked-properly-threads-reach/750126/) [Press, quoting primary]
- July 2025: Threads users still barely click links; referral traffic remains small despite changes. — [Engadget](https://www.engadget.com/social-media/threads-users-still-barely-click-links-170139103.html) [Press]
- 15 May 2025: up to **5 links in bio**; link performance stats (bio and post links) added to Insights. — [Meta newsroom](https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/) [Meta]
- 4 Sep 2025: links inside text attachments are displayed prominently. — [TechCrunch](https://techcrunch.com/2025/09/04/threads-challenges-x-by-offering-free-support-for-up-to-10k-characters-plus-prominent-links) [Press]
- 8 Sep 2026: redesigned Insights no longer show link clicks; a Meta spokesperson said they were "exploring" the feature. Many creators still believe URL posts are downranked; Engadget could not confirm. — [Engadget](https://engadget.com/2251592/threads-is-overhauling-its-in-app-analytics-with-more-details-except-for-link-clicks) [Press]. API docs reportedly still list "clicks" as an insights metric — [TechJournal summary](https://techjournal.org/threads-ai-analytics-update) [Unofficial].
- "Link in bio will not affect your reach" attributed to Mosseri (July 2025) — secondhand only, original not verified. — [search summary of trade press; see Sendible](https://www.sendible.com/insights/threads-algorithm) [Unofficial]
- Claim that the link penalty was "reversed in 2026" with URL posts boosted — single-blog claim, no Meta source; Vista Social calls "links are always suppressed" outdated. — [PostEverywhere](https://posteverywhere.ai/blog/how-the-threads-algorithm-works), [Vista Social](https://vistasocial.com/insights/threads-algorithm) [Unofficial]
- Meta's Dec 2026 guide does not mention links at all. — [Meta newsroom](https://about.fb.com/news/2026/12/how-to-make-your-posts-go-further-on-threads/) [Meta]

### Inferences
- Since ranking runs on predicted engagement and link posts historically draw fewer replies/likes, a bare "read our guide → link" post will likely underperform regardless of any explicit penalty.
- Best pattern: put the full value in the post or a text attachment; link to the guide at the end or in a reply; keep site links in the 5 bio slots. Use UTM tags on links because in-app link-click stats are currently missing.

### Gaps
- No 2026 Meta statement on link ranking.
- No official data on reach of link posts vs. non-link posts.

---

## 4. Posting frequency and timing

### Takeaway
Meta gives **no official posting-frequency rule** for Threads in the sources found. Meta's guidance emphasizes replies, specificity and timely takes. The feed spaces out one account's posts. Insights now show best days/times per account.

### Cited Findings
- Meta's Dec 2026 guide covers no frequency or timing rule, only "share takes on trending topics while they're timely." — [Meta newsroom](https://about.fb.com/news/2026/12/how-to-make-your-posts-go-further-on-threads/) [Meta]
- The ranking system spaces out posts from the same account in a feed. — [Meta Transparency card](https://transparency.meta.com/features/explaining-ranking/ig-threads-feed/) [Meta]
- New Insights (8 Sep 2026) show which days and times performed best for your account. — [Engadget](https://engadget.com/2251592/threads-is-overhauling-its-in-app-analytics-with-more-details-except-for-link-clicks) [Press]
- A "Meta creator guidance" figure of "at least 2–5 posts per week" circulates in blogs; original Meta document not found. Blogs suggest 1–2 per day for new accounts and 3–7 per week for established ones. — [Postory](https://postory.io/blog/threads-posting-frequency) and others [Unofficial]
- Mosseri (2024): reply much more than you post. — relayed by [PostEverywhere](https://posteverywhere.ai/blog/how-the-threads-algorithm-works) [Unofficial relay]
- Sep 2025: Threads auto-adds post counts (e.g. "1/3") to post series. May 2026: large pastes in the composer are split into linked updates. — [HeyOrca](https://www.heyorca.com/blog/threads-social-news) [Unofficial roundup]

### Inferences
- No evidence that several posts a day are penalized as such. Because of per-account spacing and the "early performance" rule, a few strong posts plus a daily reply habit likely beat many weak posts.
- Use Insights' best-time data after 3–4 weeks rather than generic time tables; Tashkent (UTC+5) audience timing is not covered by any public source.

### Gaps
- No primary Meta source on posting frequency or optimal times for Threads.
- No data on whether deleting low-performing posts hurts an account.

---

## 5. Product features available to a brand account

### Takeaway
A brand profile can use long text attachments (10k chars), polls, GIFs, spoilers, ghost posts, native scheduling and drafts, reply controls/approvals, DMs and group chats, Live Chats in communities, 5 bio links, rich Insights with AI summaries, cross-sharing with Instagram, the public Threads API (supported by major schedulers), and Threads ads (all markets since early 2026).

### Cited Findings

**Post formats**
- Base post limit 500 characters. **Text attachments** up to 10,000 characters, free, launched **4 Sep 2025**; formatting (bold, italic, underline, strikethrough, highlight); links displayed prominently; no media inside; attachments are **not indexed by search engines and not shared to the fediverse**. — [Meta newsroom](https://about.fb.com/news/2025/09/attach-text-threads-posts-share-longer-perspectives/), [TechCrunch](https://techcrunch.com/2025/09/04/threads-challenges-x-by-offering-free-support-for-up-to-10k-characters-plus-prominent-links) [Meta/Press]
- **Spoilers**: text spoilers June 2025; extended to images/videos July 2025. — [Zuckerberg on Threads](https://www.threads.com/@zuck/post/DK-BydcJHkF), [@threads post](https://www.threads.com/@threads/post/DLaQBGKANLC) (via [HeyOrca](https://www.heyorca.com/blog/threads-social-news)) [Meta accounts]
- **Ghost posts**: launched ~27 Oct 2025; gray bubble, auto-archived after 24 hours; only the author sees like/reply counts and who engaged; replies go to the author's DM inbox; text-only. — [TechCrunch, 27 Oct 2025](https://techcrunch.com/2025/10/27/threads-adds-ghost-posts-that-disappear-after-24-hours-and-responses-go-to-dms) [Press]; text-only confirmed in [Threads API blog, 14 Apr 2026](https://developers.facebook.com/blog/post/2026/04/14/whats-new-in-the-threads-api/) [Meta]
- **GIFs** (via GIPHY), spoilers, text attachments, ghost posts, reply approvals, cross-share to Instagram Stories are all publishable through the API (14 Apr 2026). — [Meta for Developers](https://developers.facebook.com/blog/post/2026/04/14/whats-new-in-the-threads-api/) [Meta]
- Indented/structured replies (Apr 2026); music stickers for all (Jun 2026); custom like buttons and "sharing posts with smaller groups" (Nov 2026). — [HeyOrca](https://www.heyorca.com/blog/threads-social-news) [Unofficial roundup]. "Friends": share with up to 50 selected people. — [Innovation Village](https://innovation-village.com/threads-introduces-friends-feature-for-limited-audience-posts) [Unofficial]
- **Polls**: exist (publishable via API per vendor docs), but a dated primary launch source was not retrieved in this session — see Gaps.

**Conversation controls**
- Follower-only replies and quote posts (24 Apr 2025); reply approvals per post and reply filters (30 Oct 2025). — [Meta newsroom](https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/) [Meta]
- Community members-only replies (1 Dec 2026). — [TechCrunch](https://techcrunch.com/2026/12/01/threads-now-lets-users-propose-and-vote-on-new-communities-adds-recommendations/) [Press]

**Scheduling and drafts**
- Native scheduling exists (three-dot menu → Schedule; reported up to 75 days ahead; new posts only, not replies). Launch date conflicts across guides (Aug 2024 web test, Jan–Feb 2025 rollout). — [Sked Social](https://skedsocial.com/blog/schedule-threads-posts), [SwipeInsight](https://web.swipeinsight.app/posts/threads-launches-native-post-scheduling-feature-for-all-users-14257) [Unofficial]
- Drafts on web reported from Aug 2024; web and app drafts reported as separate. — [po-once.com](https://po-once.com/blog/threads-on-desktop) [Unofficial]

**Threads API and third-party schedulers**
- Threads API opened to all developers **18 Jun 2024** (Cannes Lions); insights for views, likes, replies, reposts, quotes, follower counts at launch. — [Meta for Developers blog](https://developers.facebook.com/blog/post/2024/06/18/the-threads-api-is-finally-here/), [Threads changelog](https://developers.facebook.com/docs/threads/changelog) [Meta]
- 14 Apr 2026 API update: text attachments, ghost posts, spoilers, GIFs, cross-share to IG Stories, tokenless oEmbed, web intents with preset topic tag and reply controls, keyword search, profile discovery threshold lowered from 1,000 to 100 followers, reply-approval management, publish/delete webhooks. A changelog entry (Apr 2026) moved the API domain to graph.threads.net. — [Meta for Developers](https://developers.facebook.com/blog/post/2026/04/14/whats-new-in-the-threads-api/), [changelog](https://developers.facebook.com/documentation/threads/changelog) [Meta]
- Buffer: Threads publishing supported; analytics listed as not supported on its support page. — [Buffer support](https://support.buffer.com/en-us/articles/using-threads-with-buffer-HN9ZUFnVZv) [Vendor]
- Hootsuite: Threads in all plans, with metrics. — [Hootsuite](https://www.hootsuite.com/threads) [Vendor]
- Metricool: scheduling plus account/post analytics. — [Metricool](https://metricool.com/threads-api/) [Vendor]
- Later: not verified in this session (see Gaps).

**Insights**
- Weekly recap and link performance (15 May 2025); deeper breakdowns, follower geography/demographics, 7–90-day chart, discovery sources incl. other apps (22 Jul 2025). — [Meta newsroom](https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/) [Meta]
- 8 Sep 2026 redesign: Meta AI summaries per post and per account ("about 8 times more views than your recent posts"), higher/lower/typical labels, community breakdowns, audience age/gender/communities, best days and times; **link clicks removed**. — [Engadget](https://engadget.com/2251592/threads-is-overhauling-its-in-app-analytics-with-more-details-except-for-link-clicks) [Press]

**DMs**
- DMs launched 1 Jul 2025 (18+; followers and mutual IG followers); non-follower message requests added 12 Sep 2025 (links/media disabled in requests; can be limited to "Only People You Follow"); group chats up to 50 people and EU rollout 15 Oct 2025. — [Meta newsroom](https://about.fb.com/news/2025/07/introducing-messaging-highlighted-perspectives-threads/) [Meta]
- Desktop messaging shipped by mid-2026. — [TechCrunch, 16 Jun 2026](https://techcrunch.com/2026/06/16/threads-adds-new-personalization-and-community-features-as-it-reaches-500m-monthly-users/) [Press]

**Live Chats**
- Launched April 2026; co-hosts and quoting moments to feed; all communities able to start Live Chats by July 2026; Q&A in live chats Nov 2026. — [TechCrunch](https://techcrunch.com/2026/06/16/threads-adds-new-personalization-and-community-features-as-it-reaches-500m-monthly-users/) [Press]; [HeyOrca](https://www.heyorca.com/blog/threads-social-news) [Unofficial roundup]

**Instagram link and cross-posting**
- Threads accounts can be created without Instagram (May 2025). — [HeyOrca](https://www.heyorca.com/blog/threads-social-news) [Unofficial roundup]
- Cross-share Threads posts to Instagram Stories (May 2025; via API Apr 2026); easier sharing of Threads posts to Instagram (Feb 2026). — [Meta for Developers](https://developers.facebook.com/blog/post/2026/04/14/whats-new-in-the-threads-api/) [Meta]; [HeyOrca](https://www.heyorca.com/blog/threads-social-news) [Unofficial roundup]
- Eligible Threads posts can be recommended on Instagram and Facebook (22 Jul 2025). — [Meta newsroom](https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/) [Meta]
- More than a third of daily Threads users with connections follow mostly different accounts on Threads than on Instagram (Jul 2025). — [Meta newsroom](https://about.fb.com/news/2025/07/introducing-messaging-highlighted-perspectives-threads/) [Meta]

**Fediverse**
- Fediverse sharing expanded globally (excluding EU) June 2024; dedicated fediverse feed in the Following tab and search/follow by fediverse handle (17 Jun 2025); replying to fediverse posts not yet supported then. — [Meta newsroom, Jun 2025](https://about.fb.com/news/2025/06/its-now-easier-see-more-fediverse-content-threads/), [TechCrunch](https://techcrunch.com/2025/06/17/threads-expands-open-social-web-integrations-with-fediverse-feed-user-profile-search) [Meta/Press]. No later update found.

**Verification**
- API replies/mentions now return an `is_verified` field (Apr 2026). — [Meta for Developers](https://developers.facebook.com/blog/post/2026/04/14/whats-new-in-the-threads-api/) [Meta]
- No published rule that verification boosts reach. — [BulkPublish](https://www.bulkpublish.com/blog/threads-algorithm/) [Unofficial]
- Mosseri's 2026 goal to "surface credibility signals about who's posting." — [Om Malik](https://om.co/2026/01/01/what-is-instagrams-adam-mosseri-really-saying-in-his-year-end-memo/) [Press/analysis]

**Threads ads**
- Ads tested in US and Japan from Jan 2025; advertisers worldwide could buy from April 2025. — [Social Media Today](https://www.socialmediatoday.com/news/meta-launches-test-threads-ads/738317/), [CNBC, 21 Jan 2026](https://www.cnbc.com/2026/01/21/meta-ads-global-threads.html) [Press]
- 21 Jan 2026: ads expand to users "in all markets globally" starting the following week, ramping over months. Formats: image, video, carousel, 4:5, Advantage+ catalog and app ads. Threads placements added automatically to Advantage+ and manual campaigns; bought via Ads Manager; Threads accounts managed in Business Settings. Threads had 400M+ MAU. — [Meta for Business, 21 Jan 2026](https://www.facebook.com/business/news/ads-on-threads-one-year-in) [Meta]
- Meta publishes no country list. — [Mockingbird](https://mockingbird.digital/blog/threads-ads-2026) [Unofficial]
- Sep 2026: advertisers can run Threads campaigns without an Instagram account. — [HeyOrca](https://www.heyorca.com/blog/threads-social-news) [Unofficial roundup]

**Scale / Uzbekistan**
- 400M MAU Aug 2025; 500M MAU by 16 Jun 2026. — [TechCrunch](https://techcrunch.com/2026/06/16/threads-adds-new-personalization-and-community-features-as-it-reaches-500m-monthly-users/) [Press]
- Threads available in Uzbekistan since the July 2023 launch (one of 100+ launch countries). — [Kun.uz, 8 Jul 2023](https://kun.uz/en/news/2023/07/08/threads-becomes-leading-downloaded-app-in-recent-days-in-uzbek-app-store) [Press]
- Estimated ~1.69 million Threads users in Uzbekistan (Nov 2026; ad-audience estimate). — [NapoleonCat](https://napoleoncat.com/stats/threads-users-in-uzbekistan/) [Unofficial estimate]

### Inferences
- Text attachments fit the firm's long-form legal/tax explainers, but they are not indexed by search engines; keep the website guide as the SEO asset and use attachments as native summaries.
- Ghost posts (text-only, replies to DMs) can serve as low-risk Q&A prompts ("ask us about VAT this week") that route leads into DMs.
- Reply approvals and follower-only replies help moderate spam on a business account.
- "Global" ad delivery should cover Uzbekistan, but no source confirms Uzbekistan specifically; check the Threads placement in Ads Manager for an Uzbekistan-targeted campaign.
- Dear Algo / Your Algo launched only in US/UK/CA/AU/NZ; they likely do not affect Uzbek users yet.

### Gaps
- Polls and GIF-in-post launch dates (likely 2024) not verified with a primary source in this session.
- Exact native scheduling launch date and current horizon (75 days) only from vendor guides.
- Later's Threads support not checked.
- Meta Verified pricing/availability in Uzbekistan not checked.
- No source confirms Threads ad delivery in Uzbekistan or CIS specifically.

---

## 6. Cold start: how a zero-follower account gets initial distribution; Instagram linkage

### Takeaway
Meta's documented mechanism: every post enters a candidate pool, gets an initial audience guess (topic interests, communities, similar-post engagement), and is spread further based on early response. That is the cold-start path for a new account. Replies, topic tags and communities are Meta's own named levers. Meta does not document any special boost for accounts linked to Instagram, beyond cross-app recommendations and sharing.

### Cited Findings
- Initial guess about interested people uses who they follow, topic interests, similar posts engaged with, and community activity; early performance decides wider recommendation; posts can reach non-followers. — [Meta newsroom, 7 Dec 2026](https://about.fb.com/news/2026/12/how-to-make-your-posts-go-further-on-threads/) [Meta]
- Replies are standalone posts recommendable to people who follow neither you nor the original author. — [Meta newsroom, 7 Dec 2026](https://about.fb.com/news/2026/12/how-to-make-your-posts-go-further-on-threads/) [Meta]
- Inventory includes "a portion of public Threads content" beyond followed accounts. — [Meta Transparency card](https://transparency.meta.com/features/explaining-ranking/ig-threads-feed/) [Meta]
- For You drives most views even for big accounts. — [Engadget, 8 Sep 2026](https://engadget.com/2251592/threads-is-overhauling-its-in-app-analytics-with-more-details-except-for-link-clicks) [Press]
- Newcomers are asked about interests and get community suggestions alongside suggested people to follow. — [TechCrunch, 1 Dec 2026](https://techcrunch.com/2026/12/01/threads-now-lets-users-propose-and-vote-on-new-communities-adds-recommendations/) [Press]
- Eligible Threads posts can be recommended on Instagram and Facebook. — [Meta newsroom](https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/) [Meta]
- Nov 2024 rebalance toward followed accounts reduced "unconnected" reach (may since have been retuned). — [TechCrunch](https://techcrunch.com/2024/11/21/threads-adjusts-its-algorithm-to-show-you-more-content-from-accounts-you-follow/) [Press]
- API profile discovery threshold is 100 followers (lowered from 1,000, Apr 2026). This affects third-party discovery tools, not the feed. — [Meta for Developers](https://developers.facebook.com/blog/post/2026/04/14/whats-new-in-the-threads-api/) [Meta]

### Inferences
- A new Instagram profile also has few followers, so the Instagram link gives little follower-graph head start. The main cold-start levers are: (1) thoughtful replies under active Russian-language business/news accounts; (2) one precise topic tag or community per post; (3) specific, useful posts that earn early replies and saves.
- Cross-sharing posts to Instagram Stories and eligibility for IG/FB recommendations add some surface area.
- If the Nov 2024 follow-graph rebalance still holds, getting the first few hundred relevant followers matters, because followed-account posts always enter inventory.

### Gaps
- No Meta statement on how new accounts are treated (any "probation" or boost).
- Whether Threads notifies Instagram followers when a linked account joins or posts was not verified for 2026.

---

## 7. Known penalties and content defaults

### Takeaway
Officially: low-quality or rule-breaking posts are ranked lower, and same-account posts are spaced out. Engagement bait was a named problem (Oct 2024). Originality is a stated 2026 ranking goal. Political/social content from non-followed accounts is limited by default via a user setting (status since 2025 partly unclear). No Threads-specific AI-label penalty was found.

### Cited Findings
- Low-quality / rule-breaking posts are predicted and "ranked lower." — [Meta Transparency card, 14 Dec 2026](https://transparency.meta.com/features/explaining-ranking/ig-threads-feed/) [Meta]
- Negative predictions (skip, hide, mute, block, report, "not interested") are part of ranking; Hidden Words filters can hide posts with chosen words. — [Meta newsroom, 7 Dec 2026](https://about.fb.com/news/2026/12/how-to-make-your-posts-go-further-on-threads/) [Meta]
- Oct 2024: Mosseri said "we've seen an increase in engagement-bait on Threads and we're working to get it under control." — [Engadget](https://www.engadget.com/social-media/meta-is-working-to-fix-threads-engagement-bait-problem-173135011.html) [Press, older]
- 2026 goal: "continue to improve ranking for originality." — [Om Malik, 1 Jan 2026](https://om.co/2026/01/01/what-is-instagrams-adam-mosseri-really-saying-in-his-year-end-memo/) [Press/analysis]
- Instagram (not Threads-specific): 30 Apr 2024 change to favour original content, replace reposts with originals in recommendations and remove aggregators from recommendations. — [TechCrunch](https://techcrunch.com/2024/04/30/instagram-is-updating-its-ranking-systems-to-surface-more-content-from-smaller-original-creators) [Press]. April 2026: Instagram judges an account's monthly output; mostly-reposted accounts drop out of recommendation surfaces. — [PetaPixel, 30 Apr 2026](https://petapixel.com/2026/04/30/new-instagram-policies-target-reposted-content/) [Press]. Whether Threads applies the same rule is not stated.
- Political content: Feb 2024 Meta stopped proactively recommending political content from non-followed accounts on Instagram and Threads, with a setting to opt back in. — [Instagram blog](https://about.instagram.com/blog/announcements/continuing-our-approach-to-political-content-on-instagram-and-threads) [Meta, older]. Jan 2025: Meta said it would phase political content back in. — [TechCrunch, 7 Jan 2025](https://techcrunch.com/2025/01/07/meta-to-phase-back-in-political-content-on-facebook-instagram-and-threads) [Press]. Apr 2025: Meta "started phasing civic content back into Threads in a more personalized way." — [Meta newsroom](https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/) [Meta]. Transparency Center (updated 18 Sep 2025) confirms user controls on Threads. — [Meta: Approach to political content](https://transparency.meta.com/features/approach-to-political-content/) [Meta]
- Threads bonus program (2024) required original text and no watermarks from other platforms. — [Tubefilter, 30 Apr 2024](https://www.tubefilter.com/2024/04/30/instagram-meta-threads-original-content-algorithm-bonus-program-monetization/amp/) [Press, older]

### Inferences
- For a tax/legal firm: avoid "reply YES / like if…" bait, avoid reposting other outlets' screenshots without own analysis, and avoid watermarked cross-platform clips. Own commentary on new laws fits "originality" and "share your own perspective."
- Commentary on government policy (tax reforms, decrees) may be classed as "social topics" under the political-content control, which can limit recommendation to non-followers for users with the limiting setting on. Framing posts as practical business guidance, not political opinion, is safer.

### Gaps
- No Threads-specific rule on AI-generated content labels or reach impact was found.
- Current default value of the political-content setting on Threads in 2026 not confirmed by a dated Meta source.
- No Threads-specific statement on penalties for reposted/unoriginal content (only Instagram's).
