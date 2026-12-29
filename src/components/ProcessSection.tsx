import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process-step-card',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.process-timeline',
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
      id="process"
      ref={sectionRef}
      className="bg-[#EEEAE2] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="mb-16 max-w-2xl md:mb-24">
          <div className="mb-4 flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[#A88350]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A88350]">
              Our Design Process
            </span>
          </div>
          <h2 className="font-serif text-4xl font-light leading-[1.1] text-[#1C1814] sm:text-5xl lg:text-6xl">
            From <span className="italic text-[#A88350]">vision</span> to reality.
          </h2>
        </div>

        {/* Horizontal Timeline on Desktop / Vertical Timeline on Mobile */}
        <div className="process-timeline relative">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-[1px] bg-[#1C1814]/15 lg:block"
          />

          <div className="grid grid-cols-1 gap-10 border-l border-[#A88350]/40 pl-8 lg:grid-cols-4 lg:gap-12 lg:border-l-0 lg:pl-0">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="process-step-card relative flex flex-col">
                {/* Node marker */}
                <div className="mb-6 flex items-center gap-4 lg:mb-8">
                  <span className="absolute -left-[37px] flex h-4 w-4 items-center justify-center rounded-full border border-[#A88350] bg-[#EEEAE2] lg:static lg:h-12 lg:w-12 lg:bg-[#EEEAE2]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A88350] lg:hidden" />
                    <span className="hidden font-serif text-lg font-medium text-[#A88350] lg:inline">
                      {item.step}
                    </span>
                  </span>
                  <span className="font-sans text-xs font-medium tracking-[0.24em] text-[#A88350] lg:hidden">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-normal text-[#1C1814]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#77716A] md:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
