import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Logo / info */}
          <div>
            <h2 className="text-white text-lg font-semibold">Logoped Marshall-Brown</h2>
            <p className="mt-2 text-sm text-gray-400">
              Org.nr: 932 958 074
            </p>
          </div>

          {/* Navigasjon */}
          <div>
            <h3 className="text-white font-semibold mb-3">Navigasjon</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white">Hjem</Link></li>
              <li><Link href="/tjenester" className="hover:text-white">Tjenester/priser</Link></li>
              <li><Link href="/about" className="hover:text-white">Om oss/kontakt</Link></li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-white font-semibold mb-3">Kontakt</h3>
            <ul className="text-sm space-y-2">
              <li>Email: E-post: Mats@logopedgrenland.no</li>
              <li>Telefon: +47 92143816</li>
              <li>Granmovegen 6. Skien</li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-sm text-center text-gray-500">
          © {new Date().getFullYear()} Logoped Grenland. Alle rettigheter reservert.
        </div>

      </div>
    </footer>
  );
}