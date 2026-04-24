import { CheckCircle, Award, Users, Heart } from "lucide-react";
import { clinicInfo } from "../data";

const About: React.FC = () => {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image Column */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-navy/10">
              <img
                src="/doctor.png"
                alt={clinicInfo.doctor}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating experience card */}
            <div className="absolute -right-4 -bottom-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-xl sm:-right-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-navy">15+</div>
                  <div className="text-xs font-medium text-gray-500">
                    Years Experience
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-3 -left-3 -z-10 h-20 w-20 rounded-lg bg-mauve/10" />
            <div className="absolute -bottom-3 -right-3 -z-10 h-16 w-16 rounded-lg bg-navy/10" />
          </div>

          {/* Text Column */}
          <div>
            <p className="mb-2 text-lg font-medium text-mauve/60 italic">
              {clinicInfo.name}
            </p>
            <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Specialized Team
            </h2>

            {/* Decorative line */}
            <div className="mb-6 h-0.5 w-20 bg-mauve/40" />

            <div className="space-y-4 text-sm leading-relaxed text-gray-500">
              <p>
                Under the expert guidance of{" "}
                <strong className="text-navy">{clinicInfo.doctor}</strong>, our
                multispeciality dental hub and implant center has been redefining
                the dental care experience in Vrindavan and the broader Mathura
                region.
              </p>
              <p>
                We combine compassion with cutting-edge technology to deliver
                world-class dental treatments. From routine check-ups to advanced
                implant surgeries, our team provides comprehensive care tailored
                to each patient's unique needs.
              </p>
            </div>

            {/* Feature list */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                "State-of-the-Art Equipment",
                "Painless Procedures",
                "Affordable Treatment Plans",
                "Experienced Dental Surgeons",
                "Child-Friendly Environment",
                "Emergency Dental Care",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-2.5">
                  <CheckCircle className="h-4 w-4 flex-shrink-0 text-mauve" />
                  <span className="text-sm font-medium text-gray-600">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Mini stats */}
            <div className="mt-10 flex gap-8 border-t border-gray-100 pt-8">
              {[
                { icon: Users, value: "10,000+", label: "Patients" },
                { icon: Award, value: "4.9★", label: "Google Rating" },
                { icon: Heart, value: "158+", label: "Reviews" },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <Icon className="mx-auto mb-1.5 h-5 w-5 text-mauve" />
                    <div className="text-lg font-extrabold text-navy">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
