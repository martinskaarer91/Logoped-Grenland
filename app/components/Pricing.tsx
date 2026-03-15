export default function Pricing() {
  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          Refusjon / Priser
        </h2>

        <div className="space-y-8">

          {/* HELFO */}
          <div className="2xl">
            <h3 className="text-xl font-semibold">
              HELFO
            </h3>

            <p className="mt-3">
              Utredning og behandling kan i mange tilfeller dekkes av HELFO etter
              Lov om Folketrygd (§5-10). I disse tilfellene er det behov for
              rekvisisjon fra lege. Vi bidrar med informasjon om og hjelp til det
              administrative rundt søknadsprosessen.
            </p>
          </div>

          {/* KOMMUNE */}
          <div className="">
            <h3 className="text-xl font-semibold">
              Kommune
            </h3>

            <p className="mt-3">
              I noen tilfeller er det klientens kommune som dekker utredning og
              behandling.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}