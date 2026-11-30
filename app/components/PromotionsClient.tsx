"use client";

import React from "react";
import Image from "next/image";

// =====================================================
// TYPES
// =====================================================

type PromotionItem = {
  itemName: string;
  itemImage?: string;
};

type Props = {
  items: PromotionItem[];
};

// =====================================================
// COMPONENT
// =====================================================

export default function PromotionsClient({ items }: Props) {
  const themes = [
    {
      bg: "bg-[#e7f0eb]",
      text: "text-[#174c40]",
      muted: "text-[#64877a]",
      line: "bg-[#174c40]",
      label: "STAY",
    },
    {
      bg: "bg-[#f1e9dc]",
      text: "text-[#60472e]",
      muted: "text-[#98744b]",
      line: "bg-[#60472e]",
      label: "ESCAPE",
    },
    {
      bg: "bg-[#e9edf1]",
      text: "text-[#304b60]",
      muted: "text-[#70889b]",
      line: "bg-[#304b60]",
      label: "EXPERIENCE",
    },
  ];

  return (
    <main className='overflow-hidden bg-[#f8f7f4] text-zinc-900'>
      {/* HOTEL PROMOTION */}

      {/* =================================================
          INTRODUCTION SECTION
      ================================================= */}

      <section className='intro-section px-6 py-28 text-center md:py-36'>
        <div className='intro-content mx-auto max-w-2xl'>
          <p className='mb-7 text-[10px] uppercase tracking-[0.5em] text-amber-800'>
            Curated For You
          </p>

          <h2 className='text-3xl font-light uppercase leading-tight tracking-wide md:text-5xl'>
            A Little More
            <br />
            <span className='font-serif normal-case italic'>Extraordinary</span>
          </h2>

          <div className='mx-auto my-8 h-px w-12 bg-amber-800' />

          <p className='text-sm leading-8 text-zinc-500'>
            Explore our special promotions and discover beautiful experiences,
            exclusive moments and exceptional offers.
          </p>
        </div>
      </section>

      {/* =================================================
          PROMOTION GRID
      ================================================= */}

      <section id='offers' className='px-6 pb-28 sm:px-10 lg:px-16'>
        <div className='mx-auto max-w-7xl'>
          <div className='promotion-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {items.map((item, index) => {
              const theme = themes[index % themes.length];

              return (
                <article
                  key={`${item.itemName}-${index}`}
                  className={`promotion-card group relative flex flex-col overflow-hidden rounded-sm ${theme.bg}`}
                  style={{
                    animationDelay: `${index * 120}ms`,
                  }}>
                  {/* IMAGE */}

                  <div className='promotion-image relative h-[180px] overflow-hidden bg-black/5 sm:h-[200px]'>
                    {item.itemImage ? (
                      <Image
                        src={item.itemImage}
                        alt={item.itemName}
                        fill
                        sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                        className='object-cover transition-transform duration-700 ease-out group-hover:scale-105'
                      />
                    ) : (
                      <div className='flex h-full items-center justify-center'>
                        <span className={`font-serif text-5xl ${theme.text}`}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    )}

                    <div className='absolute inset-0 bg-gradient-to-t from-black/30 to-transparent' />

                    <span className='absolute bottom-4 left-5 text-[9px] font-medium uppercase tracking-[0.3em] text-white'>
                      LVIS Hotels
                    </span>

                    <span className='absolute right-5 top-4 text-xs tracking-widest text-white'>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* CONTENT */}

                  <div className='promotion-card-content relative flex flex-1 flex-col p-7 sm:p-8'>
                    {/* <div className='mb-7 flex items-center justify-between'>
                      <p
                        className={`text-[9px] font-semibold uppercase tracking-[0.3em] ${theme.muted}`}>
                        {theme.label}
                      </p>

                      <span className={`h-px w-10 ${theme.line}`} />
                    </div> */}

                    <h3
                      className={`font-serif text-3xl font-normal leading-[1.2] sm:text-4xl ${theme.text}`}>
                      {item.itemName}
                    </h3>

                    <div
                      className={`mt-7 h-px w-12 ${theme.line} transition-all duration-700 group-hover:w-20`}
                    />
                  </div>

                  {/* HOVER BORDER */}

                  <div className='pointer-events-none absolute inset-0 border border-black/5 transition-colors duration-500 group-hover:border-black/20' />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================
          CLOSING SECTION
      ================================================= */}

      <section className='closing-section relative overflow-hidden bg-[#052e2d] px-6 py-28 text-center md:py-40'>
        {/* BACKGROUND DECORATION */}

        <div className='absolute -right-40 -top-40 h-96 w-96 rounded-full bg-amber-200/5 blur-[100px]' />

        <div className='closing-content relative mx-auto max-w-3xl'>
          <p className='mb-7 text-[10px] uppercase tracking-[0.5em] text-amber-200/60'>
            Your Next Experience
          </p>

          <h2 className='text-3xl font-light uppercase leading-tight tracking-wide text-white md:text-6xl'>
            Make Every
            <br />
            Moment Special
          </h2>

          <div className='mx-auto my-8 h-px w-12 bg-amber-200/60' />

          <p className='mx-auto max-w-lg text-sm leading-7 text-white/50'>
            Beautiful moments are waiting. Explore our latest offers and make
            your next visit unforgettable.
          </p>
        </div>
      </section>
    </main>
  );
}
