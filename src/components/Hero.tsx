import { ArrowRight, Phone } from "lucide-react";
import { clinicInfo } from "../data";

const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-bg-grey">
      {/* Background image with light wash */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.png"
          alt="Modern dental clinic"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          {/* Sub-heading */}
          <p className="mb-3 text-lg font-medium text-mauve/60 italic">
            Committed To Excellence
          </p>

          {/* Main heading */}
          <h1 className="mb-6 text-4xl leading-tight font-extrabold tracking-tight text-navy sm:text-5xl lg:text-6xl">
            Personalized &<br />
            Comfortable
          </h1>

          {/* Feature pills */}
          <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:max-w-lg">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 rounded-xl border border-mauve/20 bg-mauve-pale/40 p-3">
                <svg className="h-7 w-7 text-mauve/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C8 2 5 6 4 9c-1 3-.5 6 1 8s4 2 5.5 0c.8-1 1.5-3 3-3s2.2 2 3 3c1.5 2 4 2 5.5 0s2-5 1-8c-1-3-4-7-8-7z" />
                  <path d="M9 12h6M12 9v6" strokeWidth="1" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-mauve">Full Protection</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-400">
                  Comprehensive dental care and protection for your entire family.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 rounded-xl border border-mauve/20 bg-mauve-pale/40 p-3">
                <svg className="h-7 w-7 text-mauve/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-mauve">Complete Service</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-400">
                  Advanced equipment and expert specialists for quality dental results.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <button
              onClick={() => scrollTo("#services")}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-mauve px-8 py-4 text-sm font-bold text-white shadow-lg shadow-mauve/20 transition-all hover:bg-mauve-dark hover:shadow-xl"
            >
              Our Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href={`tel:${clinicInfo.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-mauve"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
