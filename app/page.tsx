import Hero from "./components/Hero"
import Services from "./components/Services";
import Link from "next/link";

export default function Page() {
  return (
    <>
      <Hero/>

      <div className="w-full flex justify-center my-20 px-10">
        <p>
          Vi hjelper barn, unge og voksne med utfordringer innen språk, tale, stemme, stamming og svelging.
        </p>
      </div>

      <div className="flex flex-col items-center mt-20">
        <Services/>

        <Link
          href="/tjenester"
          className="inline-block bg-brand text-white px-4 py-2 rounded hover:bg-blue-700 my-20 btn"
        >
          Se mer om tjenester
        </Link>
      </div>
    </>
  );
}