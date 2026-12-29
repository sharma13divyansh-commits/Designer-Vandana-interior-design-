import { STUDIO_ASSETS } from '../data/assets';

/**
 * Full-width interior image & editorial brand statement
 * (Presented in place of client testimonials when none are provided).
 */
export function BrandStatementSection() {
  return (
    <section className="relative overflow-hidden bg-[#1C1814] py-28 text-[#EEEAE2] md:py-36">
      <div className="pointer-events-none absolute inset-0">
        <img
          src={STUDIO_ASSETS.serviceBedroom.src}
          alt={STUDIO_ASSETS.serviceBedroom.alt}
          loading="lazy"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[#1C1814]/65" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-12">
        <div className="mx-auto mb-8 h-10 w-[1px] bg-[#C4A36A]" />
        <blockquote className="font-serif text-3xl font-light italic leading-[1.3] text-[#EEEAE2] sm:text-4xl lg:text-5xl">
          “True luxury is a space that feels unmistakably yours—calm in its proportions, honest in
          its materials, and timeless in its presence.”
        </blockquote>
        <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.28em] text-[#C4A36A]">
          DESIGNER VANDANA
        </p>
      </div>
    </section>
  );
}
