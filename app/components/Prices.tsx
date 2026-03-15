export default function Prices() {
  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8">Priser</h2>

        <ul className="space-y-4  leading-relaxed">
          <li className="flex gap-3">
            <span>✓</span>
            <span>Logopedtjenesten kan kjøpes privat uten henvisning.</span>
          </li>

          <li className="flex gap-3">
            <span>✓</span>
            <span>
              Logoped Grenland har direkteoppgjør med HELFO. Vi følger derfor
              til enhver tid deres takster. Takstene er fastsatt av Norsk
              Logopedlag.
            </span>
          </li>

          <li className="flex gap-3">
            <span>✓</span>
            <span>Undersøkelse = fra 718,- til 1436,-</span>
          </li>

          <li className="flex gap-3">
            <span>✓</span>
            <span>45 minutter = 984,-</span>
          </li>

          <li className="flex gap-3">
            <span>✓</span>
            <span>30 minutter = 656,-</span>
          </li>
        </ul>
      </div>
    </section>
  );
}