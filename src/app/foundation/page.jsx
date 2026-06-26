import Image from "next/image";

export default function FoundationPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <section className="relative h-[500px]">
        <Image
          src="/images/RVthree.jpg"
          fill
          alt="Hanuma Vihari Foundation Work"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="text-center text-white max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Hanuma Vihari Foundation
            </h1>
            <p className="text-lg md:text-xl mt-6 text-slate-200">
              Harnessing collective resources to support grassroots athletes and
              regional families in times of crisis.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 text-blue-900">
          Grassroots Initiatives
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300">
            <div className="relative h-72">
              <Image
                src="/images/RVone.jpg"
                fill
                alt="On ground volunteer networks"
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-blue-900">
                Crisis Relief Coordination
              </h3>
              <p className="text-slate-600 leading-relaxed">
                During severe public healthcare challenges, Hanuma Vihari
                personally organized and funded a group of over 100
                on-the-ground volunteers across Andhra Pradesh, Telangana, and
                Karnataka. This active network successfully arranged supplies,
                beds, and vital support packages for countless affected
                families.
              </p>
            </div>
          </div>

          <div className="bg-white shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300">
            <div className="relative h-72">
              <Image
                src="/images/RVtwo.jpg"
                fill
                alt="Sports development"
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-blue-900">
                Sponsoring Academy Athletes
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Vihari is dedicated to guiding upcoming talent. He actively
                sponsors equipment kits, funds educational resources, and hosts
                special cricket academies to nurture promising, underprivileged
                sporting talents.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
