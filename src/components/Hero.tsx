import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';
import { STUDIO_ASSETS } from '../data/assets';
import { MagneticButton } from './MagneticButton';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Slow cinematic background zoom
      gsap.fromTo(
        bgRef.current,
        { scale: 1.12 },
        { scale: 1.0, duration: 2.8, ease: 'power2.out' }
      );

      // Gold decorative line animation
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 1.1, delay: 0.25, ease: 'power3.out' }
      );

      // Staggered text reveal
      gsap.fromTo(
        '.hero-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
          delay: 0.2,
          ease: 'power3.out',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (!bgRef.current) return;

    const { clientX, clientY } = e;
    const xPct = (clientX / window.innerWidth - 0.5) * 14;
    const yPct = (clientY / window.innerHeight - 0.5) * 14;

    gsap.to(bgRef.current, {
      x: -xPct,
      y: -yPct,
      duration: 1.2,
      ease: 'power2.out',
    });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#1C1814] pb-16 pt-32 md:items-center md:pb-20 md:pt-28"
    >
      {/* Cinematic Background */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src={STUDIO_ASSETS.heroLiving.src}
          alt={STUDIO_ASSETS.heroLiving.alt}
          className="h-full w-full scale-105 object-cover object-center will-change-transform"
        />
        {/* Subtle Editorial Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1814]/85 via-[#1C1814]/45 to-[#1C1814]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1814]/75 via-[#1C1814]/30 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="max-w-3xl">
          <div className="hero-reveal mb-6 flex items-center gap-4">
            <div ref={lineRef} className="h-[1px] w-12 bg-[#C4A36A]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C4A36A]">
              Luxury Interior Design Studio
            </span>
          </div>

          <h1 className="hero-reveal font-serif text-5xl font-light leading-[1.04] tracking-tight text-[#FFFFFF] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            The art of
            <br />
            <span className="italic font-normal text-[#C4A36A]">exceptional</span> living.
          </h1>

          <p className="hero-reveal mt-7 max-w-xl font-sans text-base font-light leading-relaxed text-[#EEEAE2]/90 md:text-lg">
            We create thoughtfully designed spaces that reflect your personality, elevate everyday
            living and bring timeless elegance into your home.
          </p>

          <div className="hero-reveal mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <MagneticButton
              href="#portfolio"
              className="group border border-[#A88350] bg-[#A88350] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFFFF] transition-colors duration-300 hover:bg-[#C4A36A] hover:border-[#C4A36A]"
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowDownRight className="ml-2.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="border border-[#EEEAE2]/45 bg-[#1C1814]/30 px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFFFF] backdrop-blur-sm transition-colors duration-300 hover:border-[#C4A36A] hover:bg-[#1C1814]/70 hover:text-[#C4A36A]"
            >
              BOOK A CONSULTATION
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 right-6 z-10 hidden flex-col items-center gap-3 text-[#EEEAE2]/75 transition-colors hover:text-[#C4A36A] md:right-12 md:flex"
      >
        <span className="origin-center -rotate-90 text-[10px] uppercase tracking-[0.28em]">
          Scroll
        </span>
        <span className="mt-4 h-12 w-[1px] overflow-hidden bg-[#EEEAE2]/25">
          <span className="block h-1/2 w-full animate-bounce bg-[#C4A36A]" />
        </span>
      </a>
    </section>
  );
}
