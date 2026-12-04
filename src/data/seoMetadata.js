import { services, solutionsData } from './site.js';
import { careersJobs } from './careersData.js';
import { caseStudies } from './caseStudiesData.js';
import { trainingPrograms } from './trainingData.js';
import { blogArticles, getBlogPath } from './blogData.js';
import { getSchemaGraphForPath } from './schemaGraph.js';

export const BASE_URL = 'https://www.velvorasolutions.com';

/**
 * Exact approved SEO metadata from Velvora_Meta_OG_Tags.xlsx.
 * Keys represent the real canonical routes in the application.
 */
export const EXCEL_ROUTE_SEO = {
  '/': {
    excelRow: 1,
    pageName: 'Home',
    title: 'Velvora Solutions | Accessibility, ePublishing & AI Services',
    description: 'Velvora Solutions delivers digital accessibility, ePublishing, XML, AI automation, web and data services for publishers, universities and enterprises worldwide.',
    keywords: 'digital accessibility and ePublishing services',
    h1: 'Accessible, Intelligent Digital Solutions for Publishers, Education & Enterprise',
    canonical: `${BASE_URL}/`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Velvora Solutions | Accessibility, ePublishing & AI Services',
    ogDescription: 'Velvora Solutions delivers digital accessibility, ePublishing, XML, AI automation, web and data services for publishers, universities and enterprises worldwide.',
    ogUrl: `${BASE_URL}/`,
    ogImage: `${BASE_URL}/og/home.jpg`,
    ogImageAlt: 'Velvora Solutions – accessible digital solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Velvora Solutions | Accessibility, ePublishing & AI Services',
    twitterDescription: 'Velvora Solutions delivers digital accessibility, ePublishing, XML, AI automation, web and data services for publishers, universities and enterprises worldwide.',
    twitterImage: `${BASE_URL}/og/home.jpg`,
  },
  '/about/company-overview': {
    excelRow: 2,
    pageName: 'About Us',
    excelProposedUrl: `${BASE_URL}/about`,
    title: 'About Velvora Solutions | Accessibility & ePublishing Team',
    description: 'Meet Velvora Solutions: a technology partner helping publishers, universities and enterprises make content accessible, structured and ready for every platform.',
    keywords: 'Velvora Solutions company',
    h1: 'About Velvora Solutions',
    canonical: `${BASE_URL}/about/company-overview`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'About Velvora Solutions | Accessibility & ePublishing Team',
    ogDescription: 'Meet Velvora Solutions: a technology partner helping publishers, universities and enterprises make content accessible, structured and ready for every platform.',
    ogUrl: `${BASE_URL}/about/company-overview`,
    ogImage: `${BASE_URL}/og/about.jpg`,
    ogImageAlt: 'About Us – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'About Velvora Solutions | Accessibility & ePublishing Team',
    twitterDescription: 'Meet Velvora Solutions: a technology partner helping publishers, universities and enterprises make content accessible, structured and ready for every platform.',
    twitterImage: `${BASE_URL}/og/about.jpg`,
  },
  '/services': {
    excelRow: 3,
    pageName: 'Services (Overview)',
    title: 'Accessibility, ePublishing, AI & Web Services | Velvora',
    description: 'Explore Velvora services: digital accessibility, PDF remediation, ePublishing, XML conversion, AI automation, web and software development, data and marketing.',
    keywords: 'accessibility and publishing services',
    h1: 'Digital Accessibility, Publishing & Technology Services',
    canonical: `${BASE_URL}/services`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Accessibility, ePublishing, AI & Web Services | Velvora',
    ogDescription: 'Explore Velvora services: digital accessibility, PDF remediation, ePublishing, XML conversion, AI automation, web and software development, data and marketing.',
    ogUrl: `${BASE_URL}/services`,
    ogImage: `${BASE_URL}/og/services.jpg`,
    ogImageAlt: 'Services (Overview) – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Accessibility, ePublishing, AI & Web Services | Velvora',
    twitterDescription: 'Explore Velvora services: digital accessibility, PDF remediation, ePublishing, XML conversion, AI automation, web and software development, data and marketing.',
    twitterImage: `${BASE_URL}/og/services.jpg`,
  },
  '/services/digital-accessibility': {
    excelRow: 4,
    pageName: 'Digital Accessibility',
    title: 'Digital Accessibility Services | WCAG 2.2 Audits | Velvora',
    description: 'Make websites, documents and apps accessible to everyone. Velvora delivers WCAG 2.2, ADA and Section 508 audits, remediation and compliance reporting.',
    keywords: 'digital accessibility services',
    h1: 'Digital Accessibility & WCAG Compliance Services',
    canonical: `${BASE_URL}/services/digital-accessibility`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Digital Accessibility Services | WCAG 2.2 Audits | Velvora',
    ogDescription: 'Make websites, documents and apps accessible to everyone. Velvora delivers WCAG 2.2, ADA and Section 508 audits, remediation and compliance reporting.',
    ogUrl: `${BASE_URL}/services/digital-accessibility`,
    ogImage: `${BASE_URL}/og/services-digital-accessibility.jpg`,
    ogImageAlt: 'Digital Accessibility – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Digital Accessibility Services | WCAG 2.2 Audits | Velvora',
    twitterDescription: 'Make websites, documents and apps accessible to everyone. Velvora delivers WCAG 2.2, ADA and Section 508 audits, remediation and compliance reporting.',
    twitterImage: `${BASE_URL}/og/services-digital-accessibility.jpg`,
  },
  '/services/epublishing': {
    excelRow: 6,
    pageName: 'ePublishing',
    title: 'ePublishing Services | EPUB3, Accessible eBooks | Velvora',
    description: 'End-to-end ePublishing for publishers: EPUB3 and accessible eBook conversion, typesetting, validation and distribution-ready files for every platform.',
    keywords: 'ePublishing services',
    h1: 'ePublishing & Accessible eBook Production',
    canonical: `${BASE_URL}/services/epublishing`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'ePublishing Services | EPUB3, Accessible eBooks | Velvora',
    ogDescription: 'End-to-end ePublishing for publishers: EPUB3 and accessible eBook conversion, typesetting, validation and distribution-ready files for every platform.',
    ogUrl: `${BASE_URL}/services/epublishing`,
    ogImage: `${BASE_URL}/og/services-epublishing.jpg`,
    ogImageAlt: 'ePublishing – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'ePublishing Services | EPUB3, Accessible eBooks | Velvora',
    twitterDescription: 'End-to-end ePublishing for publishers: EPUB3 and accessible eBook conversion, typesetting, validation and distribution-ready files for every platform.',
    twitterImage: `${BASE_URL}/og/services-epublishing.jpg`,
  },
  '/services/xml': {
    excelRow: 7,
    pageName: 'XML Services',
    excelProposedUrl: `${BASE_URL}/services/xml-services`,
    title: 'XML Conversion Services | JATS, BITS & DITA | Velvora',
    description: 'Convert content to clean, standards-compliant XML (JATS, BITS, DITA, custom DTDs) with QA-checked structure for journals, books and archives.',
    keywords: 'XML conversion services',
    h1: 'XML Conversion & Content Structuring',
    canonical: `${BASE_URL}/services/xml`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'XML Conversion Services | JATS, BITS & DITA | Velvora',
    ogDescription: 'Convert content to clean, standards-compliant XML (JATS, BITS, DITA, custom DTDs) with QA-checked structure for journals, books and archives.',
    ogUrl: `${BASE_URL}/services/xml`,
    ogImage: `${BASE_URL}/og/services-xml-services.jpg`,
    ogImageAlt: 'XML Services – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'XML Conversion Services | JATS, BITS & DITA | Velvora',
    twitterDescription: 'Convert content to clean, standards-compliant XML (JATS, BITS, DITA, custom DTDs) with QA-checked structure for journals, books and archives.',
    twitterImage: `${BASE_URL}/og/services-xml-services.jpg`,
  },
  '/services/ai-automation': {
    excelRow: 8,
    pageName: 'AI & Document Automation',
    title: 'AI & Document Automation Services | Velvora Solutions',
    description: 'Automate document-heavy workflows with AI: data extraction, classification, content tagging and accessibility checks that cut turnaround and manual effort.',
    keywords: 'AI document automation',
    h1: 'AI & Document Automation Solutions',
    canonical: `${BASE_URL}/services/ai-automation`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'AI & Document Automation Services | Velvora Solutions',
    ogDescription: 'Automate document-heavy workflows with AI: data extraction, classification, content tagging and accessibility checks that cut turnaround and manual effort.',
    ogUrl: `${BASE_URL}/services/ai-automation`,
    ogImage: `${BASE_URL}/og/services-ai-automation.jpg`,
    ogImageAlt: 'AI & Document Automation – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'AI & Document Automation Services | Velvora Solutions',
    twitterDescription: 'Automate document-heavy workflows with AI: data extraction, classification, content tagging and accessibility checks that cut turnaround and manual effort.',
    twitterImage: `${BASE_URL}/og/services-ai-automation.jpg`,
  },
  '/services/website-development': {
    excelRow: 9,
    pageName: 'Website Development',
    title: 'Accessible Website Development Services | Velvora Solutions',
    description: 'Fast, SEO-ready and WCAG-accessible websites built on modern stacks, designed to convert visitors and easy for your team to manage and grow.',
    keywords: 'accessible website development',
    h1: 'Accessible, High-Performance Website Development',
    canonical: `${BASE_URL}/services/website-development`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Accessible Website Development Services | Velvora Solutions',
    ogDescription: 'Fast, SEO-ready and WCAG-accessible websites built on modern stacks, designed to convert visitors and easy for your team to manage and grow.',
    ogUrl: `${BASE_URL}/services/website-development`,
    ogImage: `${BASE_URL}/og/services-website-development.jpg`,
    ogImageAlt: 'Website Development – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Accessible Website Development Services | Velvora Solutions',
    twitterDescription: 'Fast, SEO-ready and WCAG-accessible websites built on modern stacks, designed to convert visitors and easy for your team to manage and grow.',
    twitterImage: `${BASE_URL}/og/services-website-development.jpg`,
  },
  '/services/software-development': {
    excelRow: 10,
    pageName: 'Software Development',
    title: 'Custom Software Development Services | Velvora Solutions',
    description: 'Custom software, web apps and integrations built around your workflows, from publishing platforms to internal tools, with security and scale in mind.',
    keywords: 'custom software development',
    h1: 'Custom Software Development',
    canonical: `${BASE_URL}/services/software-development`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Custom Software Development Services | Velvora Solutions',
    ogDescription: 'Custom software, web apps and integrations built around your workflows, from publishing platforms to internal tools, with security and scale in mind.',
    ogUrl: `${BASE_URL}/services/software-development`,
    ogImage: `${BASE_URL}/og/services-software-development.jpg`,
    ogImageAlt: 'Software Development – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Custom Software Development Services | Velvora Solutions',
    twitterDescription: 'Custom software, web apps and integrations built around your workflows, from publishing platforms to internal tools, with security and scale in mind.',
    twitterImage: `${BASE_URL}/og/services-software-development.jpg`,
  },
  '/services/data-analytics': {
    excelRow: 11,
    pageName: 'Data Analytics',
    title: 'Data Analytics & BI Dashboard Services | Velvora Solutions',
    description: "Turn scattered data into clear decisions with Velvora's data engineering, BI dashboards and analytics for publishers, institutions and enterprises.",
    keywords: 'data analytics services',
    h1: 'Data Analytics & Business Intelligence',
    canonical: `${BASE_URL}/services/data-analytics`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Data Analytics & BI Dashboard Services | Velvora Solutions',
    ogDescription: "Turn scattered data into clear decisions with Velvora's data engineering, BI dashboards and analytics for publishers, institutions and enterprises.",
    ogUrl: `${BASE_URL}/services/data-analytics`,
    ogImage: `${BASE_URL}/og/services-data-analytics.jpg`,
    ogImageAlt: 'Data Analytics – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Data Analytics & BI Dashboard Services | Velvora Solutions',
    twitterDescription: "Turn scattered data into clear decisions with Velvora's data engineering, BI dashboards and analytics for publishers, institutions and enterprises.",
    twitterImage: `${BASE_URL}/og/services-data-analytics.jpg`,
  },
  '/services/digital-marketing': {
    excelRow: 12,
    pageName: 'Digital Marketing',
    title: 'Digital Marketing Services | SEO, AEO & Paid Media | Velvora',
    description: 'Grow qualified demand with SEO, AI-search (AEO/GEO) optimisation, paid media, email and content marketing, all measured against pipeline and ROI.',
    keywords: 'B2B digital marketing services',
    h1: 'Digital Marketing That Drives Measurable Growth',
    canonical: `${BASE_URL}/services/digital-marketing`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Digital Marketing Services | SEO, AEO & Paid Media | Velvora',
    ogDescription: 'Grow qualified demand with SEO, AI-search (AEO/GEO) optimisation, paid media, email and content marketing, all measured against pipeline and ROI.',
    ogUrl: `${BASE_URL}/services/digital-marketing`,
    ogImage: `${BASE_URL}/og/services-digital-marketing.jpg`,
    ogImageAlt: 'Digital Marketing – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Digital Marketing Services | SEO, AEO & Paid Media | Velvora',
    twitterDescription: 'Grow qualified demand with SEO, AI-search (AEO/GEO) optimisation, paid media, email and content marketing, all measured against pipeline and ROI.',
    twitterImage: `${BASE_URL}/og/services-digital-marketing.jpg`,
  },
  '/solutions/publishers': {
    excelRow: 13,
    pageName: 'Industry: Publishers',
    excelProposedUrl: `${BASE_URL}/industries/publishers`,
    title: 'Accessibility & Content Services for Publishers | Velvora',
    description: 'Help every reader access your content. Velvora provides accessible EPUB, XML, PDF remediation and automation services built for book and journal publishers.',
    keywords: 'publishing technology services',
    h1: 'Content & Accessibility Solutions for Publishers',
    canonical: `${BASE_URL}/solutions/publishers`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Accessibility & Content Services for Publishers | Velvora',
    ogDescription: 'Help every reader access your content. Velvora provides accessible EPUB, XML, PDF remediation and automation services built for book and journal publishers.',
    ogUrl: `${BASE_URL}/solutions/publishers`,
    ogImage: `${BASE_URL}/og/industries-publishers.jpg`,
    ogImageAlt: 'Industry: Publishers – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Accessibility & Content Services for Publishers | Velvora',
    twitterDescription: 'Help every reader access your content. Velvora provides accessible EPUB, XML, PDF remediation and automation services built for book and journal publishers.',
    twitterImage: `${BASE_URL}/og/industries-publishers.jpg`,
  },
  '/solutions/universities': {
    excelRow: 14,
    pageName: 'Industry: Universities & Schools',
    excelProposedUrl: `${BASE_URL}/industries/education`,
    title: 'Digital Accessibility for Universities & Schools | Velvora',
    description: 'Make course materials, PDFs and websites accessible for every student. WCAG-compliant remediation, training and support for universities and schools.',
    keywords: 'accessibility for universities',
    h1: 'Accessibility Solutions for Universities & Schools',
    canonical: `${BASE_URL}/solutions/universities`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Digital Accessibility for Universities & Schools | Velvora',
    ogDescription: 'Make course materials, PDFs and websites accessible for every student. WCAG-compliant remediation, training and support for universities and schools.',
    ogUrl: `${BASE_URL}/solutions/universities`,
    ogImage: `${BASE_URL}/og/industries-education.jpg`,
    ogImageAlt: 'Industry: Universities & Schools – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Digital Accessibility for Universities & Schools | Velvora',
    twitterDescription: 'Make course materials, PDFs and websites accessible for every student. WCAG-compliant remediation, training and support for universities and schools.',
    twitterImage: `${BASE_URL}/og/industries-education.jpg`,
  },
  '/solutions/enterprises': {
    excelRow: 15,
    pageName: 'Industry: Enterprises',
    excelProposedUrl: `${BASE_URL}/industries/enterprise`,
    title: 'Enterprise Accessibility, AI & Data Solutions | Velvora',
    description: 'Reduce compliance risk and manual effort. Velvora delivers accessibility, document automation, software and data solutions for enterprise teams.',
    keywords: 'enterprise accessibility compliance',
    h1: 'Accessibility & Automation for Enterprises',
    canonical: `${BASE_URL}/solutions/enterprises`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Enterprise Accessibility, AI & Data Solutions | Velvora',
    ogDescription: 'Reduce compliance risk and manual effort. Velvora delivers accessibility, document automation, software and data solutions for enterprise teams.',
    ogUrl: `${BASE_URL}/solutions/enterprises`,
    ogImage: `${BASE_URL}/og/industries-enterprise.jpg`,
    ogImageAlt: 'Industry: Enterprises – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Enterprise Accessibility, AI & Data Solutions | Velvora',
    twitterDescription: 'Reduce compliance risk and manual effort. Velvora delivers accessibility, document automation, software and data solutions for enterprise teams.',
    twitterImage: `${BASE_URL}/og/industries-enterprise.jpg`,
  },
  '/solutions/government': {
    excelRow: 16,
    pageName: 'Industry: Government',
    excelProposedUrl: `${BASE_URL}/industries/government`,
    title: 'Government Accessibility & Section 508 Services | Velvora',
    description: "Meet Section 508, ADA and WCAG requirements for public documents and websites with Velvora's audits, PDF remediation and accessible publishing.",
    keywords: 'Section 508 accessibility government',
    h1: 'Accessibility Compliance for Government & Public Sector',
    canonical: `${BASE_URL}/solutions/government`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Government Accessibility & Section 508 Services | Velvora',
    ogDescription: "Meet Section 508, ADA and WCAG requirements for public documents and websites with Velvora's audits, PDF remediation and accessible publishing.",
    ogUrl: `${BASE_URL}/solutions/government`,
    ogImage: `${BASE_URL}/og/industries-government.jpg`,
    ogImageAlt: 'Industry: Government – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Government Accessibility & Section 508 Services | Velvora',
    twitterDescription: "Meet Section 508, ADA and WCAG requirements for public documents and websites with Velvora's audits, PDF remediation and accessible publishing.",
    twitterImage: `${BASE_URL}/og/industries-government.jpg`,
  },
  '/training/digital-accessibility-training': {
    excelRow: 17,
    pageName: 'PDF Accessibility Training',
    excelProposedUrl: `${BASE_URL}/training/pdf-accessibility-training`,
    title: 'PDF Accessibility Training | Live Online Course | Velvora',
    description: 'Learn to create and fix accessible PDFs in live online sessions (English & Tamil). Hands-on tagging, reading order, alt text and PDF/UA checks.',
    keywords: 'PDF accessibility training',
    h1: 'PDF Accessibility Training: Live Online',
    canonical: `${BASE_URL}/training/digital-accessibility-training`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'PDF Accessibility Training | Live Online Course | Velvora',
    ogDescription: 'Learn to create and fix accessible PDFs in live online sessions (English & Tamil). Hands-on tagging, reading order, alt text and PDF/UA checks.',
    ogUrl: `${BASE_URL}/training/digital-accessibility-training`,
    ogImage: `${BASE_URL}/og/training-pdf-accessibility-training.jpg`,
    ogImageAlt: 'PDF Accessibility Training – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'PDF Accessibility Training | Live Online Course | Velvora',
    twitterDescription: 'Learn to create and fix accessible PDFs in live online sessions (English & Tamil). Hands-on tagging, reading order, alt text and PDF/UA checks.',
    twitterImage: `${BASE_URL}/og/training-pdf-accessibility-training.jpg`,
  },
  '/insights': {
    excelRow: 18,
    pageName: 'Insights / Blog',
    title: 'Insights on Accessibility, ePublishing & AI | Velvora',
    description: 'Guides, updates and expert insight on digital accessibility, WCAG, accessible publishing, XML workflows and AI automation from the Velvora team.',
    keywords: 'accessibility and publishing insights',
    h1: 'Insights & Resources',
    canonical: `${BASE_URL}/insights`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Insights on Accessibility, ePublishing & AI | Velvora',
    ogDescription: 'Guides, updates and expert insight on digital accessibility, WCAG, accessible publishing, XML workflows and AI automation from the Velvora team.',
    ogUrl: `${BASE_URL}/insights`,
    ogImage: `${BASE_URL}/og/insights.jpg`,
    ogImageAlt: 'Insights / Blog – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Insights on Accessibility, ePublishing & AI | Velvora',
    twitterDescription: 'Guides, updates and expert insight on digital accessibility, WCAG, accessible publishing, XML workflows and AI automation from the Velvora team.',
    twitterImage: `${BASE_URL}/og/insights.jpg`,
  },
  '/careers': {
    excelRow: 19,
    pageName: 'Careers',
    title: 'Careers at Velvora Solutions | Accessibility & Tech Jobs',
    description: 'Join Velvora Solutions and build accessible, intelligent digital products. Explore open roles in accessibility, publishing, development and data.',
    keywords: 'accessibility jobs',
    h1: 'Careers at Velvora Solutions',
    canonical: `${BASE_URL}/careers`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Careers at Velvora Solutions | Accessibility & Tech Jobs',
    ogDescription: 'Join Velvora Solutions and build accessible, intelligent digital products. Explore open roles in accessibility, publishing, development and data.',
    ogUrl: `${BASE_URL}/careers`,
    ogImage: `${BASE_URL}/og/careers.jpg`,
    ogImageAlt: 'Careers – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Careers at Velvora Solutions | Accessibility & Tech Jobs',
    twitterDescription: 'Join Velvora Solutions and build accessible, intelligent digital products. Explore open roles in accessibility, publishing, development and data.',
    twitterImage: `${BASE_URL}/og/careers.jpg`,
  },
  '/contact': {
    excelRow: 20,
    pageName: 'Contact Us',
    title: 'Contact Velvora Solutions | Get a Free Accessibility Consult',
    description: 'Talk to Velvora about accessibility, ePublishing, XML, AI or web projects. Request a free consultation or quote and hear back within one business day.',
    keywords: 'contact Velvora Solutions',
    h1: 'Contact Velvora Solutions',
    canonical: `${BASE_URL}/contact`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Contact Velvora Solutions | Get a Free Accessibility Consult',
    ogDescription: 'Talk to Velvora about accessibility, ePublishing, XML, AI or web projects. Request a free consultation or quote and hear back within one business day.',
    ogUrl: `${BASE_URL}/contact`,
    ogImage: `${BASE_URL}/og/contact.jpg`,
    ogImageAlt: 'Contact Us – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Contact Velvora Solutions | Get a Free Accessibility Consult',
    twitterDescription: 'Talk to Velvora about accessibility, ePublishing, XML, AI or web projects. Request a free consultation or quote and hear back within one business day.',
    twitterImage: `${BASE_URL}/og/contact.jpg`,
  },
  '/privacy-policy': {
    excelRow: 21,
    pageName: 'Privacy Policy',
    title: 'Privacy Policy | How We Protect Your Data | Velvora',
    description: 'Read how Velvora Solutions collects, uses and protects your personal information when you use our website and services.',
    keywords: 'privacy policy',
    h1: 'Privacy Policy',
    canonical: `${BASE_URL}/privacy-policy`,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: 'Privacy Policy | How We Protect Your Data | Velvora',
    ogDescription: 'Read how Velvora Solutions collects, uses and protects your personal information when you use our website and services.',
    ogUrl: `${BASE_URL}/privacy-policy`,
    ogImage: `${BASE_URL}/og/privacy-policy.jpg`,
    ogImageAlt: 'Privacy Policy – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Privacy Policy | How We Protect Your Data | Velvora',
    twitterDescription: 'Read how Velvora Solutions collects, uses and protects your personal information when you use our website and services.',
    twitterImage: `${BASE_URL}/og/privacy-policy.jpg`,
  },
  '/404': {
    excelRow: 22,
    pageName: '404 Page',
    title: 'Page Not Found | Velvora Solutions',
    description: "The page you're looking for doesn't exist. Explore Velvora's accessibility, ePublishing, AI and web services or contact our team.",
    keywords: null,
    h1: 'Page Not Found',
    canonical: null,
    robots: 'noindex, follow',
    ogType: 'website',
    ogTitle: 'Page Not Found | Velvora Solutions',
    ogDescription: "The page you're looking for doesn't exist. Explore Velvora's accessibility, ePublishing, AI and web services or contact our team.",
    ogUrl: `${BASE_URL}/404`,
    ogImage: `${BASE_URL}/og/404.jpg`,
    ogImageAlt: '404 Page – Velvora Solutions',
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Page Not Found | Velvora Solutions',
    twitterDescription: "The page you're looking for doesn't exist. Explore Velvora's accessibility, ePublishing, AI and web services or contact our team.",
    twitterImage: `${BASE_URL}/og/404.jpg`,
  },
};

function makeStandardSeo({ route, title, description, keywords, h1, ogType = 'website', ogImage, ogImageAlt = `${title}` }) {
  const cleanRoute = route === '/' ? '/' : route.replace(/\/+$/, '');
  const fullUrl = `${BASE_URL}${cleanRoute}`;
  const slugImg = cleanRoute === '/' ? 'home.jpg' : `${cleanRoute.replace(/^\//, '').replace(/\//g, '-')}.jpg`;
  const finalOgImage = ogImage || `${BASE_URL}/og/${slugImg}`;
  return {
    title,
    description,
    keywords: keywords || null,
    h1: h1 || title,
    canonical: fullUrl,
    robots: 'index, follow',
    ogType,
    ogTitle: title,
    ogDescription: description,
    ogUrl: fullUrl,
    ogImage: finalOgImage,
    ogImageAlt,
    ogSiteName: 'Velvora Solutions',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: finalOgImage,
  };
}

// Build complete map for all 74 canonical routes + /404
const ADDITIONAL_CORE_SEO = {
  '/about/our-team': makeStandardSeo({
    route: '/about/our-team',
    title: 'Our Leadership & Expert Team | Velvora Solutions',
    description: 'Meet the executive leadership, accessibility engineers, and publishing architects powering Velvora Solutions.',
    keywords: 'Velvora Solutions leadership and team',
    h1: 'Meet the People Behind Velvora',
    ogImageAlt: 'Our Team – Velvora Solutions',
  }),
  '/about/partner-with-us': makeStandardSeo({
    route: '/about/partner-with-us',
    title: 'Partner With Us | Strategic Publishing Alliances | Velvora Solutions',
    description: 'Collaborate with Velvora Solutions for global publishing workflows, vendor partnerships, accessibility compliance, and enterprise delivery.',
    keywords: 'Velvora Solutions partnerships and vendor alliances',
    h1: 'Collaborate. Innovate. Grow Together.',
    ogImageAlt: 'Partner With Us – Velvora Solutions',
  }),
  '/solutions': makeStandardSeo({
    route: '/solutions',
    title: 'Industry & Workflow Solutions | Velvora Solutions',
    description: 'Purpose-built solutions for publishers, universities, enterprises, and government agencies facing digital compliance, scale, and transformation challenges.',
    keywords: 'publishing and accessibility workflow solutions',
    h1: 'Enterprise Architectures Engineered for Scale',
    ogImageAlt: 'Solutions – Velvora Solutions',
  }),
  '/training': makeStandardSeo({
    route: '/training',
    title: 'Corporate Training & Professional Certification Programs | Velvora Solutions',
    description: 'Industry-aligned professional training in digital accessibility, ePublishing, AI/ML, data analytics, and software engineering with live project internships.',
    keywords: 'digital accessibility and ePublishing training programs',
    h1: 'Training & Internship Programs',
    ogImageAlt: 'Training – Velvora Solutions',
  }),
  '/case-studies': makeStandardSeo({
    route: '/case-studies',
    title: 'Client Case Studies & Enterprise Transformations | Velvora Solutions',
    description: 'Real-world case studies detailing how Velvora Solutions delivers WCAG 2.2 accessibility remediation, large-scale ePublishing conversion, and XML automation.',
    keywords: 'accessibility and ePublishing case studies',
    h1: 'Case Studies',
    ogImageAlt: 'Case Studies – Velvora Solutions',
  }),
  '/blog': makeStandardSeo({
    route: '/blog',
    title: 'Industry Blog & Technical Articles | Velvora Solutions',
    description: 'Authoritative guides, compliance blueprints, and technical briefings on EPUB 3, JATS/BITS XML, WCAG 2.2 AA, PDF/UA compliance, and AI workflows.',
    keywords: 'WCAG 2.2 PDF/UA and EPUB 3 blog',
    h1: 'Industry Blog & Knowledge Hub',
    ogImageAlt: 'Blog – Velvora Solutions',
  }),
  '/accessibility-statement': makeStandardSeo({
    route: '/accessibility-statement',
    title: 'Accessibility Statement & WCAG 2.2 AA Conformance | Velvora Solutions',
    description: 'Velvora Solutions accessibility statement detailing our conformance to Web Content Accessibility Guidelines (WCAG) 2.2 Level AA and ongoing inclusive design practices.',
    keywords: 'Velvora Solutions WCAG 2.2 accessibility statement',
    h1: 'Accessibility Statement',
    ogImageAlt: 'Accessibility Statement – Velvora Solutions',
  }),
  '/resources/news-events': makeStandardSeo({
    route: '/resources/news-events',
    title: 'News, Announcements & Events | Velvora Solutions',
    description: 'Stay updated on Velvora Solutions latest announcements, webinar schedules, industry conferences, and enterprise partnerships.',
    keywords: 'Velvora Solutions news and events',
    h1: 'News & Events',
    ogImageAlt: 'News & Events – Velvora Solutions',
  }),
  '/resources/client-testimonials': makeStandardSeo({
    route: '/resources/client-testimonials',
    title: 'Client Reviews & Verified Endorsements | Velvora Solutions',
    description: 'Read verified client testimonials and enterprise reviews praising Velvora Solutions delivery speed, editorial precision, and accessibility compliance.',
    keywords: 'Velvora Solutions client testimonials',
    h1: 'Client Testimonials',
    ogImageAlt: 'Client Testimonials – Velvora Solutions',
  }),
};

export const ALL_ROUTES_SEO = {
  ...ADDITIONAL_CORE_SEO,
  ...EXCEL_ROUTE_SEO,
};

const NEED_SOLUTION_DESCRIPTIONS = {
  'back-catalogue': 'Convert legacy print and backlist catalogues with OCR, XML structuring, EPUB 3 conversion, and full PDF/EPUB accessibility remediation for global compliance.',
  'xml-first': 'Adopt XML-first publishing workflows to turn manuscripts into structured JATS/BITS XML, multi-format outputs, enriched metadata, and accessible editions.',
  'print-archive': 'Digitize physical archives through high-resolution scanning, OCR, XML structuring, metadata tagging, and searchable long-term digital preservation.',
  'ai-workflows': 'Eliminate repetitive manual tasks with custom AI document processing, intelligent workflow discovery, human-in-the-loop QA, and scalable automation.',
  'accessible-dashboards': 'Turn raw organizational data into clear, interactive BI dashboards and executive reports built with WCAG accessibility review and team training.',
};

const TRAINING_DESCRIPTIONS = {
  'internship-program': 'Work directly on live production projects in Cuddalore, Chennai, or live online across ePublishing, AI/ML, Data Analytics, Accessibility, and Software Development.',
  'epublishing-training': 'Learn XML-based publishing, content conversion, EPUB 3 architecture, and automated QA used by global publishing houses ready for Kindle and Apple Books.',
  'ai-ml-training': 'Build practical capabilities in machine learning, feature engineering, deep learning, NLP, Computer Vision, and containerized production model deployment.',
  'generative-ai-training': 'Master LLM APIs, prompt engineering, vector database embeddings, Retrieval-Augmented Generation (RAG), and multi-agent systems with LangChain and LlamaIndex.',
  'data-analytics-bi-training': 'Master advanced SQL, star-schema data modeling, DAX calculations, Microsoft Power BI executive dashboards, and Python data storytelling.',
  'software-development-training': 'Build scalable full-stack web applications with React.js, Node.js, TypeScript, Python, PostgreSQL database architecture, REST APIs, and cloud deployments.',
  'digital-marketing-training': 'Gain practical mastery in technical SEO, Google Analytics 4 (GA4), Google and Meta paid performance advertising, content funnels, and conversion optimization.',
};

// Remaining services not overridden in Excel
services.forEach((s) => {
  const route = `/services/${s.slug}`;
  if (!ALL_ROUTES_SEO[route]) {
    ALL_ROUTES_SEO[route] = makeStandardSeo({
      route,
      title: `${s.title} | Velvora Solutions`,
      description: s.metaDesc || s.short,
      keywords: `${s.title}, Velvora Solutions`,
      h1: s.title,
      ogImageAlt: `${s.title} – Velvora Solutions`,
    });
  }
});

// Remaining solutions not overridden in Excel
solutionsData.forEach((s) => {
  const route = `/solutions/${s.slug}`;
  if (!ALL_ROUTES_SEO[route]) {
    ALL_ROUTES_SEO[route] = makeStandardSeo({
      route,
      title: `${s.title} Solutions | Velvora Solutions`,
      description: NEED_SOLUTION_DESCRIPTIONS[s.slug] || `${s.title}: ${s.challenges[0]} and ${s.benefits[0]}.`,
      keywords: `${s.title} workflow, Velvora Solutions`,
      h1: s.title,
      ogImageAlt: `${s.title} – Velvora Solutions`,
    });
  }
});

// Remaining training programs not overridden in Excel
trainingPrograms.forEach((t) => {
  const route = `/training/${t.id}`;
  if (!ALL_ROUTES_SEO[route]) {
    ALL_ROUTES_SEO[route] = makeStandardSeo({
      route,
      title: `${t.title} | Velvora Solutions Training`,
      description: TRAINING_DESCRIPTIONS[t.id] || t.lead,
      keywords: `${t.title}, Velvora Academy`,
      h1: t.title,
      ogImageAlt: `${t.title} – Velvora Solutions`,
    });
  }
});

// Case studies
caseStudies.forEach((c) => {
  const route = `/case-studies/${c.slug}`;
  if (!ALL_ROUTES_SEO[route]) {
    ALL_ROUTES_SEO[route] = makeStandardSeo({
      route,
      title: `${c.title} | Case Study | Velvora Solutions`,
      description: c.summary || `Detailed case study on ${c.title} highlighting client challenge, methodology, and verified business outcomes.`,
      keywords: `${c.title}, case study, Velvora Solutions`,
      h1: c.title,
      ogImageAlt: `${c.title} – Velvora Solutions`,
    });
  }
});

// Career jobs
careersJobs.forEach((j) => {
  const route = `/careers/${j.id}`;
  if (!ALL_ROUTES_SEO[route]) {
    ALL_ROUTES_SEO[route] = makeStandardSeo({
      route,
      title: `${j.title} | Careers at Velvora Solutions`,
      description: j.shortSummary || `Apply for the ${j.title} position at Velvora Solutions. Explore responsibilities, qualifications, and company benefits.`,
      keywords: `${j.title}, careers, Velvora Solutions`,
      h1: j.title,
      ogImageAlt: `${j.title} – Velvora Solutions`,
    });
  }
});

// Blog articles
blogArticles.forEach((b) => {
  const route = getBlogPath(b);
  if (!ALL_ROUTES_SEO[route]) {
    const rawBlogTitle = b.metaTitle || b.title;
    const blogTitle = /\|\s*Velvora(\s+Solutions)?$/i.test(rawBlogTitle)
      ? rawBlogTitle
      : `${rawBlogTitle} | Velvora Solutions`;
    ALL_ROUTES_SEO[route] = makeStandardSeo({
      route,
      title: blogTitle,
      description: b.metaDesc || b.summary,
      keywords: Array.isArray(b.keywords) && b.keywords.length ? b.keywords.join(', ') : `${b.title}, Velvora Solutions`,
      h1: b.title,
      ogType: 'article',
      ogImage: `${BASE_URL}/og/blog-${b.id}.jpg`,
      ogImageAlt: `${b.title} – Velvora Solutions`,
    });
  }
});

export function getSeoForPath(pathname) {
  const normalized = !pathname || pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (ALL_ROUTES_SEO[normalized]) {
    return ALL_ROUTES_SEO[normalized];
  }
  return ALL_ROUTES_SEO['/404'];
}

export function applySeoToDocument(seo, pathname) {
  if (typeof document === 'undefined' || !seo) return;

  document.title = seo.title;

  const setMeta = (attr, key, value) => {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('name', 'description', seo.description);
  const kwEl = document.head.querySelector('meta[name="keywords"]');
  if (seo.keywords) {
    setMeta('name', 'keywords', seo.keywords);
  } else if (kwEl) {
    kwEl.remove();
  }
  setMeta('name', 'robots', seo.robots || 'index, follow');

  let canonicalEl = document.head.querySelector('link[rel="canonical"]');
  if (seo.canonical) {
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', seo.canonical);
  } else if (canonicalEl) {
    canonicalEl.remove();
  }

  setMeta('property', 'og:type', seo.ogType || 'website');
  setMeta('property', 'og:title', seo.ogTitle || seo.title);
  setMeta('property', 'og:description', seo.ogDescription || seo.description);
  setMeta('property', 'og:url', seo.ogUrl);
  setMeta('property', 'og:image', seo.ogImage);
  setMeta('property', 'og:image:alt', seo.ogImageAlt || seo.ogTitle || seo.title);
  setMeta('property', 'og:site_name', seo.ogSiteName || 'Velvora Solutions');
  setMeta('property', 'og:locale', seo.ogLocale || 'en_US');

  setMeta('name', 'twitter:card', seo.twitterCard || 'summary_large_image');
  setMeta('name', 'twitter:title', seo.twitterTitle || seo.title);
  setMeta('name', 'twitter:description', seo.twitterDescription || seo.description);
  setMeta('name', 'twitter:image', seo.twitterImage || seo.ogImage);

  // Sync unified per-route JSON-LD @graph
  const resolvedPath =
    pathname ||
    (seo.canonical ? new URL(seo.canonical).pathname : window.location.pathname) ||
    '/404';
  const graph = getSchemaGraphForPath(resolvedPath, seo);
  let schemaEl = document.head.querySelector('#velvora-schema-graph');
  if (!schemaEl) {
    schemaEl = document.createElement('script');
    schemaEl.id = 'velvora-schema-graph';
    schemaEl.type = 'application/ld+json';
    document.head.appendChild(schemaEl);
  }
  schemaEl.textContent = JSON.stringify(graph);
}
