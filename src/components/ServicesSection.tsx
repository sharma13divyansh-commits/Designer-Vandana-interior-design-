import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-editorial-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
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
      id="services"
      ref={sectionRef}
      className="border-t border-[#1C1814]/10 bg-[#EEEAE2] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:mb-24 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#A88350]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A88350]">
                Interior Design Services
              </span>
            </div>
            <h2 className="font-serif text-4xl font-light leading-[1.1] text-[#1C1814] sm:text-5xl lg:text-6xl">
              Designed around the way <span className="italic text-[#A88350]">you</span> live.
            </h2>
          </div>

          <p className="max-w-sm text-sm font-light leading-relaxed text-[#77716A]">
            Comprehensive interior architecture, space planning, and material curation tailored for
            discerning residential and commercial clients.
          </p>
        </div>

        {/* Editorial Compositions Grid */}
        <div className="services-grid grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-24">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              data-cursor="explore"
              className={`service-editorial-item group flex flex-col ${
                idx % 2 === 1 ? 'md:mt-16' : ''
              }`}
            >
              {/* Image Composition */}
              <div className="relative overflow-hidden bg-[#1C1814]/5">
                <div className="aspect-[16/11] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className={`h-full w-full object-cover ${service.focalClass} transition-transform duration-1000 ease-out group-hover:scale-105`}
                  />
                </div>
                <span className="absolute left-5 top-5 bg-[#1C1814]/80 px-3 py-1.5 font-sans text-[10px] font-medium tracking-[0.24em] text-[#C4A36A] backdrop-blur-sm">
                  {service.number}
                </span>
              </div>

              {/* Editorial Details */}
              <div className="mt-6 flex flex-col border-b border-[#1C1814]/15 pb-6">
                <h3 className="font-serif text-2xl font-normal text-[#1C1814] transition-colors duration-300 group-hover:text-[#A88350] sm:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#77716A]">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="mt-5 inline-flex w-fit items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#1C1814] transition-colors hover:text-[#A88350]"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A88350] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
