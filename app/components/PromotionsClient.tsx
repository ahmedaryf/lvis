"use client";

import React, { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// =====================================================
// TYPES
// =====================================================

type PromotionItem = {
  itemName: string;
  itemImage?: string;
};

type Props = {
  title?: string;
  items: PromotionItem[];
};

// =====================================================
// COMPONENT
// =====================================================

export default function PromotionsClient({ title, items }: Props) {
  const container = useRef<HTMLElement>(null);

  // =====================================================
  // GSAP ANIMATIONS
  // =====================================================

  useLayoutEffect(() => {
    if (!container.current) return;

    const ctx = gsap.context(() => {
      // Respect reduced motion preferences
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion) return;

      // -------------------------------------------------
      // HERO ANIMATION
      // -------------------------------------------------

      const hero = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      hero
        .from(".hero-orb", {
          scale: 0,
          opacity: 0,
          duration: 1.6,
          stagger: 0.15,
        })
        .from(
          ".hero-ring",
          {
            scale: 0.5,
            opacity: 0,
            rotation: -45,
            duration: 1.8,
          },
          "-=1.2",
        )
        .from(
          ".hero-kicker",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.9",
        )
        .from(
          ".hero-title",
          {
            y: 100,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.5",
        )
        .from(
          ".hero-accent",
          {
            y: 35,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.8",
        )
        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5",
        )
        .from(
          ".hero-button",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.4",
        )
        .from(
          ".hero-bottom",
          {
            opacity: 0,
            duration: 0.8,
          },
          "-=0.3",
        );

      // -------------------------------------------------
      // CONTINUOUS FLOATING ANIMATIONS
      // -------------------------------------------------

      gsap.to(".hero-orb-one", {
        y: -25,
        x: 15,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-orb-two", {
        y: 30,
        x: -15,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-ring", {
        rotation: 360,
        duration: 40,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-glow", {
        scale: 1.15,
        opacity: 0.65,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // -------------------------------------------------
      // INTRO ANIMATION
      // -------------------------------------------------

      gsap.from(".intro-content", {
        scrollTrigger: {
          trigger: ".intro-section",
          start: "top 80%",
          once: true,
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });

      // -------------------------------------------------
      // PROMOTION CARDS ANIMATION
      // -------------------------------------------------

      if (items.length > 0) {
        gsap.from(".promotion-card", {
          scrollTrigger: {
            trigger: ".promotion-grid",
            start: "top 80%",
            once: true,
          },
          y: 100,
          opacity: 0,
          scale: 0.95,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
        });
      }

      // -------------------------------------------------
      // CLOSING SECTION ANIMATION
      // -------------------------------------------------

      gsap.from(".closing-content", {
        scrollTrigger: {
          trigger: ".closing-section",
          start: "top 80%",
          once: true,
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [items.length]);

  // =====================================================
  // JSX
  // =====================================================

  return (
    <main
      ref={container}
      className='overflow-hidden bg-[#f8f7f4] text-zinc-900'>
      {/* =================================================
          HERO SECTION
      ================================================= */}

      <section className='relative isolate flex min-h-[680px] h-[85svh] max-h-[950px] items-center overflow-hidden bg-[#063f3c] text-white'>
        {/* BACKGROUND GRADIENT */}

        <div className='absolute inset-0 -z-20 bg-gradient-to-br from-[#052e2d] via-[#07534d] to-[#063b45]' />

        {/* BACKGROUND GLOW */}

        <div className='hero-glow absolute -right-40 top-[-20%] -z-10 h-[600px] w-[600px] rounded-full bg-teal-400/20 blur-[120px]' />

        {/* ABSTRACT ORBIT */}

        <div className='pointer-events-none absolute -right-[15%] top-1/2 -z-10 aspect-square w-[75vw] max-w-[850px] -translate-y-1/2'>
          {/* OUTER RING */}

          <div className='hero-ring absolute inset-0 rounded-full border border-teal-200/20' />

          {/* INNER RING */}

          <div className='absolute inset-[12%] rounded-full border border-teal-100/10' />

          {/* LARGE BACKGROUND CIRCLE */}

          <div className='absolute inset-[24%] rounded-full bg-gradient-to-br from-teal-300/15 via-cyan-300/5 to-transparent blur-sm' />

          {/* FLOATING ORB ONE */}

          <div className='hero-orb hero-orb-one absolute left-[15%] top-[18%] h-20 w-20 rounded-full bg-gradient-to-br from-teal-200/70 to-teal-500/10 shadow-[0_0_80px_rgba(45,212,191,0.3)] blur-[1px] sm:h-28 sm:w-28' />

          {/* FLOATING ORB TWO */}

          <div className='hero-orb hero-orb-two absolute bottom-[15%] right-[18%] h-32 w-32 rounded-full bg-gradient-to-br from-cyan-200/40 to-transparent shadow-[0_0_100px_rgba(34,211,238,0.2)] blur-[2px] sm:h-48 sm:w-48' />

          {/* SMALL DECORATIVE CIRCLES */}

          <div className='absolute right-[10%] top-[25%] h-3 w-3 rounded-full bg-teal-200 shadow-[0_0_25px_#5eead4]' />

          <div className='absolute bottom-[25%] left-[25%] h-2 w-2 rounded-full bg-white/70' />
        </div>

        {/* DECORATIVE DOTS */}

        <div className='absolute left-6 top-8 grid grid-cols-6 gap-3 opacity-40'>
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} className='h-1.5 w-1.5 rounded-full bg-teal-200' />
          ))}
        </div>

        {/* HERO CONTENT */}

        <div className='mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16'>
          <div className='relative z-10 max-w-4xl'>
            {/* SUBTITLE */}

            <div className='hero-kicker mb-8 flex items-center gap-4'>
              <span className='h-px w-10 bg-teal-300' />

              <p className='text-[10px] font-medium uppercase tracking-[0.45em] text-teal-100/80 sm:text-xs'>
                Discover Something Special
              </p>
            </div>

            {/* MAIN TITLE */}

            <h1 className='hero-title text-5xl font-light uppercase leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[100px]'>
              {title || "Special Offers"}
            </h1>

            {/* ACCENT TITLE */}

            <div className='hero-accent mt-2'>
              <span className='font-serif text-5xl font-light italic text-teal-200 sm:text-6xl md:text-7xl lg:text-[100px]'>
                Made for you.
              </span>
            </div>

            {/* DESCRIPTION */}

            <p className='hero-description mt-8 max-w-lg text-sm leading-7 text-white/65 sm:text-base sm:leading-8'>
              Make your Maldives escape even more memorable. Explore our
              exclusive hotel promotions and discover special offers designed to
              make every stay extraordinary.
            </p>

            {/* BUTTON */}

            <a
              href='#offers'
              className='hero-button group mt-10 inline-flex items-center gap-6 border border-teal-100/40 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-white transition-all duration-500 hover:border-teal-300 hover:bg-teal-300 hover:text-[#063f3c] sm:px-9'>
              Explore Offers
              <span className='text-lg transition-transform duration-300 group-hover:translate-x-2'>
                →
              </span>
            </a>
          </div>
        </div>

        {/* BOTTOM DETAILS */}

        <div className='hero-bottom absolute bottom-8 left-6 right-6 flex items-center justify-between border-t border-white/10 pt-5 sm:left-10 sm:right-10 lg:left-16 lg:right-16'>
          <p className='text-[9px] uppercase tracking-[0.3em] text-white/40'>
            Your Maldives Escape Starts Here
          </p>

          <a
            href='#offers'
            className='flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-teal-200'>
            Scroll to explore
            <span className='inline-block h-8 w-px animate-pulse bg-teal-300' />
          </a>
        </div>
      </section>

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

      <section
        id='offers'
        className='mx-auto max-w-[1600px] px-5 pb-32 md:px-12'>
        {/* SECTION HEADER */}

        <div className='mb-10 flex items-center justify-between border-b border-zinc-300 pb-5 md:mb-14'>
          <p className='text-[10px] uppercase tracking-[0.4em] text-zinc-500'>
            Explore Our Promotions
          </p>

          <p className='text-xs text-zinc-400'>
            {String(items.length).padStart(2, "0")} / OFFERS
          </p>
        </div>

        {/* EMPTY STATE */}

        {items.length === 0 ? (
          <div className='py-28 text-center'>
            <h3 className='text-3xl font-light text-zinc-400'>
              Something wonderful is coming.
            </h3>

            <p className='mt-5 text-sm text-zinc-500'>
              Stay tuned for our upcoming promotions.
            </p>
          </div>
        ) : (
          /* PROMOTION CARDS */

          <div className='promotion-grid grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7 lg:grid-cols-3'>
            {items.map((item, index) => (
              <article
                key={`${item.itemName}-${index}`}
                className='promotion-card group relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#07534d] to-[#052e2d]'>
                {/* CARD IMAGE */}

                {item.itemImage && (
                  <Image
                    src={item.itemImage}
                    alt={item.itemName}
                    fill
                    sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                    className='object-cover transition-transform duration-1000 ease-out group-hover:scale-110'
                  />
                )}

                {/* DARK OVERLAY */}

                <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10 transition-all duration-700 group-hover:from-black/90' />

                {/* CARD CONTENT */}

                <div className='absolute inset-0 flex flex-col justify-end p-7 md:p-9'>
                  <div className='mb-5'>
                    <p className='mb-4 text-[9px] uppercase tracking-[0.4em] text-white/60'>
                      Exclusive Offer / {String(index + 1).padStart(2, "0")}
                    </p>

                    <h3 className='text-2xl font-light uppercase leading-tight tracking-wide text-white md:text-3xl lg:text-4xl'>
                      {item.itemName}
                    </h3>
                  </div>

                  <div className='h-px w-10 bg-white/70 transition-all duration-700 group-hover:w-20' />

                  <div className='mt-5 overflow-hidden'>
                    <p className='translate-y-full text-[9px] uppercase tracking-[0.35em] text-white/80 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100'>
                      Discover More
                    </p>
                  </div>
                </div>

                {/* CARD NUMBER */}

                <span className='absolute right-7 top-7 text-xs font-light tracking-widest text-white/70'>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* =================================================
          CLOSING SECTION
      ================================================= */}

      <section className='closing-section relative overflow-hidden bg-[#171714] px-6 py-28 text-center md:py-40'>
        {/* BACKGROUND DECORATION */}

        <div className='absolute -right-40 -top-40 h-96 w-96 rounded-full bg-amber-200/5 blur-[100px]' />

        <div className='closing-content relative mx-auto max-w-3xl'>
          <p className='mb-7 text-[10px] uppercase tracking-[0.5em] text-amber-200/60'>
            Your Next Experience
          </p>

          <h2 className='text-3xl font-light uppercase leading-tight tracking-wide text-white md:text-6xl'>
            Make Every
            <br />
            Moment Special.
          </h2>

          <div className='mx-auto my-8 h-px w-12 bg-amber-200/60' />

          <p className='mx-auto max-w-lg text-sm leading-7 text-white/50'>
            Beautiful moments are waiting. Explore our latest offers and make
            your next visit unforgettable.
          </p>

          <a
            href='#offers'
            className='mt-9 inline-flex items-center gap-4 border border-white/20 px-8 py-4 text-[10px] uppercase tracking-[0.3em] text-white transition-all duration-500 hover:border-amber-200 hover:bg-amber-200 hover:text-black'>
            Discover Our Offers
            <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
