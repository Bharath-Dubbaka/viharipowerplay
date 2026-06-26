import Image from "next/image";

const topics = [
  {
    title: "The Patience Game",
    image: "/images/RVone.webp",
    description:
      "Strategic restraint in competitive markets. Vihari showcases how classical red-ball patience translates directly into corporate development pipelines and project alignment.",
  },
  {
    title: "Team Over Self",
    image: "/images/RVtwo.webp",
    description:
      "Reflecting on sacrificial partnerships, he outlines professional rules for cross-functional reliance, colleague support, and prioritizing the core team roadmap.",
  },
  {
    title: "Leadership in Local Sectors",
    image: "/images/RVthree.webp",
    description:
      "Vihari speaks on identifying regional talent, managing diverse player profiles, and setting professional goals across various domestic cricket systems.",
  },
];

export default function CorporatePage() {
  return (
    <main className="bg-slate-50 min-h-screen dotted-pattern">
      <section className="relative h-[450px]">
        <div className="absolute inset-0 bg-slate-900/60 z-10" />
        <Image
          src="/images/RVFront.jfif"
          fill
          alt="Corporate keynote panel"
          className="object-contain"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center z-20 px-6">
          <div className="text-center text-white max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
              Keynote Speaker & Performance Catalyst
            </h1>
            <p className="text-lg md:text-xl text-slate-200 leading-relaxed font-light">
              Translate tactical Test cricket resilience, organizational focus,
              and high-pressure alignment directly into corporate team strategy.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <p className="uppercase text-amber-600 font-bold tracking-widest text-sm">
            Keynotes & Panels
          </p>
          <h2 className="text-4xl font-extrabold text-blue-900 mt-2">
            Developing World-Class Execution
          </h2>
          <p className="max-w-3xl mx-auto mt-4 text-slate-600">
            Learn the mental setup of an international athlete who held the
            ground to salvage historically critical match outcomes against the
            worlds highest-ranked bowling arrays.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {topics.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition duration-300 border border-slate-100 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48">
                  <Image
                    src={item.image}
                    fill
                    alt={item.title}
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-slate-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-blue-900 text-white py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Book Hanuma Vihari for Your Executive Event
        </h2>
        <p className="max-w-2xl mx-auto text-slate-300 mb-8 px-4">
          Empower your leadership, engineering, and sales teams with actionable
          performance principles drawn from elite Test campaigns.
        </p>
        <a
          href="/contact"
          className="inline-block bg-amber-500 text-slate-950 font-bold px-8 py-3 rounded-xl hover:bg-amber-600 transition"
        >
          Book Session
        </a>
      </section>
    </main>
  );
}
