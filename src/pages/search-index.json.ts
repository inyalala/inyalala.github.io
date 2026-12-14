import type { APIRoute } from 'astro';
import { PUBLICATIONS } from '../data/publications';
import { COURSES } from '../data/courses';
import { WRITING_POSTS } from '../data/writing';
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
      meta: 'CashewAI · Agriculture · Swahili NLP · Health ML',
      url: '/research/',
      keywords: 'research pillars grants cashewai cloves zstc placentavision datasets'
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
    entries.push({
      group: 'Writing',
      title: w.title,
      meta: `${w.category} · ${w.date}`,
      url: `/writing/${w.slug}/`,
      keywords: `${w.title} ${w.summary} ${(w.tags || []).join(' ')}`.toLowerCase()
    });
  }

  for (const n of newsData.items) {
    entries.push({
      group: 'News',
      title: n.headline,
      meta: `${n.category} · ${n.dateRange || n.date}`,
      url: `/news/#${n.id}`,
      keywords: `${n.headline} ${n.summary} ${n.category} ${n.dateRange || ''}`.toLowerCase()
    });
  }

  return new Response(JSON.stringify({ items: entries }), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8'
    }
  });
};
