import React from "react";
import Image from "next/image";

const hostsList = [
  {
    name: "G. HANUMA VIHARI",
    image: "/images/RVfour.webp",
    bio: [
      "Hanuma Vihari is an international Indian cricketer [1.1.1] who earned global respect for his patient, traditional defensive stance. He anchored India's spectacular series-saving draw in Sydney in 2021 while batting with a torn hamstring.",
      "On his show 'Hanuma Vihari's PowerPlay', he breaks down domestic structures, IPL retentions, and team strategies with extreme clarity.",
    ],
    links: [
      {
        name: "PowerPlay YouTube",
        url: "https://www.youtube.com/@HanumaViharisPowerPlay",
      },
      { name: "Instagram", url: "https://www.instagram.com/hanumavihari/" },
    ],
  },
  {
    name: "EXPERT PANELISTS",
    image: "/images/RVthree.webp",
    bio: [
      "The show frequently hosts veterans of Ranji campaigns, national selectors, and sports analysts to break down critical tactical matchups.",
      "Unfiltered discussions cover squad balance, emerging talent, and pitch tactics—delivering the ultimate blueprint for domestic and international fans.",
    ],
    links: [],
  },
];

const Hosts = () => {
  return (
    <div className="py-16 bg-transparent z-10">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-center text-blue-900 underline decoration-amber-500">
          OUR HOST & GUEST ANALYSTS
        </h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {hostsList.map((host, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-white shadow-xl p-8 rounded-2xl hover:shadow-2xl transition duration-300"
            >
              <div className="w-40 h-40 relative mb-6 rounded-full overflow-hidden border-4 border-slate-100 bg-slate-50">
                <Image
                  src={host.image}
                  alt={host.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4 text-blue-900">
                  {host.name}
                </h3>
                {host.bio.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="mb-4 text-sm text-slate-600 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                {host.links.length > 0 && (
                  <div className="flex justify-center space-x-4 mt-6">
                    {host.links.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-amber-600 font-semibold text-sm underline"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hosts;
