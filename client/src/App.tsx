import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import WhatsAppButton from './components/WhatsAppButton'
import CookieConsent from './components/CookieConsent'
import ProtectedRoute from './components/ProtectedRoute'
import Homepage from './pages/Homepage'
import SolutionsPage from './pages/SolutionsPage'
import AIAgents from './pages/solutions/AIAgents'
import AICRMOptimization from './pages/solutions/AICRMOptimization'
import MobileApps from './pages/solutions/MobileApps'
import WorkPage from './pages/WorkPage'
import CaseStudyPage from './pages/CaseStudyPage'
import ProjectBasePage from './pages/ProjectBasePage'
import ConsultationPage from './pages/ConsultationPage'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import ConsultancyPage from './pages/templates/ConsultancyPage'
import HealthcarePage from './pages/templates/HealthcarePage'
import RealEstatePage from './pages/templates/RealEstatePage'
import BlogIndex from './pages/blog/BlogIndex'
import BlogPostPage from './pages/blog/BlogPostPage'
import AdminBlogList from './pages/admin/AdminBlogList'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { lazy, Suspense } from 'react'
//import { useEffect, useState } from 'react'
//import Loading from './components/Loading'
//import { useLenis } from './hooks/useLenis'
import HVACServices from './pages/solutions/HVACServices'
import IoTProductDevelopment from './pages/solutions/IoTDevelopment'
import ProductEngineering from './pages/solutions/ProductEngineering'
import AIProcessOptimization from './pages/solutions/AIProcessOptimization'
import AutonomousDecisionIntelligence from './pages/solutions/AutonomousDecisionIntelligence'
import Manufacturing from './pages/solutions/Manufacturing'
import LogisticsSupplyChain from './pages/solutions/Logisticssupplychain'
import FieldService from './pages/solutions/FieldService'
import CommercialMEP from './pages/solutions/CommercialMEP'
import IndustrialMEP from './pages/solutions/IndustrialMEP'
import Construction from './pages/solutions/Construction'
import GrowingBusinesses from './pages/solutions/GrowingBusinesses'
import TravelAgencySoftware from './pages/solutions/TravelAgencySoftware'
import PredictiveMaintenance from './pages/solutions/PredictiveMaintenance'
import ManufacturingOperations from './pages/solutions/ManufacturingOperations'
import MaintenanceManagement from './pages/solutions/MaintenanceManagement'
import WarehouseManagement from './pages/solutions/WarehouseManagement'
import CustomSoftwareDevelopment from './pages/CustomSoftwareDevelopment'
import NotFoundPage from './pages/NotFoundPage'
import DeepTechHub from './pages/deeptech/DeepTechHub'
import DeepTechService from './pages/deeptech/DeepTechService'
import { DEEP_TECH_PATH, DEEP_TECH_SERVICES } from './data/deepTech'
import RDService from './pages/rd/RDService'
import CategoryHub from './pages/CategoryHub'
import { CATEGORIES } from './data/categories'
import { RD_SERVICES } from './data/rdServices'
import Seo from './seo/Seo'

// The rich-text editor is admin-only and heavy: load it on demand.
const AdminBlogEditor = lazy(() => import('./pages/admin/AdminBlogEditor'))

// True while prerendering in Node (scripts/prerender.mjs).
const isPrerender = typeof window === 'undefined'

function App() {
  //const [loading, setLoading] = useState(true);
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin') || location.pathname.startsWith('/dashboard');
  const isTemplatePage = location.pathname.startsWith('/templates');
  const isContactPage = location.pathname === '/contact';

  // Initialize Lenis smooth scrolling globally
  //useLenis();

  /*useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);*/

  //if (loading) return <Loading/>;

  return (
    /* 1. Ensure the parent is relative and has a min-height */
    <div className="relative min-h-screen   bg-[#FFFFFF]">
      
      <div className="fixed top-1/2 right-[-25%] -translate-y-1/2 w-[800px] md:w-[1000px] aspect-square pointer-events-none select-none opacity-[0.09] z-0">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-emerald-600">
          <g stroke="currentColor" strokeWidth="0.2">
            <circle cx="100" cy="100" r="30" />
            {[...Array(6)].map((_, i) => (
              <circle 
                key={i}
                cx={100 + 30 * Math.cos((i * 60 * Math.PI) / 180)} 
                cy={100 + 30 * Math.sin((i * 60 * Math.PI) / 180)} 
                r="30" 
              />
            ))}
          </g>
          <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 4" />
          <path d="M100 0 V200 M0 100 H200" stroke="currentColor" strokeWidth="0.05" />
          {[...Array(12)].map((_, i) => (
            <line 
              key={`line-${i}`}
              x1={100 + 80 * Math.cos((i * 30 * Math.PI) / 180)}
              y1={100 + 80 * Math.sin((i * 30 * Math.PI) / 180)}
              x2={100 + 90 * Math.cos((i * 30 * Math.PI) / 180)}
              y2={100 + 90 * Math.sin((i * 30 * Math.PI) / 180)}
              stroke="currentColor"
              strokeWidth="0.5"
            />
          ))}
        </svg>
      </div>

      {/* 3. CONTENT LAYOUT */}
      <Seo />
      {!isAdminPage && !isTemplatePage && <Navbar />}
      <ScrollToTop />
      {!isAdminPage && !isTemplatePage && <WhatsAppButton />}
      {!isAdminPage && <CookieConsent />}
      
      <main className="relative z-10">
        <div
          aria-hidden={!isContactPage}
          inert={!isContactPage}
          style={isContactPage ? undefined : {
            position: 'fixed',
            top: 0,
            left: '-10000px',
            width: '100%',
            height: '100vh',
            overflow: 'hidden',
            visibility: 'hidden',
            pointerEvents: 'none',
          }}
        >
          {/* Kept mounted in the browser so Calendly preloads; prerendered only on /contact
              so its copy isn't duplicated as hidden content on every static page. */}
          {(!isPrerender || isContactPage) && <ConsultationPage />}
        </div>
        <Routes>
          <Route path="/" element={<Homepage />} />
          {/* Old URLs of moved pages; prerendered as a redirect too (REDIRECTS in seo/routes.ts). */}
          <Route path="/solutions" element={<Navigate to="/industries/tourism-hospitality" replace />} />
          <Route path="/industries/hvac" element={<Navigate to="/solutions/hvac-mep-service-software" replace />} />
          <Route path="/industries/commercial-mep" element={<Navigate to="/industries/commercial-hvac-mep" replace />} />
          <Route path="/industries/plumbing" element={<Navigate to="/industries/field-service" replace />} />
          <Route path="/industries/electrical" element={<Navigate to="/industries/field-service" replace />} />
          <Route path="/solutions/crm" element={<Navigate to="/solutions/ai-crm-optimization" replace />} />
          <Route path="/solutions/bpm" element={<Navigate to="/custom-software-development" replace />} />
          <Route path="/solutions/websites" element={<Navigate to="/custom-software-development" replace />} />
          <Route path={DEEP_TECH_PATH} element={<DeepTechHub />} />
          {CATEGORIES.map((c) => (
            <Route key={c.slug} path={c.path} element={<CategoryHub slug={c.slug} />} />
          ))}
          {DEEP_TECH_SERVICES.map((s) => (
            <Route key={s.slug} path={s.path} element={<DeepTechService slug={s.slug} />} />
          ))}
          {RD_SERVICES.map((s) => (
            <Route key={s.slug} path={s.path} element={<RDService slug={s.slug} />} />
          ))}
          <Route path="/industries/tourism-hospitality" element={<SolutionsPage />} />
          <Route path="/solutions/travel-agency-software" element={<TravelAgencySoftware />} />
          <Route path="/industries/field-service" element={<FieldService />} />
          <Route path="/industries/commercial-hvac-mep" element={<CommercialMEP />} />
          <Route path="/industries/industrial-hvac-mep" element={<IndustrialMEP />} />
          <Route path="/industries/construction" element={<Construction />} />
          <Route path="/industries/growing-businesses" element={<GrowingBusinesses />} />
          <Route path="/solutions/predictive-maintenance" element={<PredictiveMaintenance />} />
          <Route path="/solutions/oee-monitoring" element={<Navigate to="/solutions/manufacturing-operations-management" replace />} />
          <Route path="/solutions/manufacturing-operations-management" element={<ManufacturingOperations />} />
          <Route path="/solutions/hvac-mep-maintenance-management" element={<MaintenanceManagement />} />
          <Route path="/solutions/warehouse-management" element={<WarehouseManagement />} />
          <Route path="/custom-software-development" element={<CustomSoftwareDevelopment />} />
          <Route path="/solutions/ai-crm-optimization" element={<AICRMOptimization />} />
          <Route path="/solutions/ai-agents" element={<AIAgents />} />
          <Route path="/solutions/mobile-apps" element={<MobileApps />} />
          <Route path="/solutions/iot-product-development" element={<IoTProductDevelopment />} />
          <Route path="/solutions/product-engineering" element={<ProductEngineering />} />
          <Route path="/solutions/ai-process-optimization" element={<AIProcessOptimization />} />
          <Route path="/solutions/autonomous-decision-intelligence" element={<AutonomousDecisionIntelligence />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/case-studies/meet-me-maldives" element={<CaseStudyPage slug="meet-me-maldives" />} />
          <Route path="/case-studies/yo-maldives" element={<CaseStudyPage slug="yo-maldives" />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/project-base" element={<ProjectBasePage />} />
          <Route path="/templates/consultancy" element={<ConsultancyPage />} />
          <Route path="/templates/healthcare" element={<HealthcarePage />} />
          <Route path="/templates/real-estate" element={<RealEstatePage />} />
          <Route path="/solutions/hvac-mep-service-software" element={<HVACServices />} />
          <Route path="/industries/manufacturing" element={<Manufacturing />} />
          <Route path="/industries/logistics-supply-chain" element={<LogisticsSupplyChain />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/blog"
            element={
              <ProtectedRoute>
                <AdminBlogList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/blog/edit"
            element={
              <ProtectedRoute>
                <Suspense fallback={<div className="h-screen flex items-center justify-center text-emerald-700 text-sm">Loading editor…</div>}>
                  <AdminBlogEditor />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route path="/contact" element={null} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {!isAdminPage && !isTemplatePage && <Footer />}
    </div>
  )
}

export default App