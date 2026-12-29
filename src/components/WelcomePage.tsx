import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';
import { STUDIO_ASSETS } from '../data/assets';

interface WelcomePageProps {
  onNavigate: (path: '/interior-design' | '/courses') => void;
}

export function WelcomePage({ onNavigate }: WelcomePageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredOption, setHoveredOption] = useState<'interior' | 'courses' | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.welcome-header-reveal',
        { y: -18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.welcome-panel-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.16,
          delay: 0.15,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        '.welcome-footer-reveal',
        { opacity: 0 },
        { opacity: 1, duration: 0.9, delay: 0.55, ease: 'power2.out' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#1C1814] text-[#EEEAE2]"
    >
      {/* Top Editorial Brand Header */}
      <header className="welcome-header-reveal relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-7 md:px-12 lg:px-16">
        <div className="flex flex-col">
          <span className="font-serif text-xl font-medium tracking-[0.26em] text-[#FFFFFF] md:text-2xl">
            {STUDIO_CONFIG.brandName}
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C4A36A]">
            {STUDIO_CONFIG.tagline}
          </span>
        </div>

        <span className="hidden text-[11px] font-light uppercase tracking-[0.24em] text-[#EEEAE2]/70 sm:inline-block">
          Select Your Destination
        </span>
      </header>

      {/* Dual Full-Height Editorial Selection */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-6 py-4 md:px-12 lg:px-16">
        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Option 1: Interior Design Services */}
          <div
            role="button"
            tabIndex={0}
            data-cursor="explore"
            onClick={() => onNavigate('/interior-design')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('/interior-design');
              }
            }}
            onMouseEnter={() => setHoveredOption('interior')}
            onMouseLeave={() => setHoveredOption(null)}
            className={`welcome-panel-reveal group relative flex min-h-[380px] cursor-pointer flex-col justify-end overflow-hidden border border-[#C4A36A]/30 bg-[#1C1814] p-8 transition-all duration-700 ease-out sm:min-h-[440px] sm:p-10 lg:min-h-[560px] lg:p-14 ${
              hoveredOption === 'courses'
                ? 'lg:opacity-75 lg:scale-[0.99]'
                : 'lg:opacity-100 lg:scale-100'
            } hover:border-[#C4A36A]/80`}
          >
            {/* Background Interior Photography */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                src={STUDIO_ASSETS.heroLiving.src}
                alt={STUDIO_ASSETS.heroLiving.alt}
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1814]/92 via-[#1C1814]/50 to-[#1C1814]/35 transition-opacity duration-500 group-hover:opacity-90" />
            </div>

            {/* Subtle Glass Frame */}
            <div className="pointer-events-none absolute inset-4 border border-[#EEEAE2]/15 transition-colors duration-500 group-hover:border-[#C4A36A]/45 sm:inset-6" />

            {/* Content */}
            <div className="relative z-10 max-w-lg">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C4A36A] transition-all duration-500 group-hover:w-12" />
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C4A36A]">
                  01 &middot; Studio
                </span>
              </div>

              <h1 className="font-serif text-3xl font-light leading-[1.1] text-[#FFFFFF] sm:text-4xl lg:text-5xl">
                Interior Design <span className="italic text-[#C4A36A]">Services</span>
              </h1>

              <p className="mt-4 font-sans text-sm font-light leading-relaxed text-[#EEEAE2]/85 sm:text-base">
                Transforming spaces into beautiful, functional and timeless experiences.
              </p>

              <div className="mt-8 inline-flex items-center gap-3 border border-[#C4A36A]/65 bg-[#1C1814]/45 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FFFFFF] backdrop-blur-md transition-all duration-300 group-hover:border-[#A88350] group-hover:bg-[#A88350]">
                <span>Explore Interior Services</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </div>
          </div>

          {/* Option 2: Courses */}
          <div
            role="button"
            tabIndex={0}
            data-cursor="explore"
            onClick={() => onNavigate('/courses')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('/courses');
              }
            }}
            onMouseEnter={() => setHoveredOption('courses')}
            onMouseLeave={() => setHoveredOption(null)}
            className={`welcome-panel-reveal group relative flex min-h-[380px] cursor-pointer flex-col justify-end overflow-hidden border border-[#C4A36A]/30 bg-[#1C1814] p-8 transition-all duration-700 ease-out sm:min-h-[440px] sm:p-10 lg:min-h-[560px] lg:p-14 ${
              hoveredOption === 'interior'
                ? 'lg:opacity-75 lg:scale-[0.99]'
                : 'lg:opacity-100 lg:scale-100'
            } hover:border-[#C4A36A]/80`}
          >
            {/* Background Interior Photography */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                src={STUDIO_ASSETS.aboutAtelier.src}
                alt={STUDIO_ASSETS.aboutAtelier.alt}
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1814]/92 via-[#1C1814]/55 to-[#1C1814]/35 transition-opacity duration-500 group-hover:opacity-90" />
            </div>

            {/* Subtle Glass Frame */}
            <div className="pointer-events-none absolute inset-4 border border-[#EEEAE2]/15 transition-colors duration-500 group-hover:border-[#C4A36A]/45 sm:inset-6" />

            {/* Content */}
            <div className="relative z-10 max-w-lg">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C4A36A] transition-all duration-500 group-hover:w-12" />
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C4A36A]">
                  02 &middot; Academy
                </span>
              </div>

              <h2 className="font-serif text-3xl font-light leading-[1.1] text-[#FFFFFF] sm:text-4xl lg:text-5xl">
                <span className="italic text-[#C4A36A]">Courses</span>
              </h2>

              <p className="mt-4 font-sans text-sm font-light leading-relaxed text-[#EEEAE2]/85 sm:text-base">
                Discover a world of creativity, design and learning.
              </p>

              <div className="mt-8 inline-flex items-center gap-3 border border-[#EEEAE2]/40 bg-[#EEEAE2]/10 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FFFFFF] backdrop-blur-md transition-all duration-300 group-hover:border-[#A88350] group-hover:bg-[#A88350]">
                <span>Explore Courses</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="welcome-footer-reveal relative z-20 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-2 px-6 py-6 text-[11px] tracking-[0.18em] text-[#EEEAE2]/55 sm:flex-row md:px-12 lg:px-16">
        <p>
          &copy; {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.brandName}
        </p>
        <p className="text-[#C4A36A]/80">Timeless Spaces &middot; Creative Craft</p>
      </footer>
    </div>
  );
}
