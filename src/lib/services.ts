export interface Service {
  no: string;
  title: string;
  short: string;
  lead: string;
  tags: string[];
}

export const services: Service[] = [
  {
    no: "01",
    title: "Strategy",
    short:
      "Market research, competitor study, customer personas and a campaign plan built to meet your goals faster.",
    lead: "We start by understanding your market, not guessing it. Research, social listening and competitor study turn into a clear, timely plan that invests your budget where it actually moves the needle.",
    tags: ["Market Research", "Customer Personas", "Competitor Study", "Campaign Planning", "Brand Direction", "Account Planning"],
  },
  {
    no: "02",
    title: "Creative & Branding",
    short:
      "Brand identity, logos, tone of voice, social posts, brochures and company profiles that make your mark.",
    lead: "Your brand is consumed through its content first. Our creative directors, designers and copywriters craft a flawless visual identity and a tone of voice that captivate, build recognition and drive sales.",
    tags: ["Logo & Identity", "Brand Guidelines", "Social Posts", "Brochures", "Company Profiles", "Tone of Voice", "Copywriting"],
  },
  {
    no: "03",
    title: "Digital Marketing",
    short:
      "Google, Meta and TikTok ads, SEO, landing pages and conversion design that turn traffic into revenue.",
    lead: "We turn attention into revenue. Performance campaigns across Google, Meta and TikTok, SEO that climbs the rankings, and landing pages engineered to convert — measured and refined every week.",
    tags: ["Google Ads", "Meta Ads", "TikTok Ads", "Lead Generation", "SEO & Local SEO", "Landing Pages", "Conversion Design"],
  },
  {
    no: "04",
    title: "Production",
    short:
      "Photography, film, reels and behind-the-scenes content — the entire production cycle, in-house.",
    lead: "Ready for your close-up? We handle the entire production cycle in-house — casting, scripting, location, styling, shooting and editing — producing still and motion content that stops the scroll.",
    tags: ["Photography", "Film & Video", "Reels & Shorts", "Stories", "Behind-the-Scenes", "Editing"],
  },
  {
    no: "05",
    title: "Social Media",
    short:
      "Monthly calendars, posting, community management and content that sparks real conversations.",
    lead: "We merge content, visuals and story into a living feed. Monthly calendars, consistent posting and active community management build a following that actually talks back.",
    tags: ["Content Calendar", "Posting", "Community Management", "Engagement", "UGC"],
  },
  {
    no: "06",
    title: "PR & Influencer",
    short:
      "Influencer deals, press releases and media relations that grow your visibility and reputation.",
    lead: "Reputation is earned in public. We secure influencer collaborations, press coverage and media relationships that put your brand in front of the right audiences with credibility.",
    tags: ["Influencer Deals", "Press Releases", "Media Relations", "Collaborations"],
  },
  {
    no: "07",
    title: "Event Management",
    short:
      "BTL campaigns, product activations and bespoke event experiences planned end to end.",
    lead: "From BTL campaigns to full product activations, we plan bespoke event experiences end to end — suppliers, permits, setup and client coordination handled with precision.",
    tags: ["BTL Campaigns", "Product Activation", "Event Planning", "Suppliers & Permits", "On-site Setup"],
  },
  {
    no: "08",
    title: "Printing, Signage & Outdoor",
    short:
      "POS materials, vehicle branding, uniforms, banners and billboards — managed across suppliers.",
    lead: "The physical touchpoints matter. We manage POS materials, vehicle branding, uniforms, banners and billboards across trusted suppliers — so your brand looks sharp off-screen too.",
    tags: ["POS Materials", "Vehicle Branding", "Uniforms", "Banners", "Billboards", "Supplier Coordination"],
  },
  {
    no: "09",
    title: "Web & Development",
    short:
      "Websites, landing pages and local SEO engineered to rank, load fast and convert visitors.",
    lead: "Your website is your hardest-working salesperson. We design and build fast, beautiful sites and conversion pages that rank, load instantly and turn visitors into customers.",
    tags: ["Websites", "Landing Pages", "Conversion Pages", "Web Design", "Development"],
  },
];

export const team = [
  { name: "Leadership & Sales", role: "Vision, partnerships, new business", count: "2–3" },
  { name: "Strategy & Account Management", role: "Research, planning, client success", count: "2" },
  { name: "Creative & Branding", role: "Direction, design, copy", count: "3–4" },
  { name: "Digital Marketing", role: "Performance, SEO, web", count: "3" },
  { name: "Social Media", role: "Calendars, community, content", count: "2" },
  { name: "Production", role: "Photo, film, reels", count: "2" },
  { name: "PR & Influencer", role: "Media, collaborations", count: "1" },
  { name: "Event Management", role: "Activation, BTL, logistics", count: "1" },
  { name: "Printing & Suppliers", role: "Signage, branding, outdoor", count: "1" },
  { name: "Finance & Admin", role: "Operations backbone", count: "1" },
];

export const openRoles = [
  { title: "Business Development Manager", dept: "Leadership & Sales", type: "Full-time" },
  { title: "Marketing Strategist", dept: "Strategy", type: "Full-time" },
  { title: "Account Manager", dept: "Account Management", type: "Full-time" },
  { title: "Creative Director", dept: "Creative & Branding", type: "Full-time" },
  { title: "Graphic Designer", dept: "Creative & Branding", type: "Full-time · 1–2" },
  { title: "Copywriter / Content Writer", dept: "Creative & Branding", type: "Full-time" },
  { title: "Performance Marketing Specialist", dept: "Digital Marketing", type: "Full-time" },
  { title: "SEO Specialist", dept: "Digital Marketing", type: "Full-time" },
  { title: "Web Designer / Developer", dept: "Digital Marketing", type: "Full-time" },
  { title: "Social Media Manager", dept: "Production", type: "Full-time" },
  { title: "Content / Reels Creator", dept: "Production", type: "Full-time" },
  { title: "PR & Influencer Executive", dept: "PR & Influencer", type: "Full-time" },
  { title: "Event Coordinator", dept: "Event Management", type: "Full-time" },
  { title: "Production & Supplier Coordinator", dept: "Printing & Signage", type: "Full-time" },
];
