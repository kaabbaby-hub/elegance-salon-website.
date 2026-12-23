import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS } from '../data/business';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/appointments', label: 'Appointments' },
  { to: '/contact', label: 'Contact' },
  { to: '/find-us', label: 'Find Us' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-[#F5F1E9]/10 bg-[#0C0C0C]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#0C0C0C]/85 via-[#0C0C0C]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand Zone: Official Logo + Single-Line Wordmark */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
          aria-label="Elegance Salon Home"
        >
          <BrandLogo size="sm" />
          <span className="font-serif text-xl font-medium tracking-[0.04em] text-[#F5F1E9] sm:text-[22px]">
            {BUSINESS.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link-underline shrink-0 whitespace-nowrap text-[13px] font-medium tracking-[0.06em] transition-colors duration-200 ${
                  isActive ? 'text-[#C5A16E]' : 'text-[#F5F1E9]/85 hover:text-[#F5F1E9]'
                }`
              }
            >
              {({ isActive }) => (
                <span data-active={isActive ? 'true' : 'false'}>{item.label}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Action Zone */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/appointments"
            className="hidden shrink-0 whitespace-nowrap border border-[#B58A56] bg-[#B58A56] px-4 py-2 text-[12px] font-semibold tracking-[0.1em] text-[#0C0C0C] uppercase transition-colors duration-200 hover:border-[#C5A16E] hover:bg-[#C5A16E] sm:inline-flex"
          >
            Book Now
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/20 text-[#F5F1E9] transition-colors duration-200 hover:border-[#B58A56] hover:text-[#C5A16E] lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-x-0 top-[74px] bottom-0 z-40 overflow-y-auto bg-[#0C0C0C] transition-all duration-300 lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex min-h-full flex-col justify-between px-6 py-8">
          <nav className="flex flex-col divide-y divide-[#F5F1E9]/10" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between py-4 font-serif text-2xl transition-colors duration-200 ${
                    isActive ? 'text-[#C5A16E]' : 'text-[#F5F1E9] hover:text-[#C5A16E]'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-sans text-xs tabular-nums tracking-[0.14em] text-[#8D8579]">
                  0{idx + 1}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-10 space-y-4 border-t border-[#F5F1E9]/12 pt-6">
            <Link
              to="/appointments"
              className="flex w-full items-center justify-center bg-[#B58A56] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0C0C0C] uppercase transition-colors hover:bg-[#C5A16E]"
            >
              Book Your Appointment
            </Link>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-[#B8B0A4]">
              <a href={BUSINESS.phoneHref} className="tabular-nums hover:text-[#C5A16E]">
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C5A16E]"
              >
                WhatsApp
              </a>
              <a
                href={BUSINESS.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C5A16E]"
              >
                {BUSINESS.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
