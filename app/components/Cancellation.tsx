export default function Cancellation() {
  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8">Avbestilling</h2>

        <ul className="space-y-4 text-slate-700 leading-relaxed">
          <li className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>
              Avbestillinger som skjer mindre enn 24 timer før avtalen,{" "}
              <strong>vil faktureres med kroner 650,-</strong>. Det samme gjelder
              dersom man ikke møter opp til avtalt time.
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}