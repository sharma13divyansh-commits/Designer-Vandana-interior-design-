import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_CHOOSE_PILLARS } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-pillar-row',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-pillars-list',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-t border-[#1C1814]/10 bg-[#FFFFFF] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="mb-4 flex items-center gap-4">
                <span className="h-[1px] w-10 bg-[#A88350]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A88350]">
                  Why Designer Vandana
                </span>
              </div>

              <h2 className="font-serif text-4xl font-light leading-[1.1] text-[#1C1814] sm:text-5xl lg:text-6xl">
                Designed with <span className="italic text-[#A88350]">intention.</span>
                <br />
                Created with care.
              </h2>

              <p className="mt-6 max-w-md text-sm font-light leading-relaxed text-[#77716A] md:text-base">
                Every commission is approached as an intimate collaboration—uniting quiet luxury,
                functional clarity, and enduring material craft.
              </p>
            </div>
          </div>

          {/* Right Visual Storytelling Index */}
          <div className="why-pillars-list lg:col-span-7">
            <div className="divide-y divide-[#1C1814]/12 border-y border-[#1C1814]/12">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="why-pillar-row group grid grid-cols-1 gap-4 py-8 transition-colors sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-sans text-xs font-medium tracking-[0.24em] text-[#A88350] sm:col-span-2">
                    {pillar.number}
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-[#1C1814] transition-colors group-hover:text-[#A88350] sm:col-span-4">
                    {pillar.title}
                  </h3>
                  <p className="text-sm font-light leading-relaxed text-[#77716A] sm:col-span-6">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
