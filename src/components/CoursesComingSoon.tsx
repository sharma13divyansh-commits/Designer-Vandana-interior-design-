import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';
import { STUDIO_ASSETS } from '../data/assets';
import { MagneticButton } from './MagneticButton';

interface CoursesComingSoonProps {
  onNavigate: (path: '/' | '/interior-design') => void;
}

export function CoursesComingSoon({ onNavigate }: CoursesComingSoonProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.courses-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.14,
          ease: 'power3.out',
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#EEEAE2] text-[#1C1814]"
    >
      {/* Subtle Background Photography */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={STUDIO_ASSETS.aboutAtelier.src}
          alt={STUDIO_ASSETS.aboutAtelier.alt}
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#EEEAE2]/90 via-[#EEEAE2]/85 to-[#EEEAE2]/95" />
      </div>

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-7 md:px-12 lg:px-16">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="group flex flex-col text-left"
        >
          <span className="font-serif text-xl font-medium tracking-[0.26em] text-[#1C1814] transition-colors group-hover:text-[#A88350] md:text-2xl">
            {STUDIO_CONFIG.brandName}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#77716A] transition-colors hover:text-[#1C1814]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#A88350]" />
          <span>Back to Welcome</span>
        </button>
      </header>

      {/* Center Minimal Placeholder Message */}
      <main className="relative z-10 mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-6 py-16 text-center md:px-12">
        <div className="courses-reveal mb-6 flex items-center gap-4">
          <span className="h-[1px] w-10 bg-[#A88350]" />
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A88350]">
            Courses
          </span>
          <span className="h-[1px] w-10 bg-[#A88350]" />
        </div>

        <h1 className="courses-reveal font-serif text-4xl font-light leading-[1.14] text-[#1C1814] sm:text-5xl lg:text-6xl">
          Our Learning Experience Is{' '}
          <span className="italic text-[#A88350]">Coming Soon.</span>
        </h1>

        <div className="courses-reveal mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <MagneticButton
            onClick={() => onNavigate('/interior-design')}
            className="border border-[#A88350] bg-[#A88350] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFFFFF] transition-colors hover:border-[#1C1814] hover:bg-[#1C1814]"
          >
            <span>Explore Interior Services</span>
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="border border-[#1C1814]/20 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C1814] transition-colors hover:border-[#A88350] hover:text-[#A88350]"
          >
            Return Home
          </button>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-2 border-t border-[#1C1814]/10 px-6 py-6 text-[11px] tracking-[0.18em] text-[#77716A] sm:flex-row md:px-12 lg:px-16">
        <p>
          &copy; {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.brandName}
        </p>
        <p className="text-[#A88350]">Crafted with Intention</p>
      </footer>
    </div>
  );
}
