import Image from "next/image";

export default function CricketerPage() {
  return (
    <main className="bg-slate-50 min-h-screen dotted-pattern">
      <section className="bg-slate-950 text-white py-28 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-amber-900/30 pointer-events-none" />
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight relative z-10">
          Gade Hanuma Vihari
        </h1>
        <p className="mt-4 text-lg md:text-xl text-slate-300 relative z-10 max-w-2xl mx-auto px-4">
          Technique, Concentration, and the Heart of a Modern Defensive Giant.
        </p>
      </section>

      {/* Domestic Domination */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-blue-900">
              The Rise of a Domestic Powerhouse
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Gade Hanuma Vihari first-class career began with strong batting
              accomplishments in Hyderabad and later transitioned to Andhra,
              where his continuous scoring average exceeding 50 forced his
              selection on the national team.
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              His traditional, defensive patience and technical composure made
              him a central figure in red-ball tournaments representing South
              Zone and Andhra.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-64 w-full bg-slate-200 rounded-lg overflow-hidden shadow-md">
              <Image
                src="/images/RVFour.webp"
                fill
                className="object-cover"
                alt="Vihari Batting"
              />
            </div>
            <div className="relative h-64 w-full bg-slate-200 rounded-lg overflow-hidden shadow-md">
              <Image
                src="/images/RVtwo.webp"
                fill
                className="object-cover"
                alt="Vihari Fielding"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Test Defiance */}
      <section className="bg-white py-20 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4 order-last lg:order-first">
            <div className="relative h-64 w-full bg-slate-200 rounded-lg overflow-hidden shadow-md">
              <Image
                src="/images/RVthree.webp"
                fill
                className="object-cover"
                alt="Sydney Draw Match"
              />
            </div>
            <div className="relative h-64 w-full bg-slate-200 rounded-lg overflow-hidden shadow-md">
              <Image
                src="/images/RVFront.jfif"
                fill
                className="object-cover"
                alt="Vihari County Debut"
              />
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6 text-amber-600">
              Debut & the Monumental Sydney Rescue
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Debut in England in September 2018 at The Oval showed Vihari
              composure on demanding wickets.
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              He wrote history at the Sydney Cricket Ground (SCG) in January
              2021. Suffering a painful Grade 2 hamstring tear, Vihari
              successfully stood against Australian high-pace attack, defending
              161 deliveries alongside Ashwin. This draw preserved the series
              and remains one of the finest displays of grit in modern Test
              archives.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
