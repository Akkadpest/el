// ─────────────────────────────────────────────────────────────
// BLOG DATA LAYER
// This file is the single source of blog content today.
// To move to a CMS later (Sanity / Contentful), keep these two
// async functions as the public API and swap the body to fetch
// from your CMS — the rest of the site won't need to change.
// ─────────────────────────────────────────────────────────────

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  date: string; // ISO
  author: string;
  featured?: boolean;
  /** Array of content blocks. Replace with portable text / rich text from a CMS later. */
  body: Block[];
}

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string };

const posts: Post[] = [
  {
    slug: "insufficient-marketing-real-cost",
    title: 'Why "insufficient marketing" is costing you more than a bad campaign',
    excerpt:
      "Scattered effort across five vendors doesn't add up — it cancels out. Here's how a single 360° team compounds results instead of competing with itself.",
    category: "Brand Strategy",
    readingTime: "7 min read",
    date: "2026-06-01",
    author: "The EL Team",
    featured: true,
    body: [
      { type: "p", text: "Most growing brands don't have a marketing problem. They have a coordination problem. The designer is one freelancer, the ads are run by an agency that never talks to the designer, the website was built by a third party two years ago, and the print shop does whatever the file says. Each one is competent. Together, they produce a brand that looks slightly different everywhere a customer meets it." },
      { type: "p", text: 'We call this "insufficient marketing" — not because any single piece is bad, but because the pieces never compound. A customer needs to see a consistent brand several times before they trust it. When every touchpoint speaks a slightly different language, you reset that counter every time.' },
      { type: "h2", text: "The hidden tax of fragmentation" },
      { type: "p", text: "When five vendors own five fragments of your brand, you pay three taxes most owners never put on a spreadsheet:" },
      { type: "ul", items: [
        "Translation tax: every handoff between vendors loses intent. The strategy says one thing, the designer interprets it, the media buyer optimises for a different metric, and the message drifts.",
        "Consistency tax: mismatched logos, colours, tone and offers mean your audience never builds a single, sharp memory of who you are.",
        "Speed tax: a simple campaign that should ship in days waits on four inboxes and three approvals across companies that don't share a calendar.",
      ] },
      { type: "p", text: "None of these show up as a line item. They show up as campaigns that underperform for reasons nobody can quite name." },
      { type: "h2", text: "Why one team compounds" },
      { type: "p", text: "When strategy, creative, media and production sit in the same room, the work stops competing with itself. The person who wrote the strategy briefs the designer directly. The media buyer knows the creative before it's finished and plans the budget around it. The print and signage match the digital campaign exactly, because the same file system feeds both." },
      { type: "quote", text: "Consistency isn't a brand guideline. It's the mechanism by which attention turns into trust, and trust into revenue." },
      { type: "p", text: "This is the entire argument for a 360° agency, and it's a practical one, not a sales pitch. Compounding requires the pieces to reinforce each other. Fragmentation guarantees they won't." },
      { type: "h2", text: "What to fix first" },
      { type: "p", text: "You don't need to consolidate everything overnight. Start where the drift is most expensive:" },
      { type: "ol", items: [
        "Lock one brand system: one logo set, one palette, one tone of voice, documented and shared with everyone who touches the brand.",
        "Align the offer: make sure the promise on your ads, your website and your storefront is the exact same promise.",
        "Put one owner on the funnel: a single team accountable for the journey from first impression to sale, not five vendors each optimising their slice.",
      ] },
      { type: "p", text: "Do that and the same budget starts working harder — not because you spent more, but because the spend finally points in one direction." },
    ],
  },
  {
    slug: "90-day-growth-sprint",
    title: "The 90-day growth sprint, explained",
    excerpt: "How we take a brand from invisible to in-demand in one quarter — the exact phases, what happens each month, and what to measure.",
    category: "Performance",
    readingTime: "6 min read",
    date: "2026-05-20",
    author: "The EL Team",
    body: [
      { type: "p", text: "Ninety days is long enough to change a brand's trajectory and short enough to stay accountable. Here's how we structure a growth sprint so that every month produces something you can see and measure." },
      { type: "h2", text: "Month 1 — Foundation and signal" },
      { type: "p", text: "The first month is about removing guesswork. We audit what's working, study the competition, define the customer personas precisely, and lock the brand system so everything that follows is consistent. By week four, the strategy is set and the first campaigns are in market — not as a big bet, but as small tests designed to find signal." },
      { type: "ul", items: [
        "Market and competitor audit",
        "Customer personas and positioning",
        "Brand system locked (identity, tone, offer)",
        "First test campaigns live to gather data",
      ] },
      { type: "h2", text: "Month 2 — Double down on what works" },
      { type: "p", text: "Now we have data. The tests from month one tell us which audiences, messages and channels respond. We cut what didn't work, pour budget into what did, and start building the content engine — reels, posts and creative produced on a schedule rather than in a panic." },
      { type: "h2", text: "Month 3 — Scale and systemise" },
      { type: "p", text: "The final month turns a working campaign into a repeatable system. We scale spend on the proven winners, expand into adjacent channels, and hand you a clear picture of cost-per-lead and return so the next quarter starts from knowledge, not hope." },
      { type: "quote", text: "A sprint isn't about doing everything fast. It's about learning fast, then scaling only what's proven." },
      { type: "h2", text: "What we measure" },
      { type: "p", text: "Vanity metrics are easy to inflate and useless to spend against. We track the numbers that connect to money:" },
      { type: "ol", items: [
        "Qualified leads, not just clicks or impressions",
        "Cost per qualified lead, trending down over the quarter",
        "Conversion rate from lead to customer",
        "Return on ad spend by channel",
      ] },
      { type: "p", text: "If those four move in the right direction over ninety days, the brand isn't just more visible — it's more profitable." },
    ],
  },
  {
    slug: "your-logo-is-not-your-brand",
    title: "Your logo is not your brand",
    excerpt: "Identity is a system, not a symbol. What actually makes people remember you — and why a beautiful logo on its own changes nothing.",
    category: "Creative",
    readingTime: "5 min read",
    date: "2026-05-08",
    author: "The EL Team",
    body: [
      { type: "p", text: "A logo is the part of a brand people point to, so it gets all the attention. But a logo on its own is just a mark. What people actually remember — and what makes them choose you — is the system around it: how you sound, how you look across every touchpoint, and how it feels to deal with you." },
      { type: "h2", text: "What a brand system actually contains" },
      { type: "ul", items: [
        "A palette used consistently, so your colours become recognisable before anyone reads a word.",
        "A typographic voice — the fonts and the way text is set — that's the same on your ads, your website and your packaging.",
        "A tone of voice: the difference between a brand that sounds like a person and one that sounds like a form.",
        "A visual language for photography and graphics, so a post is recognisably yours even with the logo cropped out.",
      ] },
      { type: "h2", text: "The recognition test" },
      { type: "p", text: "Here's a quick test. Cover your logo on your last three social posts. Can someone still tell they're from the same brand? If yes, you have a system. If they look like three different companies, you have a logo and not much else." },
      { type: "quote", text: "Strong brands are recognisable with the logo removed. That's the whole game." },
      { type: "h2", text: "Why this drives sales" },
      { type: "p", text: "Recognition is the shortcut to trust, and trust is the shortcut to the sale. Every time your brand shows up looking and sounding the same, you reinforce a single memory. That memory is what makes a customer pick you over a cheaper, unfamiliar option at the moment of decision. A beautiful logo doesn't do that. A consistent system does." },
    ],
  },
  {
    slug: "stop-boosting-start-funnels",
    title: "Stop boosting posts. Start building funnels.",
    excerpt: "The difference between spending on ads and investing in growth — and a simple funnel structure any brand can start with.",
    category: "Digital",
    readingTime: "6 min read",
    date: "2026-04-22",
    author: "The EL Team",
    body: [
      { type: "p", text: 'Boosting a post is the easiest button to press, which is exactly why it rarely works. You hand the platform money to show a post to more people, with no clear next step and no way to bring back the ones who were interested but not ready. It feels like marketing. It mostly buys reach you can\'t reuse.' },
      { type: "h2", text: "What a funnel does differently" },
      { type: "p", text: "A funnel treats attention as a journey, not a single moment. It assumes most people who notice you aren't ready to buy today — so it captures them, nurtures them, and converts them when they are." },
      { type: "ol", items: [
        "Top: content and ads that introduce your brand to the right audience and earn attention.",
        "Middle: a reason to engage — a guide, an offer, a quiz, a quote — that lets you capture contact details and keep talking.",
        "Bottom: targeted offers and retargeting that convert the warmed-up audience into customers.",
      ] },
      { type: "h2", text: "The retargeting multiplier" },
      { type: "p", text: "The single biggest difference between boosting and a funnel is retargeting. When someone visits your site or watches your video, a funnel remembers them and shows them the next message. A boost forgets them instantly. Most sales happen on the second, third or fourth touch — and only a funnel is built to deliver those touches." },
      { type: "quote", text: "Reach you can't follow up on isn't growth. It's a receipt." },
      { type: "h2", text: "Start small" },
      { type: "p", text: "You don't need a complex automation to begin. One strong top-of-funnel ad, one simple landing page that captures interest, and one retargeting campaign for people who engaged — that's a complete funnel. Build that, measure cost per lead, and improve one stage at a time." },
    ],
  },
  {
    slug: "pos-btl-still-matter",
    title: "What POS and BTL still do that digital can't",
    excerpt: "Why physical touchpoints — point-of-sale materials and below-the-line activation — are making a comeback in 2026.",
    category: "Activation",
    readingTime: "5 min read",
    date: "2026-04-05",
    author: "The EL Team",
    body: [
      { type: "p", text: "Digital gets the budget and the headlines, but the physical world still closes sales digital can only warm up. Point-of-sale (POS) materials and below-the-line (BTL) activation reach people at the exact moment and place they decide — and that's something a feed can't replicate." },
      { type: "h2", text: "The moment of decision" },
      { type: "p", text: "A customer standing in front of your product, or walking past your activation, is closer to buying than anyone scrolling a phone on the sofa. POS and BTL meet them there: the shelf talker, the display, the sample, the demo, the branded space that makes a product feel real and chosen rather than just advertised." },
      { type: "h2", text: "What physical does that screens don't" },
      { type: "ul", items: [
        "Touch and trial: people trust what they can hold and try far more than what they only see.",
        "Undivided attention: an activation isn't competing with fifty other tabs.",
        "Memory through experience: a real interaction is remembered longer than an impression.",
        "Local credibility: a strong physical presence signals a brand that's established, not just running ads.",
      ] },
      { type: "quote", text: "Digital earns the attention. Physical often earns the decision. The brands that win use both, in sync." },
      { type: "h2", text: "The integrated play" },
      { type: "p", text: "The mistake is treating them as separate budgets. The strongest campaigns run the same message online and offline at once: the ad a customer saw on their phone is the same campaign they recognise on the shelf. That repetition across worlds is what turns a passing interest into a purchase." },
    ],
  },
  {
    slug: "community-beats-reach",
    title: "Community beats reach. Here's the math.",
    excerpt: "1,000 true fans versus 100,000 passive scrollers — which one actually buys, and how to build the kind that does.",
    category: "Social",
    readingTime: "5 min read",
    date: "2026-03-18",
    author: "The EL Team",
    body: [
      { type: "p", text: "Reach is the metric brands love to show off and the one that flatters easiest. But a hundred thousand people who scroll past you are worth less than a thousand who genuinely care. The math is not close." },
      { type: "h2", text: "Run the numbers" },
      { type: "p", text: "Imagine two brands. One has 100,000 passive followers with a 0.5% purchase rate over a year. The other has 1,000 engaged community members with a 20% purchase rate and who refer others. The big account converts 500 people. The small, engaged one converts 200 — and those 200 bring friends, leave reviews, and come back. Over time, the engaged community compounds while the passive audience leaks." },
      { type: "h2", text: "What builds a community" },
      { type: "ul", items: [
        "Showing up consistently, not just when you're selling.",
        "Replying — treating comments and messages as conversations, not noise.",
        "Giving people a reason to belong: a point of view, a story, a recognisable world they want to be part of.",
        "Featuring your customers, so the community sees itself in the brand.",
      ] },
      { type: "quote", text: "Reach rents you attention. Community owns it." },
      { type: "h2", text: "The shift in how you post" },
      { type: "p", text: "Building community changes the goal of every post. Instead of asking \"how many people will see this,\" you ask \"will the people who already follow us feel something and respond.\" Get that right and reach follows anyway — because engaged audiences are exactly what the platforms push to more people." },
    ],
  },
  {
    slug: "small-brands-big-credibility",
    title: "How small brands earn big-brand credibility",
    excerpt: "Influencer and media strategy that punches above your budget — without pretending to be something you're not.",
    category: "PR",
    readingTime: "6 min read",
    date: "2026-03-02",
    author: "The EL Team",
    body: [
      { type: "p", text: "Credibility used to be something only big budgets could buy. Now it's something smaller brands can earn — if they're strategic about whose audience and which platforms vouch for them. You don't need to look like a multinational. You need the right people to be seen choosing you." },
      { type: "h2", text: "Borrowed trust" },
      { type: "p", text: "When a trusted creator, a respected publication or a recognisable partner associates with your brand, they lend you their credibility. Their audience extends some of the trust they've built to you. That's the entire mechanism behind influencer marketing and PR — and it works at any budget when you target precisely." },
      { type: "h2", text: "How small brands should play it" },
      { type: "ol", items: [
        "Choose relevance over reach: a creator with 10,000 engaged, on-target followers beats a celebrity with a million strangers.",
        "Build relationships, not one-off posts: ongoing partnerships read as genuine endorsement, single posts read as ads.",
        "Earn media with a real story: journalists cover what's new or surprising, not what's merely for sale.",
        "Make the collaboration easy: hand partners ready-to-use, on-brand material so saying yes is effortless.",
      ] },
      { type: "quote", text: "You don't need everyone to know you. You need the right people to vouch for you." },
      { type: "h2", text: "Stay honest" },
      { type: "p", text: "Borrowed credibility collapses the moment it's faked. Don't buy fake followers, don't invent endorsements, and don't promise what you can't deliver. Earn the association honestly and it compounds. Fake it and one exposed shortcut undoes the trust you were trying to build." },
    ],
  },
];

// ─── Public API (keep stable for CMS migration) ───

export async function getAllPosts(): Promise<Post[]> {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return posts.find((p) => p.slug === slug);
}

export async function getFeaturedPost(): Promise<Post> {
  return posts.find((p) => p.featured) ?? posts[0];
}

export function getAllSlugs(): string[] {
  return posts.map((p) => p.slug);
}
