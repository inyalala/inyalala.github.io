import type { APIRoute } from 'astro';
import { PUBLICATIONS } from '../data/publications';
import { COURSES } from '../data/courses';
import { WRITING_POSTS } from '../data/writing';
import { ABCS_ENTRIES } from '../data/abcs-agriculture';
import { THESES } from '../data/theses';
import newsData from '../data/news.json';

interface SearchEntry {
  group: 'Pages' | 'Publications' | 'Courses' | 'Writing' | 'News';
  title: string;
  meta: string;
  url: string;
  keywords: string;
  external?: boolean;
}

export const GET: APIRoute = () => {
  const entries: SearchEntry[] = [
    {
      group: 'Pages',
      title: 'Home: Faculty Monograph',
      meta: 'Overview · Bio · Metrics',
      url: '/',
      keywords: 'home overview metrics biography iit madras zanzibar saail'
    },
    {
      group: 'Pages',
      title: 'Toleo la Kiswahili (Swahili Overview)',
      meta: 'Kiswahili · IIT Madras Zanzibar',
      url: '/sw/',
      keywords: 'kiswahili swahili tanzania zanzibar karafuu kilimo afya utafiti ufundishaji'
    },
    {
      group: 'Pages',
      title: 'Kozi na Slaidi za Masomo (Kiswahili)',
      meta: 'Z5007 · Z3003 · Kiswahili',
      url: '/sw/courses/',
      keywords: 'kiswahili kozi slaidi masomo z5007 z3003 z2005 mtech bs'
    },
    {
      group: 'Pages',
      title: 'Ajenda ya Utafiti (Kiswahili)',
      meta: 'Karafuu · CashewAI · Dira · PlacentaVision',
      url: '/sw/research/',
      keywords: 'kiswahili utafiti karafuu zstc korosho dira kondo la uzazi'
    },
    {
      group: 'Pages',
      title: 'Machapisho na Tasnifu (Kiswahili)',
      meta: `Machapisho ${PUBLICATIONS.length} · Nukuu · Tasnifu`,
      url: '/sw/publications/',
      keywords: 'kiswahili machapisho publications tasnifu google scholar doi bibtex'
    },
    {
      group: 'Pages',
      title: 'Makala na Miongozo (Kiswahili)',
      meta: 'Insha · Kiunguja · Overleaf · Kampasi ya Bweleo',
      url: '/sw/writing/',
      keywords: 'kiswahili makala miongozo kiunguja overleaf bweleo mwani'
    },
    {
      group: 'Pages',
      title: 'Habari, Mihadhara na Matukio (Kiswahili)',
      meta: 'ZRCP · IFAC Agri-Control · Arsya Tech Journal · Tuzo',
      url: '/sw/news/',
      keywords: 'kiswahili habari mihadhara zrcp d4t ifac arsya tech journal tuzo'
    },
    {
      group: 'Pages',
      title: 'Ushirikiano na Usimamizi (Kiswahili)',
      meta: 'Ruzuku · MTech · PhD · Viwanda',
      url: '/sw/work-with-me/',
      keywords: 'kiswahili ushirikiano usimamizi mtech phd postdoc ruzuku viwanda'
    },
    {
      group: 'Pages',
      title: 'Wasifu wa Kitaaluma (Kiswahili)',
      meta: 'Nyadhifa · Elimu · Bodi za Uhariri',
      url: '/sw/about/',
      keywords: 'kiswahili wasifu biography elimu tuzo bodi ya uhariri'
    },
    {
      group: 'Pages',
      title: 'Vifaa vya Habari na Wasifu (Kiswahili)',
      meta: 'Picha Rasmi · Nembo · Wasifu wa Habari',
      url: '/sw/media-kit/',
      keywords: 'kiswahili vifaa vya habari media kit picha nembo wasifu'
    },
    {
      group: 'Pages',
      title: 'Maswali Yanayoulizwa Mara kwa Mara (Kiswahili)',
      meta: 'Usimamizi · Saa za Ofisi · Leseni',
      url: '/sw/faq/',
      keywords: 'kiswahili maswali faq bweleo ofisi usimamizi'
    },
    {
      group: 'Pages',
      title: 'Mawasiliano (Kiswahili)',
      meta: 'Chumba 105 (F1) · innocent@iitmz.ac.in',
      url: '/sw/contact/',
      keywords: 'kiswahili mawasiliano barua pepe chumba 105 bweleo zanzibar'
    },
    {
      group: 'Pages',
      title: 'Research Agenda & Grants',
      meta: 'CultureSEEDS · CashewAI · Agriculture · Swahili NLP · Health ML',
      url: '/research/',
      keywords: 'research pillars grants cultureseeds google.org ai safety cashewai cloves zstc placentavision datasets'
    },
    {
      group: 'Pages',
      title: 'CultureSEEDS: East Africa AI Safety Consortium',
      meta: 'Google.org $1M Global Cohort · Kiswahili · Amharic · Agriculture',
      url: '/research/#cultureseeds',
      keywords: 'cultureseeds google.org google deepmind ai safety cultural seeds kiswahili amharic afaan oromoo zanzibar cerai iit madras saail'
    },
    {
      group: 'Pages',
      title: 'FedSeaweed: Blue Economy Seaweed Sensing',
      meta: 'WSAI ERP · Rs. 15 Lakhs · Zanzibar',
      url: '/research/#fedseaweed',
      keywords: 'fedseaweed seaweed ice-ice disease federated learning blue economy zanzibar wsai erp'
    },
    {
      group: 'Pages',
      title: 'Storytelling & Machine Learning (CISoC)',
      meta: 'CISoC IIT Madras · 1 of 3 Faculty Awards · Rs. 10 Lakhs',
      url: '/research/#cisoc',
      keywords: 'cisoc storytelling machine learning cultural preservation hope mccoy east africa swahili'
    },
    {
      group: 'Pages',
      title: 'SAAIL Lab 2026 Wrapped',
      meta: 'Annual Review · 11 Papers · 4 Grants · 15 Researchers',
      url: 'https://saaillab.github.io/wrapped/2026/',
      external: true,
      keywords: 'saail lab 2026 wrapped annual report year in review pdf deck slides milestones'
    },
    {
      group: 'Pages',
      title: 'CashewAI: Smallholder Cashew Scouting',
      meta: 'IC&SR IIT Madras · ERP 2026-27 · Tanzania',
      url: '/research/#cashewai',
      keywords: 'cashewai cashew scouting foliar disease pest yield ic&sr mtwara tanzania smallholder'
    },
    {
      group: 'Pages',
      title: 'CLOVES-4603 & Compositional XAI',
      meta: 'ETRI Journal 2026 · CVPR 2026 V4A · ZSTC Zanzibar',
      url: '/research/#agriculture',
      keywords: 'cloves 4603 zstc clove grading compositional xai saliency etri cvpr u-net resnet zanzibar'
    },
    {
      group: 'Pages',
      title: 'DGS-Bench Deployment-Gap Suite',
      meta: 'Deep Learning Indaba 2026 · Best Poster Award',
      url: '/research/#responsible',
      keywords: 'dgs-bench dgs bench accuracy mirage deployment gap cassava deep learning indaba best poster'
    },
    {
      group: 'Pages',
      title: 'CARA-FM Resource-Aware Agricultural Models',
      meta: 'PMLR Vol. 302 · Deep Learning Indaba 2025 Best Poster',
      url: '/research/#carafm',
      keywords: 'cara-fm pmlr 302 agricultural foundation model edge android quantization resource constrained'
    },
    {
      group: 'Pages',
      title: 'PlacentaVision Clinical Imaging Consortium',
      meta: 'Penn State & CPHK Pemba · Maternal & Neonatal ML',
      url: '/research/#healthcare',
      keywords: 'placentavision placenta cphk pemba penn state maternal health neonatal ultrasound shap bafnet'
    },
    {
      group: 'Pages',
      title: 'Biography, CV & Professional Service',
      meta: 'CV PDF · Reviewer (19 Journals, ICML, NeurIPS) · Editorial Boards',
      url: '/about/',
      keywords: 'biography cv pdf education awards nanjing agricultural university egerton nyota tech hub beyonddata ict datathon pwani mdpi animals advisor keynote reviewer peer review professional service icml neurips ifac editorial board'
    },
    {
      group: 'Pages',
      title: 'Collaborate & Graduate Supervision',
      meta: 'MTech · PhD · Industry · ZSTC · CPHK',
      url: '/work-with-me/',
      keywords: 'collaborate mentorship phd mtech postdoc internship industry zstc'
    },
    {
      group: 'Pages',
      title: 'Media Kit & Press Bios',
      meta: 'Biographies · Portraits · Identifiers',
      url: '/media-kit/',
      keywords: 'media kit bio portrait orcid scopus scholar press'
    },
    {
      group: 'Pages',
      title: 'Frequently Asked Questions',
      meta: 'Office Hours · Supervision · Visits',
      url: '/faq/',
      keywords: 'faq questions students supervision visiting bweleo'
    },
    {
      group: 'Pages',
      title: 'Contact & Direct Inquiry',
      meta: 'Room 105 (F1) · innocent@iitmz.ac.in',
      url: '/contact/',
      keywords: 'contact email office room 105 f1 bweleo zanzibar phone'
    }
  ];

  for (const pub of PUBLICATIONS) {
    const url = pub.isSaailLab ? pub.saailPaperUrl : `/papers/${pub.slug}/`;
    entries.push({
      group: 'Publications',
      title: pub.shortTitle || pub.title,
      meta: `${pub.year} · ${pub.venueShort || pub.venue}`,
      url,
      external: Boolean(pub.isSaailLab),
      keywords: `${pub.title} ${pub.authors.join(' ')} ${(pub.topics || []).join(' ')} ${pub.doi || ''} ${pub.tldr}`.toLowerCase()
    });
  }

  for (const th of THESES) {
    entries.push({
      group: 'Publications',
      title: th.title,
      meta: `${th.shortLabel} · ${th.institution}`,
      url: `/publications/theses/${th.slug}/`,
      keywords: `${th.degree} ${th.supervisors} ${th.methods.join(' ')} ${th.summary}`.toLowerCase()
    });
  }

  for (const c of COURSES) {
    const modTopics = (c.modules || []).map((m: any) => m.title).join(' ');
    entries.push({
      group: 'Courses',
      title: `${c.code}: ${c.title}`,
      meta: `${c.program} ${c.courseType} · ${c.term}`,
      url: `/courses/${c.slug}/`,
      keywords: `${c.code} ${c.title} ${c.summary} ${modTopics}`.toLowerCase()
    });
    if (c.status === 'active') {
      for (const m of c.modules || []) {
        const modSlug = m.code.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        entries.push({
          group: 'Courses',
          title: `${c.code} ${m.code}: ${m.title}`,
          meta: `Week ${m.weeks} · ${c.code} (${c.program})`,
          url: `/courses/${c.slug}/#mod-${modSlug}`,
          keywords: `${c.code} ${m.code} ${m.title} ${m.summary} ${m.readings || ''}`.toLowerCase()
        });
      }
    }
  }

  for (const w of WRITING_POSTS) {
    const abcsExtra = w.slug === 'abcs-of-ai-in-agriculture'
      ? ` ${ABCS_ENTRIES.map((e) => `${e.letter} ${e.title} ${e.category}`).join(' ')}`
      : '';
    const headingText = (w.headings || []).map((h) => h.text).join(' ');
    entries.push({
      group: 'Writing',
      title: w.title,
      meta: `${w.category} · ${w.date}`,
      url: `/writing/${w.slug}/`,
      keywords: `${w.title} ${w.summary} ${(w.tags || []).join(' ')} ${(w.keywords || []).join(' ')} ${headingText}${abcsExtra}`.toLowerCase()
    });
  }

  for (const n of newsData.items) {
    entries.push({
      group: 'News',
      title: n.headline,
      meta: `${n.category} · ${n.dateRange || n.date}`,
      url: `/news/#${n.id}`,
      keywords: `${n.headline} ${n.summary} ${n.body || ''} ${n.category} ${n.dateRange || ''}`.toLowerCase()
    });
  }

  return new Response(JSON.stringify({ items: entries }), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8'
    }
  });
};
