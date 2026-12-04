import {
  company,
  teamMembers,
  services,
  solutionsData,
  content,
} from './site.js';
import { trainingPrograms, trainingFaqs } from './trainingData.js';
import { careersJobs } from './careersData.js';
import { caseStudies } from './caseStudiesData.js';
import { blogArticles, blogCategories } from './blogData.js';

export const BASE_URL = 'https://www.velvorasolutions.com';
export const ORG_ID = `${BASE_URL}/#organization`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
export const LOGO_ID = `${BASE_URL}/#logo`;
export const BLOG_HUB_ID = `${BASE_URL}/blog#blog`;

const ORG_REF = { '@id': ORG_ID };
const WEBSITE_REF = { '@id': WEBSITE_ID };

const MONTH_MAP = {
  january: '01',
  february: '02',
  march: '03',
  april: '04',
  may: '05',
  june: '06',
  july: '07',
  august: '08',
  september: '09',
  october: '10',
  november: '11',
  december: '12',
};

function toIsoDate(humanDate, fallback = null) {
  if (!humanDate) return fallback;
  const m = String(humanDate)
    .trim()
    .match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (m) {
    const mon = MONTH_MAP[m[1].toLowerCase()];
    if (mon) return `${m[3]}-${mon}-${m[2].padStart(2, '0')}`;
  }
  const ym = String(humanDate)
    .trim()
    .match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (ym) {
    const mon = MONTH_MAP[ym[1].toLowerCase()];
    if (mon) return `${ym[2]}-${mon}-01`;
  }
  return fallback;
}

function slugifyId(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeHtmlText(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildBreadcrumb(fullUrl, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${fullUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => {
      const entry = {
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
      };
      if (idx < items.length - 1 && item.url) {
        entry.item = item.url;
      }
      return entry;
    }),
  };
}

function buildFaqNode(fullUrl, faqs = []) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${fullUrl}#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

function buildVerifiedOrganizationNode() {
  const cleanInstagram = company.instagram.split('?')[0];
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: company.name,
    url: `${BASE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': LOGO_ID,
      url: `${BASE_URL}/favicon.png`,
      width: 512,
      height: 512,
    },
    image: `${BASE_URL}/og/home.jpg`,
    slogan: 'Accessible, Intelligent Digital Solutions for Publishers, Education & Enterprise',
    description: company.description,
    founder: {
      '@type': 'Person',
      '@id': `${BASE_URL}/about/our-team#iyshwariya-senthil`,
      name: 'Iyshwariya Senthil',
    },
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      minValue: 30,
    },
    email: company.email,
    telephone: '+91-9500834236',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Indhira Nagar',
      addressLocality: 'Cuddalore',
      addressRegion: 'Tamil Nadu',
      postalCode: '607002',
      addressCountry: 'IN',
    },
    areaServed: 'Worldwide',
    priceRange: '$$',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: company.email,
        telephone: '+91-9500834236',
        availableLanguage: ['English'],
        url: `${BASE_URL}/contact`,
      },
    ],
    knowsAbout: [
      'Digital accessibility',
      'WCAG 2.2',
      'Section 508',
      'ADA compliance',
      'PDF accessibility remediation',
      'PDF/UA',
      'EPUB 3',
      'ePublishing',
      'XML conversion',
      'JATS XML',
      'Typesetting',
      'Math and equation typesetting',
      'MathML',
      'Metadata and taxonomy',
      'OCR and digitization',
      'Captioning and audio description',
      'AI automation',
      'Data analytics',
      'Software development',
      'Website development',
      'Digital marketing',
    ],
    hasOfferCatalog: { '@id': `${BASE_URL}/services#catalog` },
    sameAs: [
      company.linkedinCompany,
      company.facebook,
      company.youtube,
      cleanInstagram,
    ],
  };
}

function buildWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${BASE_URL}/`,
    name: company.name,
    publisher: ORG_REF,
    inLanguage: 'en',
  };
}

const SERVICE_MENTIONS_MAP = {
  'digital-accessibility': [
    { '@type': 'Thing', name: 'WCAG 2.2', sameAs: 'https://www.w3.org/TR/WCAG22/' },
    { '@type': 'Thing', name: 'Section 508', sameAs: 'https://www.section508.gov/' },
    { '@type': 'Thing', name: 'PDF/UA (ISO 14289-1)' },
  ],
  epublishing: [
    { '@type': 'Thing', name: 'EPUB 3', sameAs: 'https://www.w3.org/TR/epub-33/' },
    { '@type': 'Thing', name: 'EPUB Accessibility 1.1', sameAs: 'https://www.w3.org/TR/epub-a11y-11/' },
  ],
  xml: [
    { '@type': 'Thing', name: 'NISO JATS XML' },
    { '@type': 'Thing', name: 'BITS XML' },
    { '@type': 'Thing', name: 'DITA' },
  ],
  'math-and-equation-typesetting': [
    { '@type': 'Thing', name: 'MathML', sameAs: 'https://www.w3.org/Math/' },
    { '@type': 'Thing', name: 'LaTeX' },
  ],
};

const SOLUTION_AUDIENCE_MAP = {
  publishers: 'Book publishers, scholarly journals, academic presses, and educational publishers',
  universities: 'Universities, colleges, K-12 schools, and EdTech platforms',
  enterprises: 'Enterprises, corporate teams, healthcare networks, and legal organizations',
  government: 'Government agencies, public sector departments, and regulatory bodies',
  'back-catalogue': 'Publishers, libraries, and enterprises with legacy book or document back-catalogues',
  'xml-first': 'Scholarly societies, academic presses, and multi-channel publishing houses',
  'print-archive': 'Libraries, archives, cultural institutions, and academic publishers',
  'ai-workflows': 'Publishing operations and enterprise document processing teams',
  'accessible-dashboards': 'Executive, product, and compliance analytics teams requiring inclusive BI reporting',
};

const CASE_STUDY_SERVICE_MAP = {
  'wcag-accessibility': `${BASE_URL}/services/digital-accessibility#service`,
  'epublishing-transformation': `${BASE_URL}/services/epublishing#service`,
  'xml-journal-conversion': `${BASE_URL}/services/xml#service`,
};

const TEAM_CREDENTIALS_MAP = {
  'Iyshwariya Senthil': {
    cred: 'Universal Design & Publishing Operations',
    knowsAbout: ['Digital Publishing', 'Universal Design', 'Enterprise Operations'],
    image: `${BASE_URL}/team-iyshwariya.jpg`,
  },
  'Rajesh Kumar': {
    cred: 'CPACC & WAS Certified',
    knowsAbout: ['WCAG 2.2 AA / AAA', 'PDF/UA & Section 508', 'Assistive Technology Audits'],
  },
  'Priya Raman': {
    cred: 'Professional Editorial and Typesetting Standards',
    knowsAbout: ['XML / HTML5 Typesetting', 'Multilingual Editorial', 'Automated QA Pipelines'],
  },
  'Karthik Subramanian': {
    cred: 'Cloud Architecture & AI Engineering',
    knowsAbout: ['AI Workflows & LLMs', 'Enterprise Cloud Systems', 'Automation Scripts'],
  },
  'Anand Natarajan': {
    cred: 'Agile Operations and Information Security',
    knowsAbout: ['Operations Governance', 'SLA & Security Compliance', 'Cross-Team Delivery'],
  },
  Shanmugam: {
    cred: 'Advanced SEO & Strategic Growth',
    knowsAbout: ['Search Engine Optimization', 'Global Brand Growth', 'Content Distribution'],
  },
  Hema: {
    cred: 'Client Engagement & Strategic Partnerships',
    knowsAbout: ['Strategic Partnerships', 'Market Expansion', 'Client Relations'],
  },
};

const BLOG_CATEGORY_TOPIC_MAP = {
  'digital-publishing': { name: 'ePublishing and EPUB 3', sameAs: 'https://www.w3.org/TR/epub-33/' },
  'digital-accessibility': { name: 'WCAG 2.2 Digital Accessibility', sameAs: 'https://www.w3.org/TR/WCAG22/' },
  'pdf-remediation': { name: 'PDF/UA Accessibility Remediation' },
  'ai-automation': { name: 'AI Document Automation and Publishing Workflows' },
  'technology-insights': { name: 'Digital Transformation and Quality Assurance' },
};

export function getSchemaGraphForPath(pathname, seo) {
  const cleanPath = !pathname || pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const fullUrl = cleanPath === '/' ? `${BASE_URL}/` : `${BASE_URL}${cleanPath}`;

  // 404 Page (Minimal non-indexed WebPage)
  if (cleanPath === '/404' || !seo) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        WEBSITE_REF,
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/404#webpage`,
          url: `${BASE_URL}/404`,
          name: seo?.title || 'Page Not Found | Velvora Solutions',
          description: seo?.description,
          isPartOf: WEBSITE_REF,
        },
      ],
    };
  }

  // 1. Home Page: Full Organization + ProfessionalService + WebSite + WebPage + BreadcrumbList
  if (cleanPath === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        buildVerifiedOrganizationNode(),
        buildWebSiteNode(),
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/#webpage`,
          url: `${BASE_URL}/`,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          primaryImageOfPage: { '@id': LOGO_ID },
          breadcrumb: { '@id': `${BASE_URL}/#breadcrumb` },
        },
        buildBreadcrumb(`${BASE_URL}/`, [{ name: 'Home', url: `${BASE_URL}/` }]),
      ],
    };
  }

  // 2. Services Hub (/services)
  if (cleanPath === '/services') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Services' },
    ]);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'CollectionPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          mainEntity: { '@id': `${fullUrl}#catalog` },
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        {
          '@type': 'OfferCatalog',
          '@id': `${fullUrl}#catalog`,
          name: 'Velvora Solutions Services Catalogue',
          itemListElement: services.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Service',
              '@id': `${BASE_URL}/services/${s.slug}#service`,
              name: s.title,
              url: `${BASE_URL}/services/${s.slug}`,
            },
          })),
        },
        breadcrumb,
      ],
    };
  }

  // 3. Individual Service Pages (13 routes)
  if (cleanPath.startsWith('/services/')) {
    const slug = cleanPath.replace('/services/', '');
    const svc = services.find((s) => s.slug === slug);
    if (svc) {
      const breadcrumb = buildBreadcrumb(fullUrl, [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Services', url: `${BASE_URL}/services` },
        { name: svc.title },
      ]);
      const offeredItems = svc.subServices
        ? svc.subServices.map((sub) => sub.title)
        : (svc.whatWeOffer || []).map((o) => o.category || o.title);

      const serviceNode = {
        '@type': 'Service',
        '@id': `${fullUrl}#service`,
        name: svc.title,
        serviceType: svc.title,
        description: seo.description,
        provider: ORG_REF,
        areaServed: 'Worldwide',
        audience: {
          '@type': 'Audience',
          audienceType: svc.whoItsFor || 'Publishers, universities, enterprises and government agencies',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${svc.title} Deliverables`,
          itemListElement: offeredItems.map((name) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name },
          })),
        },
        mainEntityOfPage: { '@id': `${fullUrl}#webpage` },
      };

      const webPageNode = {
        '@type': 'WebPage',
        '@id': `${fullUrl}#webpage`,
        url: fullUrl,
        name: seo.title,
        description: seo.description,
        isPartOf: WEBSITE_REF,
        about: { '@id': `${fullUrl}#service` },
        breadcrumb: { '@id': breadcrumb['@id'] },
      };
      if (SERVICE_MENTIONS_MAP[svc.slug]) {
        webPageNode.mentions = SERVICE_MENTIONS_MAP[svc.slug];
      }

      const nodes = [ORG_REF, WEBSITE_REF, serviceNode, webPageNode, breadcrumb];

      if (Array.isArray(svc.process) && svc.process.length > 0) {
        nodes.push({
          '@type': 'HowTo',
          '@id': `${fullUrl}#process`,
          name: `${svc.title} Production & Delivery Process`,
          step: svc.process.map((st, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: st.step,
            text: st.desc,
          })),
        });
      }

      const faqNode = buildFaqNode(fullUrl, svc.faqs);
      if (faqNode) nodes.push(faqNode);

      return { '@context': 'https://schema.org', '@graph': nodes };
    }
  }

  // 4. Solutions Hub (/solutions)
  if (cleanPath === '/solutions') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Solutions' },
    ]);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'CollectionPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          mainEntity: { '@id': `${fullUrl}#catalog` },
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        {
          '@type': 'ItemList',
          '@id': `${fullUrl}#catalog`,
          name: 'Velvora Solutions by Industry & Workflow Need',
          itemListElement: solutionsData.map((sol, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Service',
              '@id': `${BASE_URL}/solutions/${sol.slug}#service`,
              name: sol.title,
              url: `${BASE_URL}/solutions/${sol.slug}`,
            },
          })),
        },
        breadcrumb,
      ],
    };
  }

  // 5. Solution Pages (9 routes)
  if (cleanPath.startsWith('/solutions/')) {
    const slug = cleanPath.replace('/solutions/', '');
    const sol = solutionsData.find((x) => x.slug === slug);
    if (sol) {
      const breadcrumb = buildBreadcrumb(fullUrl, [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Solutions', url: `${BASE_URL}/solutions` },
        { name: sol.title },
      ]);
      const serviceNode = {
        '@type': 'Service',
        '@id': `${fullUrl}#service`,
        name: sol.title,
        serviceType: sol.tag,
        description: seo.description,
        provider: ORG_REF,
        areaServed: 'Worldwide',
        audience: {
          '@type': 'Audience',
          audienceType: SOLUTION_AUDIENCE_MAP[sol.slug] || sol.title,
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${sol.title} Included Services`,
          itemListElement: (sol.servicesIncluded || []).map((itemName) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: itemName },
          })),
        },
        mainEntityOfPage: { '@id': `${fullUrl}#webpage` },
      };

      const webPageNode = {
        '@type': 'WebPage',
        '@id': `${fullUrl}#webpage`,
        url: fullUrl,
        name: seo.title,
        description: seo.description,
        isPartOf: WEBSITE_REF,
        about: { '@id': `${fullUrl}#service` },
        breadcrumb: { '@id': breadcrumb['@id'] },
      };
      if (Array.isArray(sol.standards) && sol.standards.length > 0) {
        webPageNode.mentions = sol.standards.map((std) => ({ '@type': 'Thing', name: std }));
      }

      return {
        '@context': 'https://schema.org',
        '@graph': [ORG_REF, WEBSITE_REF, serviceNode, webPageNode, breadcrumb],
      };
    }
  }

  // 6. Training Hub (/training)
  if (cleanPath === '/training') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Training' },
    ]);
    const nodes = [
      ORG_REF,
      WEBSITE_REF,
      {
        '@type': 'CollectionPage',
        '@id': `${fullUrl}#webpage`,
        url: fullUrl,
        name: seo.title,
        description: seo.description,
        isPartOf: WEBSITE_REF,
        about: ORG_REF,
        mainEntity: { '@id': `${fullUrl}#catalog` },
        breadcrumb: { '@id': breadcrumb['@id'] },
      },
      {
        '@type': 'ItemList',
        '@id': `${fullUrl}#catalog`,
        name: 'Velvora Academy Training & Internship Programs',
        itemListElement: trainingPrograms.map((prog, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': prog.id === 'internship-program' ? 'EducationalOccupationalProgram' : 'Course',
            '@id': `${BASE_URL}/training/${prog.id}#course`,
            name: prog.title,
            url: `${BASE_URL}/training/${prog.id}`,
          },
        })),
      },
      breadcrumb,
    ];
    const faqNode = buildFaqNode(fullUrl, trainingFaqs);
    if (faqNode) nodes.push(faqNode);
    return { '@context': 'https://schema.org', '@graph': nodes };
  }

  // 7. Individual Training & Internship Pages (8 routes)
  if (cleanPath.startsWith('/training/')) {
    const id = cleanPath.replace('/training/', '');
    const prog = trainingPrograms.find((t) => t.id === id);
    if (prog) {
      const breadcrumb = buildBreadcrumb(fullUrl, [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Training', url: `${BASE_URL}/training` },
        { name: prog.title },
      ]);
      const isInternship = prog.id === 'internship-program';
      const courseNode = isInternship
        ? {
            '@type': 'EducationalOccupationalProgram',
            '@id': `${fullUrl}#course`,
            name: prog.title,
            description: seo.description,
            url: fullUrl,
            programType: 'Internship',
            educationalProgramMode: prog.mode,
            occupationalCategory: (prog.careerRoles || []).join(', '),
            provider: ORG_REF,
          }
        : {
            '@type': 'Course',
            '@id': `${fullUrl}#course`,
            name: prog.title,
            description: seo.description,
            url: fullUrl,
            provider: ORG_REF,
            inLanguage: prog.id === 'digital-accessibility-training' ? ['en', 'ta'] : ['en'],
            educationalLevel: prog.level,
            teaches: prog.toolsLearned || [],
            hasCourseInstance: {
              '@type': 'CourseInstance',
              courseMode: prog.mode,
            },
          };

      const nodes = [
        ORG_REF,
        WEBSITE_REF,
        courseNode,
        {
          '@type': 'WebPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: { '@id': `${fullUrl}#course` },
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        breadcrumb,
      ];
      const faqNode = buildFaqNode(fullUrl, prog.programFaqs || prog.faqs);
      if (faqNode) nodes.push(faqNode);
      return { '@context': 'https://schema.org', '@graph': nodes };
    }
  }

  // 8. Case Studies Hub & Detail Pages (4 routes)
  if (cleanPath === '/case-studies') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Case Studies' },
    ]);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'CollectionPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          mainEntity: { '@id': `${fullUrl}#list` },
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        {
          '@type': 'ItemList',
          '@id': `${fullUrl}#list`,
          name: 'Velvora Solutions Case Studies',
          itemListElement: caseStudies.map((cs, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Article',
              '@id': `${BASE_URL}/case-studies/${cs.slug}#article`,
              name: cs.title,
              url: `${BASE_URL}/case-studies/${cs.slug}`,
            },
          })),
        },
        breadcrumb,
      ],
    };
  }

  if (cleanPath.startsWith('/case-studies/')) {
    const slug = cleanPath.replace('/case-studies/', '');
    const cs = caseStudies.find((x) => x.slug === slug);
    if (cs) {
      const breadcrumb = buildBreadcrumb(fullUrl, [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Case Studies', url: `${BASE_URL}/case-studies` },
        { name: cs.shortTitle || cs.title },
      ]);
      const articleNode = {
        '@type': 'Article',
        '@id': `${fullUrl}#article`,
        headline: cs.title,
        description: cs.summary,
        image: seo.ogImage,
        author: ORG_REF,
        publisher: ORG_REF,
        about: { '@id': CASE_STUDY_SERVICE_MAP[cs.slug] || `${BASE_URL}/services#catalog` },
        mentions: (cs.standardsComplied || []).map((st) => ({ '@type': 'Thing', name: st })),
        audience: {
          '@type': 'Audience',
          audienceType: cs.industry,
        },
        mainEntityOfPage: { '@id': `${fullUrl}#webpage` },
      };
      return {
        '@context': 'https://schema.org',
        '@graph': [
          ORG_REF,
          WEBSITE_REF,
          articleNode,
          {
            '@type': 'WebPage',
            '@id': `${fullUrl}#webpage`,
            url: fullUrl,
            name: seo.title,
            description: seo.description,
            isPartOf: WEBSITE_REF,
            about: { '@id': `${fullUrl}#article` },
            breadcrumb: { '@id': breadcrumb['@id'] },
          },
          breadcrumb,
        ],
      };
    }
  }

  // 9. Insights Hub (/insights)
  if (cleanPath === '/insights') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Insights' },
    ]);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'CollectionPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        breadcrumb,
      ],
    };
  }

  // 10. Blog Hub (/blog) & All 21 Blog Posts (/blog/:category/:slug)
  if (cleanPath === '/blog') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Blog' },
    ]);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': ['Blog', 'CollectionPage'],
          '@id': BLOG_HUB_ID,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          publisher: ORG_REF,
          isPartOf: WEBSITE_REF,
          breadcrumb: { '@id': breadcrumb['@id'] },
          blogPost: blogArticles.map((b) => ({
            '@type': 'BlogPosting',
            '@id': `${BASE_URL}/blog/${b.category}/${b.slug}#article`,
            headline: b.title,
            url: `${BASE_URL}/blog/${b.category}/${b.slug}`,
          })),
        },
        breadcrumb,
      ],
    };
  }

  if (cleanPath.startsWith('/blog/')) {
    const parts = cleanPath.replace('/blog/', '').split('/');
    const [cat, slug] = parts;
    const art = blogArticles.find((b) => b.category === cat && b.slug === slug);
    if (art) {
      const catLabel =
        blogCategories.find((c) => c.id === art.category)?.label || art.categoryLabel;
      const breadcrumb = buildBreadcrumb(fullUrl, [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Blog', url: `${BASE_URL}/blog` },
        { name: catLabel, url: `${BASE_URL}/blog?category=${art.category}` },
        { name: art.title },
      ]);
      const isoDate = toIsoDate(art.publishedDate);
      const blogPostingNode = {
        '@type': 'BlogPosting',
        '@id': `${fullUrl}#article`,
        headline: art.title,
        description: seo.description,
        image: seo.ogImage,
        ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
        author: {
          '@type': 'Organization',
          name: `${art.author} — Velvora Solutions`,
          url: `${BASE_URL}/about/our-team`,
        },
        publisher: ORG_REF,
        mainEntityOfPage: { '@id': `${fullUrl}#webpage` },
        articleSection: art.categoryLabel,
        keywords: art.keywords || [],
        about: {
          '@type': 'Thing',
          ...(BLOG_CATEGORY_TOPIC_MAP[art.category] || { name: art.categoryLabel }),
        },
        isPartOf: { '@id': BLOG_HUB_ID },
      };
      return {
        '@context': 'https://schema.org',
        '@graph': [
          ORG_REF,
          WEBSITE_REF,
          blogPostingNode,
          {
            '@type': 'WebPage',
            '@id': `${fullUrl}#webpage`,
            url: fullUrl,
            name: seo.title,
            description: seo.description,
            isPartOf: WEBSITE_REF,
            about: { '@id': `${fullUrl}#article` },
            breadcrumb: { '@id': breadcrumb['@id'] },
          },
          breadcrumb,
        ],
      };
    }
  }

  // 11. Careers Hub (/careers) & 4 Active Job Postings (/careers/:id)
  if (cleanPath === '/careers') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Careers' },
    ]);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'CollectionPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          mainEntity: { '@id': `${fullUrl}#list` },
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        {
          '@type': 'ItemList',
          '@id': `${fullUrl}#list`,
          name: 'Open Roles at Velvora Solutions',
          itemListElement: careersJobs.map((j, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'JobPosting',
              '@id': `${BASE_URL}/careers/${j.id}#job`,
              title: j.title,
              url: `${BASE_URL}/careers/${j.id}`,
            },
          })),
        },
        breadcrumb,
      ],
    };
  }

  if (cleanPath.startsWith('/careers/')) {
    const jobId = cleanPath.replace('/careers/', '');
    const job = careersJobs.find((j) => j.id === jobId);
    if (job) {
      const breadcrumb = buildBreadcrumb(fullUrl, [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Careers', url: `${BASE_URL}/careers` },
        { name: job.title },
      ]);
      const descHtml = [
        `<p>${escapeHtmlText(job.fullOverview)}</p>`,
        '<h3>Key Responsibilities</h3><ul>',
        ...(job.responsibilities || []).map((r) => `<li>${escapeHtmlText(r)}</li>`),
        '</ul><h3>Requirements</h3><ul>',
        ...(job.requirements || []).map((r) => `<li>${escapeHtmlText(r)}</li>`),
        '</ul>',
      ].join('');
      const datePosted = toIsoDate(job.postedDate);
      const jobNode = {
        '@type': 'JobPosting',
        '@id': `${fullUrl}#job`,
        title: job.title,
        description: descHtml,
        ...(datePosted ? { datePosted } : {}),
        employmentType: 'FULL_TIME',
        hiringOrganization: ORG_REF,
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Cuddalore',
            addressRegion: 'Tamil Nadu',
            postalCode: '607002',
            addressCountry: 'IN',
          },
        },
        skills: (job.keyTags || []).join(', '),
        directApply: true,
        url: fullUrl,
      };
      return {
        '@context': 'https://schema.org',
        '@graph': [
          ORG_REF,
          WEBSITE_REF,
          jobNode,
          {
            '@type': 'WebPage',
            '@id': `${fullUrl}#webpage`,
            url: fullUrl,
            name: seo.title,
            description: seo.description,
            isPartOf: WEBSITE_REF,
            mainEntity: { '@id': `${fullUrl}#job` },
            breadcrumb: { '@id': breadcrumb['@id'] },
          },
          breadcrumb,
        ],
      };
    }
  }

  // 12. About Pages (3 routes)
  if (cleanPath === '/about/company-overview') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'About Us' },
      { name: 'Company Overview' },
    ]);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'AboutPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        breadcrumb,
      ],
    };
  }

  if (cleanPath === '/about/our-team') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'About Us', url: `${BASE_URL}/about/company-overview` },
      { name: 'Our Team' },
    ]);
    const personNodes = teamMembers.map((member) => {
      const meta = TEAM_CREDENTIALS_MAP[member.name] || {};
      const personId = `${fullUrl}#${slugifyId(member.name)}`;
      const node = {
        '@type': 'Person',
        '@id': personId,
        name: member.name,
        jobTitle: member.designation,
        worksFor: ORG_REF,
        description: member.bio.replace(/^[“"]|[”"]$/g, ''),
        ...(meta.image ? { image: meta.image } : {}),
        ...(meta.knowsAbout ? { knowsAbout: meta.knowsAbout } : {}),
        ...(meta.cred
          ? {
              hasCredential: {
                '@type': 'EducationalOccupationalCredential',
                name: meta.cred,
              },
            }
          : {}),
        ...(member.linkedin ? { sameAs: [member.linkedin] } : {}),
      };
      return node;
    });
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'AboutPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          mainEntity: personNodes.map((p) => ({ '@id': p['@id'] })),
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        ...personNodes,
        breadcrumb,
      ],
    };
  }

  if (cleanPath === '/about/partner-with-us') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'About Us', url: `${BASE_URL}/about/company-overview` },
      { name: 'Partner With Us' },
    ]);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'WebPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        breadcrumb,
      ],
    };
  }

  // 13. Resource Pages (/resources/client-testimonials, /resources/news-events)
  if (cleanPath === '/resources/client-testimonials') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Insights', url: `${BASE_URL}/insights` },
      { name: 'Client Testimonials' },
    ]);
    const reviews = (content['client-testimonials']?.items || []).map((item, idx) => ({
      '@type': 'Review',
      '@id': `${fullUrl}#review-${idx + 1}`,
      author: {
        '@type': 'Person',
        name: item.author,
        jobTitle: item.role,
        worksFor: {
          '@type': 'Organization',
          name: item.company,
        },
      },
      reviewBody: item.quote,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: item.rating || 5,
        bestRating: 5,
      },
      itemReviewed: ORG_REF,
    }));
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'CollectionPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          mainEntity: reviews.map((r) => ({ '@id': r['@id'] })),
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        ...reviews,
        breadcrumb,
      ],
    };
  }

  if (cleanPath === '/resources/news-events') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Insights', url: `${BASE_URL}/insights` },
      { name: 'News & Events' },
    ]);
    const items = (content['news-events']?.items || []).map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': item.tag === 'Company News' ? 'NewsArticle' : 'WebPageElement',
        headline: item.title,
        name: item.title,
        description: item.summary,
        url: item.href ? `${BASE_URL}${item.href}` : fullUrl,
        ...(item.tag === 'Company News' ? { publisher: ORG_REF, author: ORG_REF } : {}),
      },
    }));
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'CollectionPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          mainEntity: {
            '@type': 'ItemList',
            '@id': `${fullUrl}#list`,
            name: 'Velvora Solutions News & Events',
            itemListElement: items,
          },
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        breadcrumb,
      ],
    };
  }

  // 14. Contact Page (/contact)
  if (cleanPath === '/contact') {
    const breadcrumb = buildBreadcrumb(fullUrl, [
      { name: 'Home', url: `${BASE_URL}/` },
      { name: 'Contact Us' },
    ]);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        ORG_REF,
        WEBSITE_REF,
        {
          '@type': 'ContactPage',
          '@id': `${fullUrl}#webpage`,
          url: fullUrl,
          name: seo.title,
          description: seo.description,
          isPartOf: WEBSITE_REF,
          about: ORG_REF,
          breadcrumb: { '@id': breadcrumb['@id'] },
        },
        {
          '@type': 'LocalBusiness',
          '@id': `${fullUrl}#office-cuddalore`,
          name: 'Velvora Solutions — Main Office (Cuddalore)',
          parentOrganization: ORG_REF,
          email: company.email,
          telephone: '+91-9500834236',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Indhira Nagar',
            addressLocality: 'Cuddalore',
            addressRegion: 'Tamil Nadu',
            postalCode: '607002',
            addressCountry: 'IN',
          },
        },
        {
          '@type': 'LocalBusiness',
          '@id': `${fullUrl}#office-chennai`,
          name: 'Velvora Solutions — Branch Office (Chennai)',
          parentOrganization: ORG_REF,
          email: company.email,
          telephone: '+91-9500834236',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Porur',
            addressLocality: 'Chennai',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
          },
        },
        breadcrumb,
      ],
    };
  }

  // 15. Accessibility Statement & Privacy Policy & Any Other Generic Core WebPage
  const fallbackName =
    cleanPath === '/accessibility-statement'
      ? 'Accessibility Statement'
      : cleanPath === '/privacy-policy'
        ? 'Privacy Policy'
        : seo.h1 || seo.title;

  const breadcrumb = buildBreadcrumb(fullUrl, [
    { name: 'Home', url: `${BASE_URL}/` },
    { name: fallbackName },
  ]);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORG_REF,
      WEBSITE_REF,
      {
        '@type': 'WebPage',
        '@id': `${fullUrl}#webpage`,
        url: fullUrl,
        name: seo.title,
        description: seo.description,
        isPartOf: WEBSITE_REF,
        about: ORG_REF,
        breadcrumb: { '@id': breadcrumb['@id'] },
      },
      breadcrumb,
    ],
  };
}
