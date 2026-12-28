import type { APIRoute } from 'astro';
import { PROFILE } from '../data/profile';
import metrics from '../data/scholar-metrics.json';
import { PUBLICATIONS } from '../data/publications';
import { COURSES } from '../data/courses';
import { THESES } from '../data/theses';
import { WRITING_POSTS } from '../data/writing';
import { isWrapped2026Live } from '../data/wrapped-window';

export const GET: APIRoute = () => {
  const cCount = metrics.citations.toLocaleString('en-US');
  const pCount = PUBLICATIONS.length;

  const lines = [
    '# Innocent Nyalala, PhD - Faculty Monograph & Teaching Hub',
    '',
    `> Personal academic website of ${PROFILE.name}, ${PROFILE.role} at the ${PROFILE.school}, ${PROFILE.institution} (${PROFILE.institutionShort}), ${PROFILE.secondaryRole} at the ${PROFILE.secondaryAffiliation} (WSAI, IIT Madras), and ${PROFILE.labRole} of ${PROFILE.labShort}. Formerly Part-Time Lecturer in the Department of Computer Science at Egerton University, Kenya, and researcher at Nanjing Agricultural University.`,
    '',
    '## Identity & Metrics',
    `- **Name**: ${PROFILE.fullTitle} (Dr. Innocent Nyalala)`,
    `- **Primary Appointment**: ${PROFILE.role}, ${PROFILE.school}, ${PROFILE.campusAddress}`,
    `- **Secondary Appointment**: ${PROFILE.secondaryRole}, ${PROFILE.secondaryAffiliation} (WSAI), Chennai, India`,
    '- **Previous Teaching Role**: Part-Time Lecturer, Department of Computer Science, Egerton University, Nakuru, Kenya',
    `- **Research Laboratory**: SAAIL Lab (${PROFILE.labName}, formally launched June 2025) - ${PROFILE.labUrl}`,
    `- **Email**: ${PROFILE.email}`,
    '- **ORCID**: https://orcid.org/0000-0002-7969-437X',
    '- **OpenAlex**: https://openalex.org/A5013656785',
    `- **Google Scholar**: https://scholar.google.com/citations?user=jYVzIZUAAAAJ&hl=en (${cCount} citations, h-index ${metrics.hIndex}, i10-index ${metrics.i10Index}, ${pCount} published and accepted papers plus ${THESES.map((t) => t.year).join(' and ')} engineering thesis monographs)`,
    '- **Scopus**: https://www.scopus.com/authid/detail.uri?authorId=57190215419',
    '- **Web of Science ResearcherID**: https://www.webofscience.com/wos/author/record/X-4277-2018',
    '- **OpenReview**: https://openreview.net/profile?id=~Innocent_Nyalala1',
    '- **Semantic Scholar**: https://www.semanticscholar.org/author/3406658',
    '- **Frontiers Loop**: https://loop.frontiersin.org/people/277165/overview',
    '- **SciProfiles**: https://sciprofiles.com/profile/1588237',
    `- **Official IITMZ Faculty Profile**: ${PROFILE.facultyProfileUrl}`,
    '',
    '## Signature Systems & Benchmarks',
    '- **CultureSEEDS (Google.org $1M Global AI Safety Cohort)**: IIT Madras Zanzibar and SAAIL Lab lead East African culturally grounded AI safety evaluations across Kiswahili, Amharic, agriculture, and regional physical safety alongside CeRAI at IIT Madras (https://saaillab.github.io/projects/cultureseeds/)',
    '- **FedSeaweed (WSAI ERP, Rs. 15 Lakhs)**: Privacy-preserving federated few-shot learning for early-stage Ice-Ice disease detection in Zanzibar coastal seaweed farms (https://saaillab.github.io/projects/seaweed-blue-economy/)',
    '- **CISoC Storytelling & Machine Learning (Rs. 10 Lakhs, 1 of 3 Faculty Awards)**: Co-PI with Hope K. McCoy studying cultural preservation and machine learning in East Africa (https://saaillab.github.io/projects/swahili-dira/)',
    ...(isWrapped2026Live()
      ? ['- **SAAIL Lab 2026 Wrapped**: Annual review covering 11 peer-reviewed papers, 4 competitive grants, 15 researchers and alumni, and 39,000+ audited images (https://saaillab.github.io/wrapped/2026/)']
      : []),
    '- **DGS-Bench**: Balanced agricultural evaluation benchmark (Deep Learning Indaba 2026 Best Poster Award, Lagos)',
    '- **CLOVES-4603 & ZSTC Compositional XAI**: Public Zanzibar commercial clove grading dataset (CVPR 2026 CV4A) and 99.45% F1 segmentation-first pipeline (ETRI Journal 2026)',
    '- **CARA-FM**: Resource-aware agricultural foundation models (PMLR Vol. 302; Deep Learning Indaba 2025 Best Poster Award, Kigali)',
    '- **Zanzibar Swahili Corpus & Dira**: Coastal Kiunguja prose and translationese provenance auditing (Swahili NLP)',
    '- **PlacentaVision**: Calibrated three-view maternal imaging consortium with Penn State University and CPHK Pemba (9,883 images)',
    '',
    '## Teaching & Courses (Active Odd Semester 2026-27 & Archive)',
    '- Teaching Portal: https://inyalala.github.io/courses/',
    ...COURSES.map((c) => `- ${c.code} ${c.title} (${c.program} ${c.courseType}, ${c.term}): https://inyalala.github.io/courses/${c.slug}/`),
    `- Course Materials CDN (Slides PDFs, LaTeX Notes PDFs, Notebooks): ${PROFILE.teachingSiteUrl}`,
    '- Teaching Sitemap: https://inyalala.github.io/iitmz-teaching-site/sitemap.xml',
    '',
    '## Research, Writing, News & Languages',
    '- Kiswahili Monograph Overview (Swahili): https://inyalala.github.io/sw/',
    '- Kiswahili Teaching & Courses: https://inyalala.github.io/sw/courses/',
    '- Kiswahili Research Agenda: https://inyalala.github.io/sw/research/',
    '- Kiswahili Writing Digest: https://inyalala.github.io/sw/writing/',
    '- Kiswahili Collaborate & Media Kit: https://inyalala.github.io/sw/work-with-me/ and https://inyalala.github.io/sw/media-kit/',
    '- Kiswahili FAQ & Contact: https://inyalala.github.io/sw/faq/ and https://inyalala.github.io/sw/contact/',
    '- Research Agenda & IC&SR CashewAI Grant: https://inyalala.github.io/research/',
    `- Complete ${pCount}-Paper Publications Catalog, BibTeX & Thesis Monographs: https://inyalala.github.io/publications/`,
    ...THESES.map((t) => `- ${t.shortLabel}: https://inyalala.github.io/publications/theses/${t.slug}/`),
    `- Essays, Research Notes, ABCs of AI in Agriculture & Guides (${WRITING_POSTS.length}): https://inyalala.github.io/writing/`,
    '- Chronological News, Conference Talks & Media Archive: https://inyalala.github.io/news/',
    '- Advisory, Expert Panel & Reviewer Roles: Emerging Technologies Advisor at Nyota Tech Hub (https://nyotahub.co.tz/team/advisory), Data Science for Agriculture Expert at BeyondData ICT (https://beyonddataict.com/team), Keynote Speaker at Datathon Pwani 2026 (https://www.datathonpwani.co.ke/speakers), and 2025 Acknowledged Peer Reviewer for MDPI Animals (https://www.mdpi.com/journal/animals)',
    '- SAAIL Lab Project Websites, Datasets & Team: https://saaillab.github.io/',
    '- Machine-Readable Search Index: https://inyalala.github.io/search-index.json',
    '- RSS Feed: https://inyalala.github.io/feed.xml',
    '- XML Sitemap: https://inyalala.github.io/sitemap.xml',
    '',
    '## Collaboration & Inquiries',
    '- Collaborations, Industry Partnerships, MTech/PhD/Postdoc Mentorship: https://inyalala.github.io/work-with-me/',
    '- Media Kit & Press Bios: https://inyalala.github.io/media-kit/',
    '- FAQ: https://inyalala.github.io/faq/',
    '- Direct Contact: https://inyalala.github.io/contact/'
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
};
