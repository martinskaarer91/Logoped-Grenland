import { services } from "../data/services.js";

export default function Services({ showDescription = false }) {
  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-10">
          Tjenester vi tilbyr
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              <p className="text-lg font-medium">
                {service.title}
              </p>

              {showDescription && (
                <p className="mt-3 text-sm">
                  {service.description}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
