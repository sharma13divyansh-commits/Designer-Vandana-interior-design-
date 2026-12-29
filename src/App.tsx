import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AboutSection } from './components/AboutSection';
import { BrandStatementSection } from './components/BrandStatementSection';
import { ConsultationSection } from './components/ConsultationSection';
import { CoursesComingSoon } from './components/CoursesComingSoon';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { WelcomePage } from './components/WelcomePage';
import { WhyChooseSection } from './components/WhyChooseSection';

gsap.registerPlugin(ScrollTrigger);

type AppRoute = '/' | '/interior-design' | '/courses';

function normalizeRoute(pathname: string): AppRoute {
  if (pathname === '/interior-design') return '/interior-design';
  if (pathname === '/courses') return '/courses';
  return '/';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const navigate = useCallback((nextRoute: AppRoute) => {
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route !== '/interior-design') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [route]);

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#EEEAE2] text-[#1C1814]">
      <CustomCursor />

      {route === '/' && <WelcomePage onNavigate={navigate} />}

      {route === '/courses' && <CoursesComingSoon onNavigate={navigate} />}

      {route === '/interior-design' && (
        <>
          <Navbar onLogoClick={() => navigate('/')} />
          <main>
            <Hero />
            <AboutSection />
            <ServicesSection onSelectService={handleSelectService} />
            <PortfolioSection />
            <PhilosophySection />
            <ProcessSection />
            <WhyChooseSection />
            <BrandStatementSection />
            <ConsultationSection preselectedSpace={selectedService} />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
