import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('Error: dist/index.html not found. Run "vite build" first.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, 'utf8');

// Import application data
const { services, solutionsData } = await import(`file:///${projectRoot.replace(/\\/g, '/')}/src/data/site.js`);
const { careersJobs } = await import(`file:///${projectRoot.replace(/\\/g, '/')}/src/data/careersData.js`);
const { caseStudies } = await import(`file:///${projectRoot.replace(/\\/g, '/')}/src/data/caseStudiesData.js`);
const { trainingPrograms } = await import(`file:///${projectRoot.replace(/\\/g, '/')}/src/data/trainingData.js`);
const { blogArticles } = await import(`file:///${projectRoot.replace(/\\/g, '/')}/src/data/blogData.js`);

const baseUrl = 'https://www.velvorasolutions.com';

const routes = [
  // 1. Core Pages (16)
  {
    route: '/',
    title: 'Velvora Solutions | ePublishing, XML, Accessibility, AI, Data, and Digital Marketing Services',
    description: 'Velvora Solutions delivers ePublishing, XML, digital accessibility, AI automation, website development, software development, data analytics, and digital marketing services worldwide.'
  },
  {
    route: '/about/company-overview',
    title: 'Company Overview & Mission | Velvora Solutions',
    description: 'Learn about Velvora Solutions: our mission, values, leadership, global publishing heritage, and digital accessibility expertise.'
  },
  {
    route: '/about/our-team',
    title: 'Our Leadership & Expert Team | Velvora Solutions',
    description: 'Meet the executive leadership, accessibility engineers, and publishing architects powering Velvora Solutions.'
  },
  {
    route: '/about/partner-with-us',
    title: 'Partner With Us | Strategic Publishing Alliances | Velvora Solutions',
    description: 'Collaborate with Velvora Solutions for global publishing workflows, vendor partnerships, accessibility compliance, and enterprise delivery.'
  },
  {
    route: '/services',
    title: 'Complete Content, Technology & Marketing Services | Velvora Solutions',
    description: 'Explore Velvora Solutions comprehensive service portfolio across ePublishing, XML composition, digital accessibility, AI automation, software engineering, and digital marketing.'
  },
  {
    route: '/solutions',
    title: 'Industry & Workflow Solutions | Velvora Solutions',
    description: 'Purpose-built solutions for publishers, universities, enterprises, and government agencies facing digital compliance, scale, and transformation challenges.'
  },
  {
    route: '/training',
    title: 'Corporate Training & Professional Certification Programs | Velvora Solutions',
    description: 'Industry-aligned professional training in digital accessibility, ePublishing, AI/ML, data analytics, and software engineering with live project internships.'
  },
  {
    route: '/case-studies',
    title: 'Client Case Studies & Enterprise Transformations | Velvora Solutions',
    description: 'Real-world case studies detailing how Velvora Solutions delivers WCAG 2.2 accessibility remediation, large-scale ePublishing conversion, and XML automation.'
  },
  {
    route: '/insights',
    title: 'Insights, Media & Research Hub | Velvora Solutions',
    description: 'Explore Velvora Solutions whitepapers, podcasts, video walkthroughs, and research on publishing technology, accessibility, and AI.'
  },
  {
    route: '/blog',
    title: 'Industry Blog & Technical Articles | Velvora Solutions',
    description: 'Authoritative guides, compliance blueprints, and technical briefings on EPUB 3, JATS/BITS XML, WCAG 2.2 AA, PDF/UA compliance, and AI workflows.'
  },
  {
    route: '/careers',
    title: 'Careers & Job Openings | Velvora Solutions',
    description: 'Explore career opportunities at Velvora Solutions in digital accessibility, editorial production, XML engineering, typesetting, and AI automation.'
  },
  {
    route: '/contact',
    title: 'Contact Velvora Solutions | Get a Proposal or Consultation',
    description: 'Get in touch with Velvora Solutions for project inquiries, accessibility audits, publishing transformation proposals, or partnership discussions.'
  },
  {
    route: '/accessibility-statement',
    title: 'Accessibility Statement & WCAG 2.2 AA Conformance | Velvora Solutions',
    description: 'Velvora Solutions accessibility statement detailing our conformance to Web Content Accessibility Guidelines (WCAG) 2.2 Level AA and ongoing inclusive design practices.'
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy & Data Protection | Velvora Solutions',
    description: 'Read how Velvora Solutions collects, protects, and manages personal data in compliance with the Digital Personal Data Protection Act and international privacy laws.'
  },
  {
    route: '/resources/news-events',
    title: 'News, Announcements & Events | Velvora Solutions',
    description: 'Stay updated on Velvora Solutions latest announcements, webinar schedules, industry conferences, and enterprise partnerships.'
  },
  {
    route: '/resources/client-testimonials',
    title: 'Client Reviews & Verified Endorsements | Velvora Solutions',
    description: 'Read verified client testimonials and enterprise reviews praising Velvora Solutions delivery speed, editorial precision, and accessibility compliance.'
  }
];

// 2. Services (13)
services.forEach((s) => {
  routes.push({
    route: `/services/${s.slug}`,
    title: `${s.title} | Velvora Solutions`,
    description: s.summary || `Specialized ${s.title} by Velvora Solutions delivering enterprise-grade quality and international standard compliance.`
  });
});

// 3. Solutions (9)
solutionsData.forEach((s) => {
  routes.push({
    route: `/solutions/${s.slug}`,
    title: `${s.title} Solutions | Velvora Solutions`,
    description: s.summary || `Targeted ${s.title} solutions engineered by Velvora Solutions to solve complex digital transformation and compliance workflows.`
  });
});

// 4. Training (8)
trainingPrograms.forEach((t) => {
  routes.push({
    route: `/training/${t.id}`,
    title: `${t.title} | Velvora Solutions Training`,
    description: t.description || `Comprehensive ${t.title} featuring live industry project mentorship and verified skill certification.`
  });
});

// 5. Case Studies (3)
caseStudies.forEach((c) => {
  routes.push({
    route: `/case-studies/${c.slug}`,
    title: `${c.title} | Case Study | Velvora Solutions`,
    description: c.summary || `Detailed case study on ${c.title} highlighting client challenge, methodology, and verified business outcomes.`
  });
});

// 6. Careers (4)
careersJobs.forEach((j) => {
  routes.push({
    route: `/careers/${j.id}`,
    title: `${j.title} | Careers at Velvora Solutions`,
    description: j.shortSummary || `Apply for the ${j.title} position at Velvora Solutions. Explore responsibilities, qualifications, and company benefits.`
  });
});

// 7. Blog Articles (21)
blogArticles.forEach((b) => {
  routes.push({
    route: `/blog/${b.slug}`,
    title: `${b.metaTitle || b.title} | Velvora Solutions`,
    description: b.metaDesc || b.summary
  });
});

console.log(`Prerendering ${routes.length} canonical routes into dist/...`);

let count = 0;
for (const item of routes) {
  const canonical = `${baseUrl}${item.route === '/' ? '/' : item.route}`;
  let html = templateHtml;

  // Replace title
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${item.title}</title>`);

  // Replace meta description
  html = html.replace(/<meta name="description" content="[\s\S]*?"\s*\/?>/, `<meta name="description" content="${item.description.replace(/"/g, '&quot;')}" />`);

  // Replace canonical URL
  html = html.replace(/<link rel="canonical" href="[\s\S]*?"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`);

  // Replace OG tags
  html = html.replace(/<meta property="og:title" content="[\s\S]*?"\s*\/?>/, `<meta property="og:title" content="${item.title.replace(/"/g, '&quot;')}" />`);
  html = html.replace(/<meta property="og:description" content="[\s\S]*?"\s*\/?>/, `<meta property="og:description" content="${item.description.replace(/"/g, '&quot;')}" />`);
  html = html.replace(/<meta property="og:url" content="[\s\S]*?"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`);

  // Replace Twitter tags
  html = html.replace(/<meta name="twitter:title" content="[\s\S]*?"\s*\/?>/, `<meta name="twitter:title" content="${item.title.replace(/"/g, '&quot;')}" />`);
  html = html.replace(/<meta name="twitter:description" content="[\s\S]*?"\s*\/?>/, `<meta name="twitter:description" content="${item.description.replace(/"/g, '&quot;')}" />`);
  html = html.replace(/<meta name="twitter:url" content="[\s\S]*?"\s*\/?>/, `<meta name="twitter:url" content="${canonical}" />`);

  if (item.route === '/') {
    fs.writeFileSync(templatePath, html, 'utf8');
  } else {
    const targetDir = path.join(distDir, item.route.replace(/^\//, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  }
  count++;
}

// Generate 404.html with noindex for server-level 404 handling
let notFoundHtml = templateHtml;
notFoundHtml = notFoundHtml.replace(/<title>[\s\S]*?<\/title>/, '<title>Page Not Found | Velvora Solutions</title>');
notFoundHtml = notFoundHtml.replace(/<meta name="description" content="[\s\S]*?"\s*\/?>/, '<meta name="description" content="The requested page could not be found on Velvora Solutions." />');
notFoundHtml = notFoundHtml.replace(/<meta name="robots" content="[\s\S]*?"\s*\/?>/, '<meta name="robots" content="noindex, nofollow" />');
notFoundHtml = notFoundHtml.replace(/<link rel="canonical" href="[\s\S]*?"\s*\/?>/, '');
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(`Successfully generated ${count} static HTML route files + dist/404.html.`);
