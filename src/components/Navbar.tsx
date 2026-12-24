import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { trackConversionEvent } from '../utils/analytics';
import { BrandEmblem } from './BotanicalDivider';

interface NavbarProps {
  onOpenBooking: (preselectedRoom?: string) => void;
}

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about/', label: 'About Us' },
  { to: '/accommodation/', label: 'Accommodation' },
  { to: '/experiences/', label: 'Experiences' },
  { to: '/gallery/', label: 'Gallery' },
  { to: '/contact/', label: 'Contact' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const useSolidBg = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        useSolidBg
          ? 'bg-[#073D25]/97 shadow-lg backdrop-blur-md border-b border-[#D9AD32]/20'
          : 'bg-gradient-to-b from-[#073D25]/80 via-[#073D25]/40 to-transparent'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <BrandEmblem className="h-10 w-12 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold leading-none tracking-[0.14em] text-white sm:text-2xl">
              {siteConfig.propertyName}
            </span>
            <div className="mt-1 flex items-center gap-2">
              <span className="h-px flex-1 bg-[#D9AD32]/80" />
              <span className="text-[9px] font-semibold tracking-[0.24em] text-[#F7F2E5]">
                {siteConfig.propertySubtitle}
              </span>
              <span className="h-px flex-1 bg-[#D9AD32]/80" />
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-[#D9AD32]' : 'text-[#F7F2E5]/95 hover:text-[#D9AD32]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={siteConfig.contact.phoneHref}
            onClick={() => trackConversionEvent('telephone_clicked', { source: 'navbar' })}
            className="flex items-center gap-1.5 py-2 text-xs font-medium tracking-wider text-[#F7F2E5]/95 transition-colors hover:text-[#D9AD32]"
          >
            <Phone className="h-3.5 w-3.5 text-[#D9AD32]" aria-hidden="true" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="min-h-[44px] rounded-sm border border-[#D9AD32] bg-[#D9AD32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073D25] transition-all duration-200 hover:bg-transparent hover:text-[#D9AD32] cursor-pointer"
          >
            Enquire Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-[#F7F2E5] hover:text-[#D9AD32] lg:hidden cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
        >
          {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#D9AD32]/20 bg-[#073D25] px-6 py-6 lg:hidden"
        >
          <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center text-base font-medium tracking-wide ${
                    isActive ? 'text-[#D9AD32]' : 'text-[#F7F2E5]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
            <a
              href={siteConfig.contact.phoneHref}
              onClick={() => trackConversionEvent('telephone_clicked', { source: 'mobile_menu' })}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#F7F2E5]/30 py-2.5 text-sm font-medium text-[#F7F2E5]"
            >
              <Phone className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="min-h-[44px] w-full rounded-sm bg-[#D9AD32] py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#073D25] cursor-pointer"
            >
              Enquire About Your Stay
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
