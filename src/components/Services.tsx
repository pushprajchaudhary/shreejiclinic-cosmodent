import { services } from "../data";

const Services: React.FC = () => {
  return (
    <section id="services" className="bg-bg-grey py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <p className="mb-1 text-lg font-medium text-mauve/60 italic">
            Committed To
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
            Excellence
          </h2>
        </div>

        {/* Services Grid — icon, name, description only */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group rounded-lg bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Icon */}
                <div className="mb-4 inline-flex rounded-xl border border-mauve/15 bg-mauve-pale/40 p-3.5">
                  <Icon className="h-6 w-6 text-mauve" />
                </div>

                {/* Title */}
                <h3 className="mb-2 text-base font-bold text-navy">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs leading-relaxed text-gray-400">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
