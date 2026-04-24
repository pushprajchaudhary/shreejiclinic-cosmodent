import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../data";

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () =>
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section id="testimonials" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-column layout like Denticare */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left — Navy quote box */}
          <div className="relative rounded-2xl bg-navy p-8 sm:p-12">
            {/* Decorative line */}
            <div className="mx-auto mb-6 h-0.5 w-16 bg-mauve/60" />

            <div className="relative text-center">
              <Quote className="absolute -top-2 -left-2 h-8 w-8 text-white/10" />

              <blockquote className="mb-6 text-base leading-relaxed text-white/90 italic sm:text-lg">
                "{activeTestimonial.content}"
              </blockquote>

              {/* Decorative line */}
              <div className="mx-auto mb-4 h-0.5 w-16 bg-mauve/60" />

              <div>
                <div className="text-sm font-bold text-white">
                  {activeTestimonial.name}
                </div>
                <div className="text-xs text-white/50">
                  {activeTestimonial.role}
                </div>
              </div>

              {/* Stars */}
              <div className="mt-3 flex items-center justify-center gap-1">
                {[...Array(activeTestimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={prev}
                className="cursor-pointer rounded-full border border-white/20 p-2 text-white/50 transition-all hover:border-white/40 hover:text-white"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-2 cursor-pointer rounded-full transition-all ${
                      i === activeIndex
                        ? "w-6 bg-mauve"
                        : "w-2 bg-white/30 hover:bg-white/50"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="cursor-pointer rounded-full border border-white/20 p-2 text-white/50 transition-all hover:border-white/40 hover:text-white"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right — Appointment form */}
          <div>
            <h2 className="mb-2 text-3xl font-extrabold text-navy sm:text-4xl">
              Book Your{" "}
              <span className="text-mauve">Appointment</span>
            </h2>
            <p className="mb-8 text-sm text-gray-400">
              Schedule your visit with our dental specialists.
            </p>

            {/* Appointment Icons Circle */}
            <div className="mb-8 flex items-center justify-center">
              <div className="relative h-48 w-48">
                {/* Center icon */}
                <div className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gray-100">
                  <svg className="h-8 w-8 text-mauve" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M8 2v4M16 2v4M3 10h18" />
                  </svg>
                </div>
                {/* Surrounding smaller icons */}
                {[0, 60, 120, 180, 240, 300].map((angle, idx) => {
                  const rad = (angle * Math.PI) / 180;
                  const x = 50 + 42 * Math.cos(rad);
                  const y = 50 + 42 * Math.sin(rad);
                  const icons = ["🦷", "💊", "🩺", "📋", "🔬", "❤️"];
                  return (
                    <div
                      key={idx}
                      className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-xs shadow-sm"
                      style={{
                        top: `${y}%`,
                        left: `${x}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      {icons[idx]}
                    </div>
                  );
                })}
                {/* Dashed circle */}
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 200">
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                    strokeDasharray="6 4"
                  />
                </svg>
              </div>
            </div>

            {/* Quick form fields */}
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Your phone number *"
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:border-mauve focus:ring-2 focus:ring-mauve/10 focus:outline-none"
              />
              <select className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-400 focus:border-mauve focus:ring-2 focus:ring-mauve/10 focus:outline-none">
                <option value="">Select Your Service</option>
              </select>
              <button
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="w-full cursor-pointer rounded-lg bg-mauve px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-mauve-dark hover:shadow-lg"
              >
                Book Your Dentist
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
