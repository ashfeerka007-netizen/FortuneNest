import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { BrandEmblem } from './BotanicalDivider';

interface NavbarProps {
  onOpenBooking: (preselectedRoom?: string) => void;
}

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/accommodation', label: 'Accommodation' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const useSolidBg = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        useSolidBg
          ? 'bg-[#073D25]/97 shadow-lg backdrop-blur-md border-b border-[#D9AD32]/20'
          : 'bg-gradient-to-b from-[#073D25]/75 via-[#073D25]/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group">
          <BrandEmblem className="h-10 w-12 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-[0.14em] text-white sm:text-2xl leading-none">
              {siteConfig.propertyName}
            </span>
            <div className="mt-1 flex items-center gap-2">
              <span className="h-px flex-1 bg-[#D9AD32]/80" />
              <span className="text-[9px] font-semibold tracking-[0.28em] text-[#F7F2E5]">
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
                `text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[#D9AD32]'
                    : 'text-[#F7F2E5]/90 hover:text-[#D9AD32]'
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
            className="flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#F7F2E5]/90 hover:text-[#D9AD32] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#D9AD32]" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="rounded-sm border border-[#D9AD32] bg-[#D9AD32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073D25] transition-all duration-200 hover:bg-transparent hover:text-[#D9AD32] cursor-pointer"
          >
            Book Your Stay
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-[#F7F2E5] hover:text-[#D9AD32] lg:hidden cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D9AD32]/20 bg-[#073D25] px-6 py-6 lg:hidden">
          <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `text-base font-medium tracking-wide ${
                    isActive ? 'text-[#D9AD32]' : 'text-[#F7F2E5]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5">
            <a
              href={siteConfig.contact.phoneHref}
              className="flex items-center justify-center gap-2 rounded-sm border border-[#F7F2E5]/30 py-2.5 text-sm font-medium text-[#F7F2E5]"
            >
              <Phone className="h-4 w-4 text-[#D9AD32]" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full rounded-sm bg-[#D9AD32] py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#073D25] cursor-pointer"
            >
              Book Your Stay
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
