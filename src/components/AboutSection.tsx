import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STUDIO_ASSETS } from '../data/assets';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-image-frame',
        { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.5 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-image-frame',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="bg-[#EEEAE2] py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Asymmetric Editorial Image */}
          <div className="lg:col-span-6">
            <div
              data-cursor="view"
              className="about-image-frame group relative overflow-hidden bg-[#1C1814]/5"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={STUDIO_ASSETS.aboutAtelier.src}
                  alt={STUDIO_ASSETS.aboutAtelier.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
              </div>
              {/* Subtle Gold Frame Accent */}
              <div className="pointer-events-none absolute bottom-5 left-5 right-5 top-5 border border-[#C4A36A]/35" />
            </div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="about-reveal mb-5 flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#A88350]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A88350]">
                The Studio
              </span>
            </div>

            <h2 className="about-reveal font-serif text-4xl font-light leading-[1.1] text-[#1C1814] sm:text-5xl lg:text-6xl">
              Spaces that inspire.
              <br />
              <span className="italic text-[#A88350]">Designs</span> that endure.
            </h2>

            <div className="about-reveal mt-8 space-y-5 font-sans text-base font-light leading-relaxed text-[#77716A] md:text-[17px]">
              <p>
                Designer Vandana is an interior design studio dedicated to shaping refined,
                livable spaces that feel effortlessly personal. Every project begins with quiet
                observation—understanding how light moves through a room, how you gather, and what
                brings you calm.
              </p>
              <p>
                From thoughtful space planning and functional layouts to honest natural materials
                and bespoke finishes, our work balances sculptural elegance with everyday comfort.
                We design interiors that resist fleeting trends and grow richer with time.
              </p>
            </div>

            <div className="about-reveal mt-10 grid grid-cols-2 gap-6 border-t border-[#1C1814]/15 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-serif text-xl italic text-[#1C1814]">Materiality</p>
                <p className="mt-1 text-xs leading-relaxed text-[#77716A]">
                  Travertine, warm timber, limewash &amp; brushed brass
                </p>
              </div>
              <div>
                <p className="font-serif text-xl italic text-[#1C1814]">Proportion</p>
                <p className="mt-1 text-xs leading-relaxed text-[#77716A]">
                  Functional layouts tailored to effortless flow
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-serif text-xl italic text-[#1C1814]">Personalization</p>
                <p className="mt-1 text-xs leading-relaxed text-[#77716A]">
                  Spaces composed around your life and sensibility
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
