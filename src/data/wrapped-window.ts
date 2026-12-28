export const WRAPPED_2026_START_EAT = '2026-12-31';
export const WRAPPED_2026_END_EAT = '2027-01-14';

export function getEatDateISO(now: Date = new Date()): string {
  const eat = new Date(now.getTime() + 3 * 3600 * 1000);
  return eat.toISOString().slice(0, 10);
}

export function isWrapped2026Live(now: Date = new Date()): boolean {
  const today = getEatDateISO(now);
  return today >= WRAPPED_2026_START_EAT && today <= WRAPPED_2026_END_EAT;
}

export const WRAPPED_2026_NEWS_ITEM = {
  id: '2026-12-31-saail-lab-2026-wrapped',
  date: '2026-12-31',
  dateRange: '31 December 2026',
  category: 'Milestone',
  featured: true,
  headline: 'SAAIL Lab 2026 Wrapped: 11 Papers, 4 Grants, and 39,000+ Audited Field Images',
  summary:
    'Our annual year-in-review deck documents SAAIL Lab output in 2026: 11 peer-reviewed papers, 4 competitive grants including CultureSEEDS, FedSeaweed, CashewAI, and CISoC, 15 researchers and alumni, and 4 offline AI tools shipped from Zanzibar.',
  body:
    'At the close of 2026, SAAIL Lab published its first annual Wrapped review summarizing research output from our Bweleo campus in Zanzibar. Highlights include 11 peer-reviewed papers published across ETRI Journal, PMLR Vol. 302, CVPR, ICLR, AAAI, Oxford TAIS, Deep Learning Indaba, and Data Science Africa; 4 competitive grants spanning Google.org CultureSEEDS, WSAI ERP FedSeaweed, IC&SR ERP CashewAI, and the CISoC Storytelling and Machine Learning award; 15 researchers and inaugural MTech alumni; more than 39,000 real-world images curated and audited across cloves, cassava, and clinical cohorts; and 4 offline or browser ONNX tools designed for 1 to 4 GB smartphones.',
  link: 'https://saaillab.github.io/wrapped/2026/',
  linkLabel: 'View SAAIL Lab 2026 Wrapped',
  image: '/images/news/saail-2026-wrapped.webp',
  imageAlt: 'SAAIL Lab 2026 Wrapped cover slide summarizing IIT Madras Zanzibar research milestones',
  focal: '50% 50%',
  fit: 'contain' as const,
  source: 'Download 2026 Wrapped Deck (PDF)',
  sourceUrl: 'https://saaillab.github.io/downloads/SAAIL_LAB_2026_Wrapped.pdf'
};

export function getActiveNewsItems<T extends Record<string, any>>(baseItems: T[], now: Date = new Date()): T[] {
  return isWrapped2026Live(now) ? ([WRAPPED_2026_NEWS_ITEM as unknown as T, ...baseItems]) : [...baseItems];
}
