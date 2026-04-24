import { MapPin, Phone, Clock, ArrowUp } from "lucide-react";
import { navLinks, clinicInfo } from "../data";

const Footer: React.FC = () => {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-navy">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a
              href="#"
              className="inline-flex items-center gap-2"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <svg
                viewBox="0 0 40 40"
                className="h-9 w-9"
                aria-hidden="true"
              >
                <path
                  d="M20 3C13 3 8 8 5.5 13c-2.5 5-1.5 10 1.5 13s6.5 3 9 0c1.5-1.5 2.5-5 5-5s3.5 3.5 5 5c2.5 3 6 3 9 0s4-8 1.5-13C33.5 8 28 3 20 3z"
                  fill="#B5739D"
                />
              </svg>
              <div>
                <span className="block text-lg font-extrabold leading-tight text-white">
                  Shree Ji
                </span>
                <span className="block text-[9px] font-medium tracking-[0.15em] text-mauve-light uppercase">
                  Cosmodent Clinic
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/40">
              {clinicInfo.name} has redefined the dental experience and set a
              new standard for patient care and aesthetic dentistry in Vrindavan.
            </p>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="mb-5 flex items-center gap-2 text-sm font-bold tracking-wider text-white uppercase">
              <Clock className="h-4 w-4 text-mauve" />
              Opening Hours
            </h4>
            <div className="space-y-3 text-sm text-white/40">
              <div className="flex justify-between">
                <span>Mon – Sat</span>
                <span className="text-white/70">10AM – 8PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="font-semibold text-mauve-light">Closed</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-5 text-sm font-bold tracking-wider text-white uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="cursor-pointer text-sm text-white/40 transition-colors hover:text-mauve-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-5 text-sm font-bold tracking-wider text-white uppercase">
              Contact
            </h4>
            <div className="space-y-4 text-sm text-white/40">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-mauve" />
                <span>{clinicInfo.address}</span>
              </div>
              <a
                href={`tel:${clinicInfo.phone.replace(/\s/g, "")}`}
                className="flex gap-3 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 flex-shrink-0 text-mauve" />
                <span>{clinicInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/30">
            &copy; {new Date().getFullYear()} {clinicInfo.name}. All rights
            reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/40 transition-all hover:border-mauve hover:text-mauve"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
