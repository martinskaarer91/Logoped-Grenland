"use client";

export default function ServiceModal({ service, onClose }: any) {
  if (!service) return null;
// grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6 "
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl bg-white p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-black text-xl"
        >
          ×
        </button>

        <h3 className="text-2xl font-bold text-slate-900">
          {service.title}
        </h3>

        <p className="mt-4 text-slate-600 leading-relaxed">
          {service.description}
        </p>
      </div>
    </div>
  );
}