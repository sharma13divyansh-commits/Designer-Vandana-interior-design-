import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STUDIO_ASSETS } from '../data/assets';

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Subtle vertical parallax on full-width background image
      gsap.fromTo(
        imgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.philosophy-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1C1814] py-28 text-[#EEEAE2] md:py-40 lg:py-48"
    >
      {/* Full-width Interior Image with Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src={STUDIO_ASSETS.philosophyDetails.src}
          alt={STUDIO_ASSETS.philosophyDetails.alt}
          loading="lazy"
          className="h-[118%] w-full object-cover opacity-45 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1814]/85 via-[#1C1814]/65 to-[#1C1814]/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="max-w-3xl">
          <div className="philosophy-reveal mb-6 flex items-center gap-4">
            <div ref={lineRef} className="h-[1px] w-12 bg-[#C4A36A]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C4A36A]">
              Design Philosophy
            </span>
          </div>

          <h2 className="philosophy-reveal font-serif text-5xl font-light leading-[1.06] text-[#EEEAE2] sm:text-6xl lg:text-7xl">
            Beauty is in
            <br />
            <span className="italic text-[#C4A36A]">the details.</span>
          </h2>

          <p className="philosophy-reveal mt-8 max-w-2xl font-sans text-base font-light leading-relaxed text-[#EEEAE2]/85 md:text-xl md:leading-relaxed">
            Great interior design is more than aesthetics. It is about creating harmony between
            functionality, materials, light and the people who experience a space.
          </p>

          <div className="philosophy-reveal mt-12 h-[1px] w-full max-w-md bg-gradient-to-r from-[#C4A36A]/70 to-transparent" />
        </div>
      </div>
    </section>
  );
}
