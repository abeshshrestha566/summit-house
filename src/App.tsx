import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExpeditionsPage } from './pages/ExpeditionsPage';
import { EightThousandersPage } from './pages/EightThousandersPage';
import { PeakClimbingPage } from './pages/PeakClimbingPage';
import { SevenSummitsPage } from './pages/SevenSummitsPage';
import { TrekkingPage } from './pages/TrekkingPage';
import { ExpeditionDetailPage } from './pages/ExpeditionDetailPage';
import { TeamPage } from './pages/TeamPage';
import { TeamDetailPage } from './pages/TeamDetailPage';
import { SafetyPage } from './pages/SafetyPage';
import { TrainingPage } from './pages/TrainingPage';
import { GalleryPage } from './pages/GalleryPage';
import { JournalPage } from './pages/JournalPage';
import { JournalDetailPage } from './pages/JournalDetailPage';
import { ContactPage } from './pages/ContactPage';
import { EnquiryPage } from './pages/EnquiryPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/expeditions" element={<ExpeditionsPage />} />
          <Route path="/8000m-peaks" element={<EightThousandersPage />} />
          <Route path="/peak-climbing" element={<PeakClimbingPage />} />
          <Route path="/seven-summits" element={<SevenSummitsPage />} />
          <Route path="/trekking" element={<TrekkingPage />} />
          <Route path="/expeditions/:slug" element={<ExpeditionDetailPage />} />
          <Route path="/trekking/:slug" element={<ExpeditionDetailPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/team/:slug" element={<TeamDetailPage />} />
          <Route path="/safety" element={<SafetyPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<JournalDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/enquire" element={<EnquiryPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/privacy" element={<LegalPage mode="privacy" />} />
          <Route path="/terms" element={<LegalPage mode="terms" />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="site-steel-blue-ui flex min-h-screen flex-col bg-white bg-glacial-mist text-[#171A18]">
          <Header />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
