import React from "react";

const partners = [
  { name: "MRF" },
  { name: "Adidas" },
  { name: "SG Cricket" },
  { name: "Tripura Cricket" },
  { name: "Andhra Cricket Association" },
  { name: "Warwickshire County" },
  { name: "Nippon Paint" },
  { name: "NTR Trust" },
];

const Partners = () => {
  return (
    <div className="dotted-pattern bg-gray-50 py-28 min-h-screen">
      <h2 className="text-blue-900 text-center text-3xl font-bold mb-8 underline decoration-amber-500">
        OUR BRAND & REGIONAL PARTNERS
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 border-t border-l border-slate-200 mx-6 md:mx-20 bg-white shadow-xl rounded-xl overflow-hidden">
        {partners.map((partner, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center h-40 border-r border-b border-slate-200 hover:bg-slate-50 transition"
          >
            <span className="font-extrabold text-slate-700 tracking-wider text-sm md:text-base text-center px-4">
              {partner.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Partners;
