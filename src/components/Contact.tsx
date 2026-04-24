import { ArrowRight, MapPin, Phone, Clock } from "lucide-react";
import { clinicInfo } from "../data";

const workingDays = [
  { day: "Monday", hours: clinicInfo.openHours.monday, bookable: true },
  { day: "Tuesday", hours: clinicInfo.openHours.tuesday, bookable: true },
  { day: "Wednesday", hours: clinicInfo.openHours.wednesday, bookable: true },
  { day: "Thursday", hours: clinicInfo.openHours.thursday, bookable: true },
  { day: "Friday", hours: clinicInfo.openHours.friday, bookable: true },
  { day: "Saturday", hours: clinicInfo.openHours.saturday, bookable: true },
  { day: "Sunday", hours: clinicInfo.openHours.sunday, bookable: false },
];

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-bg-grey py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <p className="mb-1 text-lg font-medium text-mauve/60 italic">
            Contact
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            <span className="text-mauve">Shree Ji</span> Cosmodent
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-gray-400 italic">
            Schedule your dental appointment. We offer comprehensive care with
            cutting-edge technology for the whole family.
          </p>
        </div>

        {/* Map + Working Hours */}
        <div className="relative mb-16">
          <div className="grid gap-0 lg:grid-cols-5">
            {/* Google Map — 3 columns */}
            <div className="overflow-hidden rounded-l-2xl lg:col-span-3">
              <iframe
                title="Shree Ji Cosmodent Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3534.5!2d77.70055!3d27.58139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39737d6398ffb82b%3A0xde48d5a9de8f04a8!2sShreeji%20Dentomax%20-%20Best%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1713800000000"
                width="100%"
                height="460"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[400px] w-full"
              />
            </div>

            {/* Working Hours panel — 2 columns, overlapping style */}
            <div className="relative rounded-r-2xl bg-white p-6 shadow-lg lg:col-span-2 lg:p-8">
              <h3 className="mb-2 text-xl font-extrabold text-navy italic">
                Working Hours
              </h3>
              <p className="mb-6 text-xs text-gray-400">
                Check out our office hours to plan your visit.
              </p>

              {/* Hours table */}
              <div className="space-y-0">
                {workingDays.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between py-3 ${
                      idx < workingDays.length - 1
                        ? "border-b border-gray-100"
                        : ""
                    }`}
                  >
                    <span className="text-sm font-bold text-navy">
                      {item.day}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-400">
                        {item.hours}
                      </span>
                      {item.bookable && item.hours !== "Closed" ? (
                        <a
                          href={`tel:${clinicInfo.phone.replace(/\s/g, "")}`}
                          className="inline-flex items-center gap-1 rounded-full border border-mauve/30 px-3 py-1 text-xs font-semibold text-mauve transition-colors hover:bg-mauve hover:text-white"
                        >
                          Book
                          <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-mauve/30">
                            <Phone className="h-2 w-2" />
                          </span>
                        </a>
                      ) : (
                        <span className="text-xs font-semibold text-red-400">
                          Closed
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Need Flexible Time */}
              <div className="mt-6 border-t border-gray-100 pt-6">
                <h4 className="mb-3 text-base font-extrabold text-navy">
                  Need Flexible Time?
                </h4>
                <button
                  onClick={() =>
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-mauve/30 px-5 py-2.5 text-xs font-semibold text-mauve transition-all hover:border-mauve hover:bg-mauve hover:text-white"
                >
                  Suggest Checkup Time
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info Cards (no email) */}
        <div className="grid gap-6 sm:grid-cols-3">
          {/* Emergency Phone */}
          <div className="flex flex-col items-center rounded-xl bg-white p-6 text-center shadow-sm transition-all hover:shadow-md">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-mauve/20">
              <Phone className="h-6 w-6 text-mauve" />
            </div>
            <h4 className="mb-1 text-sm font-bold text-navy">
              Emergency Phone
            </h4>
            <a
              href={`tel:${clinicInfo.phone.replace(/\s/g, "")}`}
              className="text-sm text-gray-400 transition-colors hover:text-mauve"
            >
              {clinicInfo.phone}
            </a>
            <p className="mt-0.5 text-xs text-gray-300">Call us Anytime 24/7</p>
          </div>

          {/* Address */}
          <div className="flex flex-col items-center rounded-xl bg-white p-6 text-center shadow-sm transition-all hover:shadow-md">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-mauve/20">
              <MapPin className="h-6 w-6 text-mauve" />
            </div>
            <h4 className="mb-1 text-sm font-bold text-navy">Address</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              {clinicInfo.address}
            </p>
          </div>

          {/* Book By Phone */}
          <div className="flex flex-col items-center rounded-xl bg-white p-6 text-center shadow-sm transition-all hover:shadow-md">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-mauve/20">
              <Clock className="h-6 w-6 text-mauve" />
            </div>
            <h4 className="mb-1 text-sm font-bold text-navy">Book By Phone</h4>
            <a
              href={`tel:${clinicInfo.phone.replace(/\s/g, "")}`}
              className="text-sm text-gray-400 transition-colors hover:text-mauve"
            >
              {clinicInfo.phone}
            </a>
            <p className="mt-0.5 text-xs text-gray-300">Mon – Sat, 10AM – 8PM</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
