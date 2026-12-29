import { useEffect, useState } from 'react';
import { STUDIO_CONFIG } from '../config/studio';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onLogoClick?: () => void;
}

export function Navbar({ onLogoClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      const sections = ['home', 'about', 'services', 'portfolio', 'process', 'contact'];
      const scrollPos = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#1C1814]/10 bg-[#EEEAE2]/95 py-4 text-[#1C1814] shadow-sm backdrop-blur-md'
            : 'bg-transparent py-6 text-[#FFFFFF]'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-16">
          {/* Brand Wordmark */}
          <a
            href={onLogoClick ? '/' : '#home'}
            onClick={(e) => {
              e.preventDefault();
              if (onLogoClick) {
                setMenuOpen(false);
                onLogoClick();
              } else {
                handleNavClick('#home');
              }
            }}
            className="group flex flex-col"
          >
            <span className="font-serif text-xl font-medium tracking-[0.22em] transition-colors md:text-2xl">
              {STUDIO_CONFIG.brandName}
            </span>
            <span
              className={`h-[1px] w-0 bg-[#A88350] transition-all duration-500 group-hover:w-full`}
            />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex xl:gap-10">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`nav-link-underline text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'is-active text-[#A88350]'
                      : scrolled
                        ? 'text-[#1C1814]/85 hover:text-[#1C1814]'
                        : 'text-[#FFFFFF]/90 hover:text-[#FFFFFF]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-4">
            <MagneticButton
              href="#contact"
              onClick={() => handleNavClick('#contact')}
              className={`hidden border px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 lg:inline-flex ${
                scrolled
                  ? 'border-[#A88350] bg-[#A88350] text-[#FFFFFF] hover:bg-[#1C1814] hover:border-[#1C1814]'
                  : 'border-[#C4A36A] bg-[#1C1814]/35 text-[#FFFFFF] backdrop-blur-sm hover:bg-[#A88350] hover:border-[#A88350]'
              }`}
            >
              BOOK A CONSULTATION
            </MagneticButton>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="relative z-50 flex h-10 w-10 flex-col items-end justify-center gap-1.5 lg:hidden"
            >
              <span
                className={`h-[1.5px] transition-all duration-300 ${
                  menuOpen
                    ? 'w-6 translate-y-[4.5px] rotate-45 bg-[#EEEAE2]'
                    : `w-7 ${scrolled ? 'bg-[#1C1814]' : 'bg-[#FFFFFF]'}`
                }`}
              />
              <span
                className={`h-[1.5px] transition-all duration-300 ${
                  menuOpen
                    ? 'w-6 -translate-y-[3px] -rotate-45 bg-[#EEEAE2]'
                    : `w-5 ${scrolled ? 'bg-[#1C1814]' : 'bg-[#FFFFFF]'}`
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#1C1814] px-8 pb-12 pt-28 text-[#EEEAE2] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              style={{ transitionDelay: menuOpen ? `${idx * 60}ms` : '0ms' }}
              className={`font-serif text-3xl font-light tracking-wide transition-all duration-500 sm:text-4xl ${
                menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              } hover:text-[#C4A36A]`}
            >
              <span className="mr-4 font-sans text-xs tracking-[0.2em] text-[#A88350]">
                0{idx + 1}
              </span>
              {link.label}
            </a>
          ))}
        </nav>

        <div
          style={{ transitionDelay: menuOpen ? '360ms' : '0ms' }}
          className={`border-t border-[#EEEAE2]/15 pt-8 transition-all duration-500 ${
            menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="mb-6 flex w-full items-center justify-center border border-[#A88350] bg-[#A88350] py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFFFF]"
          >
            BOOK A CONSULTATION
          </a>
          <p className="text-xs tracking-[0.16em] text-[#77716A]">
            {STUDIO_CONFIG.email} &middot; {STUDIO_CONFIG.phoneDisplay}
          </p>
        </div>
      </div>
    </>
  );
}
