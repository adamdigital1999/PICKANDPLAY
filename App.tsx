
import React, { useState, useEffect, Suspense } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';
import ComparisonFloatingBar from './components/ComparisonFloatingBar';
import SettingsModal from './components/SettingsModal';
import { ComparisonProvider } from './context/ComparisonContext';
import { ThemeProvider } from './context/ThemeContext';
import { ArrowUp, Loader2 } from 'lucide-react';
import { GlobalAds } from './components/AdUnits'; // Import GlobalAds

const Home = React.lazy(() => import('./pages/Home'));
const GameDetails = React.lazy(() => import('./pages/GameDetails'));
const ComparePage = React.lazy(() => import('./pages/ComparePage'));
const Articles = React.lazy(() => import('./pages/Articles'));
const About = React.lazy(() => import('./pages/About'));
const Privacy = React.lazy(() => import('./pages/Privacy'));
const Terms = React.lazy(() => import('./pages/Terms'));
const DMCA = React.lazy(() => import('./pages/DMCA'));
const Sitemap = React.lazy(() => import('./pages/Sitemap'));

const MainLayout: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    // Page Reload Simulation State
    const [isLoading, setIsLoading] = useState(false);
    const location = useLocation();

    // Simulate Full Page Reload on Route Change
    useEffect(() => {
        setIsLoading(true);
        window.scrollTo(0, 0);
        
        // Fake loading time to simulate page fetch
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 800); // 0.8s loading screen

        return () => clearTimeout(timer);
    }, [location.pathname, location.search]);

    useEffect(() => {
      const handleScroll = () => setShowScrollTop(window.scrollY > 400);
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <ComparisonProvider>
            <div className="flex flex-col min-h-screen bg-[#f0f4f8] dark:bg-[#020617] text-gray-900 dark:text-zinc-100 font-sans" dir="rtl">
              <GlobalAds /> {/* Insert Global Ads Here */}
              
              <Navbar onSearch={setSearchQuery} isSettingsOpen={isSettingsOpen} setIsSettingsOpen={setIsSettingsOpen} isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />
              <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />

              <main id="main-content" className="flex-grow min-h-screen">
                {isLoading ? (
                    // Loading Screen
                    <div className="fixed inset-0 z-40 bg-white dark:bg-[#020617] flex flex-col items-center justify-center animate-fade-in pt-20">
                        <div className="relative">
                            <div className="w-20 h-20 border-4 border-gray-100 dark:border-white/10 rounded-full"></div>
                            <div className="w-20 h-20 border-4 border-brand-600 rounded-full border-t-transparent animate-spin absolute top-0 left-0"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <Loader2 className="w-8 h-8 text-brand-600 animate-pulse" />
                            </div>
                        </div>
                        <h2 className="mt-6 text-xl font-black text-gray-900 dark:text-white animate-pulse">جاري التحميل...</h2>
                    </div>
                ) : (
                    // Content
                    <Suspense fallback={<div className="h-screen"></div>}>
                        <div className="animate-slide-up">
                            <Routes>
                                <Route path="/" element={<Home searchQuery={searchQuery} />} />
                                <Route path="/game/:id" element={<GameDetails />} />
                                <Route path="/compare" element={<ComparePage />} />
                                <Route path="/articles" element={<Articles />} />
                                <Route path="/about" element={<About />} />
                                <Route path="/privacy" element={<Privacy />} />
                                <Route path="/terms" element={<Terms />} />
                                <Route path="/dmca" element={<DMCA />} />
                                <Route path="/sitemap" element={<Sitemap />} />
                            </Routes>
                        </div>
                    </Suspense>
                )}
              </main>

              <ComparisonFloatingBar />
              <BottomNav onOpenSettings={() => setIsSettingsOpen(true)} onOpenSearch={() => setIsMobileMenuOpen(true)} />
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={`fixed bottom-24 left-8 z-40 p-4 bg-brand-600 text-white rounded-full shadow-2xl transition-all ${showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}><ArrowUp className="w-6 h-6" /></button>
              <Footer />
            </div>
        </ComparisonProvider>
    );
};

const App: React.FC = () => (
    <ThemeProvider>
      <MainLayout />
    </ThemeProvider>
);

export default App;
