/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { USFooter } from './components/us/USFooter';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useVisitorTracking } from './hooks/useVisitorTracking';

// Core Landing Pages (Eagerly imported to eliminate CLS and prevent footer flash on load)
import { HomeUS } from './pages/HomeUS';
import { Home as HomeIN } from './pages/Home';

// Secondary pages (Lazy loaded)
const UseCases = lazy(() => import('./pages/UseCases').then((module) => ({ default: module.UseCases })));
const Pricing = lazy(() => import('./pages/Pricing').then((module) => ({ default: module.Pricing })));
const AboutUs = lazy(() => import('./pages/AboutUs').then((module) => ({ default: module.AboutUs })));
const AdminDashboard = lazy(() =>
  import('./pages/AdminDashboard').then((module) => ({ default: module.AdminDashboard })),
);
const Analyzer = lazy(() =>
  import('./pages/Analyzer').then((module) => ({ default: module.Analyzer })),
);
const PartnerWaitlist = lazy(() =>
  import('./pages/PartnerWaitlist').then((module) => ({ default: module.PartnerWaitlist })),
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((module) => ({ default: module.NotFound })),
);
const Blog = lazy(() => import('./pages/Blog').then((module) => ({ default: module.Blog })));
const BlogPost = lazy(() => import('./pages/BlogPost').then((module) => ({ default: module.BlogPost })));
const Careers = lazy(() => import('./pages/Careers').then((module) => ({ default: module.Careers })));
const JobDetails = lazy(() => import('./pages/JobDetails').then((module) => ({ default: module.JobDetails })));
const Resources = lazy(() => import('./pages/Resources').then((module) => ({ default: module.Resources })));
const Products = lazy(() => import('./pages/Products').then((module) => ({ default: module.Products })));

// Services Hub & Blueprint Pages
const Services = lazy(() => import('./pages/Services').then((module) => ({ default: module.Services })));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail').then((module) => ({ default: module.ServiceDetail })));
const Industries = lazy(() => import('./pages/Industries').then((module) => ({ default: module.Industries })));
const HowWeWork = lazy(() => import('./pages/HowWeWork').then((module) => ({ default: module.HowWeWork })));
const AIOpportunityAudit = lazy(() => import('./pages/AIOpportunityAudit').then((module) => ({ default: module.AIOpportunityAudit })));
const FounderToContent = lazy(() => import('./pages/FounderToContent').then((module) => ({ default: module.FounderToContent })));
const Contact = lazy(() => import('./pages/Contact').then((module) => ({ default: module.Contact })));
const FAQ = lazy(() => import('./pages/FAQ').then((module) => ({ default: module.FAQ })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then((module) => ({ default: module.PrivacyPolicy })));
const Terms = lazy(() => import('./pages/Terms').then((module) => ({ default: module.Terms })));
const WhatWeAutomate = lazy(() => import('./pages/WhatWeAutomate').then((module) => ({ default: module.WhatWeAutomate })));
const SMBSolutionDetail = lazy(() => import('./pages/SMBSolutionDetail').then((module) => ({ default: module.SMBSolutionDetail })));

export default function App() {
  const { pathname, hash } = useLocation();
  const isIN = pathname.startsWith('/in');
  const isUS = pathname === '/' || pathname.startsWith('/us');

  React.useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    
    if (hash) {
      // Delay slightly to let target component render on fresh route mount
      const timer = setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  useVisitorTracking();

  return (
    <div className={`min-h-screen overflow-x-clip font-sans flex flex-col justify-between ${
      isIN
        ? 'bg-black text-white'
        : 'bg-[#0D0F12] text-[#F2F4F3] selection:bg-[#6EC1A5] selection:text-[#0B0E0D]'
    }`}>
      <Navbar />
      
      <main className="flex-1 w-full">
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<div className="min-h-screen bg-[#0D0F12]" />}>
            <Routes>
              {/* Flagship Landing Page (Default & /us) */}
              <Route path="/" element={<HomeUS />} />
              <Route path="/us" element={<HomeUS />} />

              {/* Preserved Indian-Market Landing Page (/in) */}
              <Route path="/in" element={<HomeIN />} />

              {/* Services Hub & Service Detail Pages */}
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/low-code-pods" element={<Services />} />

              {/* Core Blueprint Pages */}
              <Route path="/industries" element={<Industries />} />
              <Route path="/how-we-work" element={<HowWeWork />} />
              <Route path="/ai-opportunity-audit" element={<AIOpportunityAudit />} />
              <Route path="/founder-to-content" element={<FounderToContent />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/terms-and-conditions" element={<Terms />} />

              {/* Work / Ventures & Core Pages */}
              <Route path="/work" element={<Products />} />
              <Route path="/products" element={<Products />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/team" element={<AboutUs />} />
              <Route path="/use-cases" element={<UseCases />} />
              <Route path="/agent-studio" element={<UseCases />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/analyzer" element={<Analyzer />} />
              <Route path="/auditor" element={<Analyzer />} />
              <Route path="/ai-auditor" element={<Analyzer />} />
              <Route path="/partner-waitlist" element={<PartnerWaitlist />} />
              <Route path="/what-we-automate" element={<WhatWeAutomate />} />
              <Route path="/what-we-automate/:industryId" element={<SMBSolutionDetail />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/insights" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/careers/:id" element={<JobDetails />} />

              {/* Catch-all 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      
      {isIN ? <Footer /> : <USFooter />}
    </div>
  );
}
