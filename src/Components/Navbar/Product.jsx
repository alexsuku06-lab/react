import React, { useState } from "react";


// Field Notes — small-batch pour-over gear
// Palette: charcoal #232323, parchment #F6F1E7, rust #B5482A, sage #6B7A5E, gold #C9A961

const PRODUCTS = [
  {
    id: 1,
    name: "Kettle No. 3",
    note: "Gooseneck spout, 900ml, matte steel",
    price: "$78",
    swatch: "#B5482A",
    tag: "Restocked",
  },
  {
    id: 2,
    name: "Dripper — Flat Bed",
    note: "Ceramic, flat-bottom extraction",
    price: "$46",
    swatch: "#6B7A5E",
    tag: null,
  },
  {
    id: 3,
    name: "Hand Grinder Mk II",
    note: "48mm steel burrs, 30 click settings",
    price: "$139",
    swatch: "#232323",
    tag: "New",
  },
  {
    id: 4,
    name: "Filter Papers, 100ct",
    note: "Unbleached, tabbed, size 02",
    price: "$12",
    swatch: "#C9A961",
    tag: null,
  },
];

function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex w-64 shrink-0 snap-start flex-col border border-[#232323]/10 bg-[#FBF8F1] transition-transform duration-300 ease-out"
      style={{ transform: hovered ? "rotate(-0.4deg) translateY(-4px)" : "none" }}
    >
      {/* swatch block stands in for a portrait product image */}
      <div
        className="relative aspect-[3/4] w-full overflow-hidden"
        style={{ backgroundColor: product.swatch }}
      >
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-[#F6F1E7] px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-[#232323]">
            {product.tag}
          </span>
        )}
        <svg
          className="absolute bottom-0 left-0 w-full text-[#FBF8F1]"
          viewBox="0 0 400 24"
          preserveAspectRatio="none"
          style={{ height: 16 }}
        >
          <path
            d="M0,16 Q20,4 40,16 T80,16 T120,16 T160,16 T200,16 T240,16 T280,16 T320,16 T360,16 T400,16 L400,24 L0,24 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="flex flex-1 flex-col gap-1 px-5 pb-5 pt-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg leading-snug text-[#232323]">
            {product.name}
          </h3>
          <span className="whitespace-nowrap font-serif text-lg text-[#232323]">
            {product.price}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[#232323]/60">
          {product.note}
        </p>

        <button
          type="button"
          className="mt-4 flex w-full items-center justify-center gap-2 border border-[#232323] py-2.5 text-sm font-medium tracking-wide text-[#232323] transition-colors duration-200 hover:bg-[#232323] hover:text-[#F6F1E7]"
        >
          <Plus size={15} strokeWidth={2} />
          Add to bag
        </button>
      </div>
    </div>
  );
}

export default function ProductSection() {
  return (
    <section className="w-full bg-[#F6F1E7] px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 border-b border-[#232323]/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#B5482A]">
              Field Notes — Vol. 04
            </p>
            <h2 className="font-serif text-3xl text-[#232323] sm:text-4xl">
              Gear for the slow pour
            </h2>
          </div>
          <a
            href="#"
            className="flex items-center gap-1.5 text-sm font-medium text-[#232323] underline decoration-[#B5482A]/40 decoration-2 underline-offset-4 hover:decoration-[#B5482A]"
          >
            View full catalog
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-4 sm:-mx-10 sm:px-10 lg:-mx-16 lg:px-16">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
