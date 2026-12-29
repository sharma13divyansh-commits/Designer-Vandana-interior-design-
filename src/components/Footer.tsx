import { Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';
import { SERVICES } from '../data/studioData';

export function Footer() {
  return (
    <footer className="bg-[#1C1814] pb-12 pt-20 text-[#EEEAE2]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-12 border-b border-[#EEEAE2]/12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <span className="font-serif text-2xl font-medium tracking-[0.24em] text-[#FFFFFF]">
              {STUDIO_CONFIG.brandName}
            </span>
            <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-[#EEEAE2]/70">
              A luxury interior design studio creating thoughtful, timeless residential and
              commercial spaces that reflect the way you live.
            </p>
            <a
              href={STUDIO_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#C4A36A] transition-colors hover:text-[#FFFFFF]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>{STUDIO_CONFIG.instagramHandle}</span>
            </a>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#C4A36A]">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm font-light text-[#EEEAE2]/75">
              {[
                ['Home', '#home'],
                ['About', '#about'],
                ['Services', '#services'],
                ['Our Work', '#portfolio'],
                ['Process', '#process'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="transition-colors hover:text-[#C4A36A]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#C4A36A]">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm font-light text-[#EEEAE2]/75">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition-colors hover:text-[#C4A36A]">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#C4A36A]">
              Contact Studio
            </h4>
            <ul className="space-y-4 text-sm font-light text-[#EEEAE2]/75">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A88350]" />
                <a
                  href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#C4A36A]"
                >
                  {STUDIO_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A88350]" />
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="transition-colors hover:text-[#C4A36A]"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A88350]" />
                <span>{STUDIO_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 text-xs tracking-[0.14em] text-[#77716A] sm:flex-row">
          <p>
            &copy; {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="text-[#A88350]/85">Luxury Interior Design Studio</p>
        </div>
      </div>
    </footer>
  );
}
