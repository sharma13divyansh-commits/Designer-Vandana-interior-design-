import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.portfolio-card',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portfolio-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const handleStep = (dir: 1 | -1) => {
    if (!lightboxItem) return;
    const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  // Lightbox keyboard support
  useEffect(() => {
    if (!lightboxItem) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowRight') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx !== -1) setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx !== -1) {
          setLightboxItem(
            filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]
          );
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxItem, filteredItems]);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="border-t border-[#1C1814]/10 bg-[#FFFFFF] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Header + Category Filter */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#A88350]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A88350]">
                Selected Portfolio
              </span>
            </div>
            <h2 className="font-serif text-4xl font-light leading-[1.1] text-[#1C1814] sm:text-5xl lg:text-6xl">
              A collection of <span className="italic text-[#A88350]">thoughtfully</span> designed
              spaces.
            </h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 sm:gap-3" role="tablist" aria-label="Portfolio categories">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                    isSelected
                      ? 'border-[#1C1814] bg-[#1C1814] text-[#EEEAE2]'
                      : 'border-[#1C1814]/15 bg-transparent text-[#77716A] hover:border-[#A88350] hover:text-[#1C1814]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Masonry Grid */}
        <div className="portfolio-grid grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              data-cursor="view-project"
              onClick={() => setLightboxItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxItem(item);
                }
              }}
              className={`portfolio-card group cursor-pointer ${
                activeCategory === 'All' ? item.spanClass : 'md:col-span-6'
              }`}
            >
              <div className="relative overflow-hidden bg-[#EEEAE2]">
                <div
                  className={`w-full overflow-hidden ${
                    activeCategory === 'All' ? item.aspectClass : 'aspect-[16/11]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#A88350]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-normal text-[#1C1814] transition-colors group-hover:text-[#A88350]">
                    {item.title}
                  </h3>
                </div>
                <p className="max-w-xs text-xs font-light leading-relaxed text-[#77716A] sm:text-right">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1C1814]/95 p-4 backdrop-blur-md md:p-10"
          onClick={() => setLightboxItem(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Close lightbox"
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-[#EEEAE2]/20 text-[#EEEAE2] transition-colors hover:border-[#C4A36A] hover:text-[#C4A36A]"
          >
            <X className="h-5 w-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStep(-1);
                }}
                aria-label="Previous project"
                className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-[#EEEAE2]/20 text-[#EEEAE2] transition-colors hover:border-[#C4A36A] hover:text-[#C4A36A] md:flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStep(1);
                }}
                aria-label="Next project"
                className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-[#EEEAE2]/20 text-[#EEEAE2] transition-colors hover:border-[#C4A36A] hover:text-[#C4A36A] md:flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="flex max-h-[90vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxItem.image}
              alt={lightboxItem.alt}
              className="max-h-[72vh] w-auto object-contain shadow-2xl"
            />
            <div className="mt-6 text-center">
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C4A36A]">
                {lightboxItem.category}
              </span>
              <h3 className="mt-1 font-serif text-2xl font-light text-[#EEEAE2] sm:text-3xl">
                {lightboxItem.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm font-light text-[#EEEAE2]/75">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
