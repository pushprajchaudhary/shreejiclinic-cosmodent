import { useState, useEffect } from "react";
import { Menu, X, Phone, Clock } from "lucide-react";
import { navLinks, clinicInfo } from "../data";

const Navbar: React.FC = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar — Logo + Phone + Hours (Denticare style) */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
              <path
                d="M20 3C13 3 8 8 5.5 13c-2.5 5-1.5 10 1.5 13s6.5 3 9 0c1.5-1.5 2.5-5 5-5s3.5 3.5 5 5c2.5 3 6 3 9 0s4-8 1.5-13C33.5 8 28 3 20 3z"
                fill="#1B3A6B"
              />
              <path
                d="M20 8C15.5 8 12 11 10.5 14c-1.5 3-1 6 1 8s4 1.5 5.5 0c1-1 1.5-3 3-3s2 2 3 3c1.5 1.5 3.5 2 5.5 0s2.5-5 1-8C28 11 24.5 8 20 8z"
                fill="#B5739D"
                opacity="0.6"
              />
            </svg>
            <div>
              <span className="block text-xl font-extrabold leading-tight tracking-tight text-navy">
                Shree Ji
              </span>
              <span className="block text-[10px] font-medium tracking-[0.15em] text-mauve uppercase">
                Cosmodent Clinic
              </span>
            </div>
          </a>

          {/* Right side info — Phone + Hours */}
          <div className="hidden items-center gap-8 lg:flex">
            {/* Phone */}
            <a
              href={`tel:${clinicInfo.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-mauve/30">
                <Phone className="h-5 w-5 text-mauve" />
              </div>
              <div>
                <span className="block text-base font-bold text-navy">
                  {clinicInfo.phone}
                </span>
                <span className="block text-xs text-gray-400">
                  24/7 Emergency Phone
                </span>
              </div>
            </a>

            {/* Divider */}
            <div className="h-10 w-px bg-gray-200" />

            {/* Hours */}
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-mauve/30">
                <Clock className="h-5 w-5 text-mauve" />
              </div>
              <div>
                <span className="block text-base font-bold text-navy">
                  Monday – Saturday
                </span>
                <span className="block text-xs text-gray-400">
                  10AM – 8PM
                </span>
              </div>
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-navy transition-colors hover:bg-gray-100 lg:hidden"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation bar */}
      <nav
        id="navbar"
        className={`transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-lg shadow-black/5"
            : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hidden h-12 items-center justify-between lg:flex">
            {/* Desktop nav links */}
            <div className="flex items-center gap-0.5">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="cursor-pointer px-5 py-3 text-sm font-bold uppercase tracking-wider text-navy transition-colors hover:text-mauve"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {["f", "t", "in", "p"].map((s, idx) => (
                <a
                  key={idx}
                  href="#"
                  aria-label={s}
                  className="text-sm font-bold text-navy/40 transition-colors hover:text-navy"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 lg:hidden ${
            isMobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="block w-full cursor-pointer rounded-lg px-4 py-3 text-left text-sm font-bold uppercase tracking-wider text-navy transition-colors hover:bg-gray-50 hover:text-mauve"
              >
                {link.label}
              </button>
            ))}
            <div className="border-t border-gray-100 pt-3">
              <a
                href={`tel:${clinicInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-500"
              >
                <Phone className="h-4 w-4 text-mauve" />
                {clinicInfo.phone}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
