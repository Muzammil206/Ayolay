import type { CompanySlug } from './site';

export type IconKey =
  | 'flask' | 'leaf' | 'factory' | 'lightbulb' | 'users'
  | 'wheat' | 'beef' | 'fish' | 'cog' | 'sprout' | 'store'
  | 'building' | 'heart' | 'trending' | 'globe' | 'briefcase';

export type Service = { key: string; icon: IconKey; title: string; blurb: string };

export type Company = {
  slug: CompanySlug;
  short: string;
  name: string;
  tagline: string;
  theme: 'lab' | 'farm';
  intro: string;
  cta: { label: string; topic: string };
  services: Service[];
};

export const companies: Record<CompanySlug, Company> = {
  crestlynk: {
    slug: 'crestlynk',
    short: 'Crestlynk',
    name: 'Crestlynk Environmental Laboratories Limited',
    tagline: 'Science for a cleaner, healthier environment.',
    theme: 'lab',
    intro:
      'Crestlynk is the group’s laboratory and environmental science company, supporting clients with testing, analysis, consulting, research and training.',
    cta: { label: 'Request a lab service', topic: 'lab' },
    services: [
      { key: 'testing', icon: 'flask', title: 'Testing and analysis', blurb: 'Laboratory testing and environmental analysis you can base decisions on.' },
      { key: 'consulting', icon: 'leaf', title: 'Environmental consulting', blurb: 'Environmental management and climate-resilience advice for projects and organisations.' },
      { key: 'industrial', icon: 'factory', title: 'Industrial services', blurb: 'Environmental support for industry and infrastructure.' },
      { key: 'research', icon: 'lightbulb', title: 'Research and innovation', blurb: 'Applied research that turns findings into practical solutions.' },
      { key: 'training', icon: 'users', title: 'Training and capacity building', blurb: 'Practical training that builds environmental capability inside your team.' },
    ],
  },
  pulsecrest: {
    slug: 'pulsecrest',
    short: 'Pulsecrest',
    name: 'Pulsecrest Farms and Agro Allied Limited',
    tagline: 'Farming for food security and wealth creation.',
    theme: 'farm',
    intro:
      'Pulsecrest is the group’s farming and agro-allied company, covering crops, livestock, fish, processing and the route to market.',
    cta: { label: 'Talk to Pulsecrest', topic: 'farm' },
    services: [
      { key: 'crops', icon: 'wheat', title: 'Crop production', blurb: 'Mechanised crop production, including vegetables, tubers and root crops.' },
      { key: 'livestock', icon: 'beef', title: 'Livestock production', blurb: 'Cattle, pigs, goats, sheep, poultry and snails.' },
      { key: 'aquaculture', icon: 'fish', title: 'Aquaculture and fisheries', blurb: 'Fish farming and aquaculture production.' },
      { key: 'processing', icon: 'cog', title: 'Agro-processing and value addition', blurb: 'Processing and storage that add value to farm produce.' },
      { key: 'greenhouse', icon: 'sprout', title: 'Greenhouse and irrigation', blurb: 'Controlled-environment growing with dependable irrigation.' },
      { key: 'marketing', icon: 'store', title: 'Marketing and distribution', blurb: 'Taking produce from the farm to buyers.' },
    ],
  },
};

export const companyList = [companies.pulsecrest, companies.crestlynk];

export const outcomes: { icon: IconKey; label: string }[] = [
  { icon: 'leaf', label: 'Healthy environment' },
  { icon: 'wheat', label: 'Food security and nutrition' },
  { icon: 'briefcase', label: 'Jobs and economic growth' },
  { icon: 'globe', label: 'Climate resilience' },
  { icon: 'heart', label: 'Empowered communities' },
  { icon: 'lightbulb', label: 'Innovation and technology' },
];

export const focusAreas: { title: string; blurb: string; icon: IconKey; bg: string; fg: string }[] = [
  { title: 'Environmental solutions', blurb: 'Practical answers for a cleaner environment and a changing climate.', icon: 'leaf', bg: '#1F7A3E', fg: '#fff' },
  { title: 'Agriculture and food security', blurb: 'Producing, processing and distributing food at scale.', icon: 'wheat', bg: '#6E4326', fg: '#fff' },
  { title: 'Scientific services', blurb: 'Laboratory testing and analysis backed by research.', icon: 'flask', bg: '#1E5FD0', fg: '#fff' },
  { title: 'Community development', blurb: 'Programmes that put skills and income into communities.', icon: 'users', bg: '#7A2E8E', fg: '#fff' },
  { title: 'Industrial and infrastructure support', blurb: 'Environmental and technical support for industry.', icon: 'building', bg: '#0B2A5B', fg: '#fff' },
  { title: 'Innovation and sustainable growth', blurb: 'New methods and technology that keep growth sustainable.', icon: 'trending', bg: '#F2B01E', fg: '#1B2B45' },
];

export const contact = {
  phone: '+234 806 333 0938',
  phoneHref: 'tel:+2348063330938',
  address: 'Abuja, Nigeria',
  reach: 'With national and West African reach',
};

export const mission =
  'Delivering climate-resilient solutions for sustainable development through science, agriculture, environment, and community empowerment.';
