import { useEffect, useState } from 'react';
import { Routes, Route, useLocation, Navigate, useParams } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { getSeoForPath, applySeoToDocument } from './data/seoMetadata.js';
import { blogCategories, getArticleBySlug, getBlogPath } from './data/blogData.js';
import Home from './pages/Home.jsx';
import CompanyOverview from './pages/CompanyOverview.jsx';
import OurTeam from './pages/OurTeam.jsx';
import Careers from './pages/Careers.jsx';
import JobDetailPage from './pages/JobDetailPage.jsx';
import AboutCareers from './pages/AboutCareers.jsx';
import ServicesOverview from './pages/ServicesOverview.jsx';
import SolutionsOverview from './pages/SolutionsOverview.jsx';
import PartnerWithUs from './pages/PartnerWithUs.jsx';
import Insights from './pages/Insights.jsx';
import Training from './pages/Training.jsx';
import TrainingProgramPage from './pages/TrainingProgramPage.jsx';
import ServicePage from './pages/ServicePage.jsx';
import ResourcePage from './pages/ResourcePage.jsx';
import CaseStudiesPage from './pages/CaseStudiesPage.jsx';
import CaseStudyDetailPage from './pages/CaseStudyDetailPage.jsx';
import BlogOverview from './pages/BlogOverview.jsx';
import BlogPost from './pages/BlogPost.jsx';
import Contact from './pages/Contact.jsx';
import AccessibilityStatement from './pages/AccessibilityStatement.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import NotFound from './pages/NotFound.jsx';
import VoraChat from './components/VoraChat.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });

    // Sync full SEO head metadata (title, description, robots, canonical, OG, Twitter) for every route
    applySeoToDocument(getSeoForPath(pathname));
  }, [pathname]);
  return null;
}

function LegacyBlogHandler() {
  const { slug } = useParams();
  if (blogCategories.some((c) => c.id !== 'all' && c.id === slug)) {
    return <Navigate to={`/blog?category=${slug}`} replace />;
  }
  const article = getArticleBySlug(slug);
  if (article) {
    return <Navigate to={getBlogPath(article)} replace />;
  }
  return <NotFound />;
}

export default function App() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    let ticking = false;
    let currentShow = false;
    const f = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const shouldShow = window.scrollY > 500;
          if (shouldShow !== currentShow) {
            currentShow = shouldShow;
            setShowTop(shouldShow);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<Navigate to="/about/company-overview" replace />} />
          <Route path="/about/company-overview" element={<CompanyOverview />} />
          <Route path="/about/our-team" element={<OurTeam />} />
          <Route path="/about/careers" element={<Navigate to="/careers" replace />} />
          <Route path="/about/partner-with-us" element={<PartnerWithUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:jobId" element={<JobDetailPage />} />
          <Route path="/partner" element={<PartnerWithUs />} />
          <Route path="/partner-with-us" element={<PartnerWithUs />} />
          <Route path="/services" element={<ServicesOverview />} />
          <Route path="/training" element={<Training />} />
          <Route path="/training/:slug" element={<TrainingProgramPage />} />
          <Route path="/training-and-internships" element={<Training />} />
          <Route path="/services/accessibility-training-and-consulting" element={<Training />} />
          <Route path="/solutions" element={<SolutionsOverview />} />
          <Route path="/solutions/:slug" element={<SolutionsOverview />} />
          <Route path="/solutions-overview" element={<Navigate to="/solutions" replace />} />
          <Route path="/industries" element={<Navigate to="/solutions" replace />} />
          <Route path="/industries/publishers" element={<Navigate to="/solutions/publishers" replace />} />
          <Route path="/industries/education" element={<Navigate to="/solutions/universities" replace />} />
          <Route path="/industries/enterprise" element={<Navigate to="/solutions/enterprises" replace />} />
          <Route path="/industries/government" element={<Navigate to="/solutions/government" replace />} />
          <Route path="/industries/:slug" element={<SolutionsOverview />} />
          <Route path="/services/pdf-accessibility" element={<Navigate to="/services/digital-accessibility" replace />} />
          <Route path="/services/xml-services" element={<Navigate to="/services/xml" replace />} />
          <Route path="/training/pdf-accessibility-training" element={<Navigate to="/training/digital-accessibility-training" replace />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/resources/insights" element={<Navigate to="/insights" replace />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/resources/news-events" element={<ResourcePage type="news-events" />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
          <Route path="/resources/case-studies" element={<Navigate to="/case-studies" replace />} />
          <Route path="/resources/case-studies/:slug" element={<CaseStudyDetailPage />} />
          <Route path="/resources/client-testimonials" element={<ResourcePage type="client-testimonials" />} />
          <Route path="/blog" element={<BlogOverview />} />
          <Route path="/blog/:category/:slug" element={<BlogPost />} />
          <Route path="/blog/:slug" element={<LegacyBlogHandler />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Navigate to="/services" replace />} />
          <Route path="/accessibility-statement" element={<AccessibilityStatement />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <button
        type="button"
        className={`totop${showTop ? ' show' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={22} aria-hidden="true" />
      </button>

      <VoraChat />
    </>
  );
}
