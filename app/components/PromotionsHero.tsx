"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  title?: string;
};

export default function PromotionsHero({ title }: Props) {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const hero = heroRef.current;
      if (!hero) return;

      // Respect reduced motion
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const tl = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      // ==========================================
      // INTRO ANIMATION
      // ==========================================

      tl.from(".hero-background", {
        scale: 1.15,
        duration: 2,
      })
        .from(
          ".hero-glow",
          {
            opacity: 0,
            scale: 0.5,
            duration: 1.5,
          },
          "-=1.5",
        )
        .from(
          ".hero-orbit",
          {
            scale: 0.6,
            opacity: 0,
            rotation: -35,
            duration: 1.8,
          },
          "-=1.3",
        )
        .from(
          ".hero-kicker",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=1",
        )
        .from(
          ".hero-title",
          {
            yPercent: 110,
            opacity: 0,
            rotateX: -35,
            duration: 1.2,
          },
          "-=0.5",
        )
        .from(
          ".hero-accent",
          {
            y: 60,
            opacity: 0,
            rotate: -5,
            duration: 1,
          },
          "-=0.7",
        )
        .from(
          ".hero-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.5",
        )
        .from(
          ".hero-button",
          {
            y: 25,
            opacity: 0,
            scale: 0.95,
            duration: 0.8,
          },
          "-=0.5",
        )
        .from(
          ".hero-bottom",
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4",
        );

      // ==========================================
      // AMBIENT ANIMATIONS
      // ==========================================

      gsap.to(".hero-ring-outer", {
        rotation: 360,
        duration: 45,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-ring-inner", {
        rotation: -360,
        duration: 65,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-orb-one", {
        y: -35,
        x: 20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-orb-two", {
        y: 30,
        x: -25,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-glow", {
        scale: 1.2,
        opacity: 0.7,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // ==========================================
      // SCROLL PARALLAX
      // ==========================================

      gsap.to(".hero-content", {
        y: -100,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    },
    {
      scope: heroRef,
    },
  );

  return (
    <section
      ref={heroRef}
      className='relative isolate flex min-h-[680px] h-[85svh] max-h-[950px] items-center overflow-hidden bg-[#063f3c] text-white'>
      {/* BACKGROUND */}
      <div className='hero-background absolute inset-0 -z-30 bg-gradient-to-br from-[#052e2d] via-[#07534d] to-[#063b45]' />

      {/* GLOW */}
      <div className='hero-glow absolute -right-40 top-[-20%] -z-20 h-[600px] w-[600px] rounded-full bg-teal-400/20 blur-[120px]' />

      {/* ORBIT */}
      <div className='hero-orbit pointer-events-none absolute -right-[15%] top-1/2 -z-10 aspect-square w-[75vw] max-w-[850px] -translate-y-1/2'>
        <div className='hero-ring-outer absolute inset-0 rounded-full border border-teal-200/20' />

        <div className='hero-ring-inner absolute inset-[12%] rounded-full border border-teal-100/10' />

        <div className='absolute inset-[24%] rounded-full bg-gradient-to-br from-teal-300/15 via-cyan-300/5 to-transparent blur-sm' />

        <div className='hero-orb-one absolute left-[15%] top-[18%] h-20 w-20 rounded-full bg-gradient-to-br from-teal-200/70 to-teal-500/10 shadow-[0_0_80px_rgba(45,212,191,0.3)] blur-[1px] sm:h-28 sm:w-28' />

        <div className='hero-orb-two absolute bottom-[15%] right-[18%] h-32 w-32 rounded-full bg-gradient-to-br from-cyan-200/40 to-transparent shadow-[0_0_100px_rgba(34,211,238,0.2)] blur-[2px] sm:h-48 sm:w-48' />
      </div>

      {/* CONTENT */}
      <div
        ref={contentRef}
        className='hero-content mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16'>
        <div className='relative z-10 max-w-4xl'>
          <div className='hero-kicker mb-8 flex items-center gap-4'>
            <span className='h-px w-10 bg-teal-300' />

            <p className='text-[10px] font-medium uppercase tracking-[0.45em] text-teal-100/80 sm:text-xs'>
              Discover Something Special
            </p>
          </div>

          <div className='overflow-hidden'>
            <h1 className='hero-title text-5xl font-light uppercase leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[100px]'>
              {title || "Special Offers"}
            </h1>
          </div>

          <div className='hero-accent mt-2 origin-left'>
            <span className='font-serif text-5xl font-light italic text-teal-200 sm:text-6xl md:text-7xl lg:text-[100px]'>
              Made for you.
            </span>
          </div>

          <p className='hero-description mt-8 max-w-lg text-sm leading-7 text-white/65 sm:text-base sm:leading-8'>
            Make your Maldives escape even more memorable. Explore our exclusive
            hotel promotions and discover special offers designed to make every
            stay extraordinary.
          </p>

          <Link
            href='#offers'
            className='hero-button group mt-10 inline-flex items-center gap-6 border border-teal-100/40 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-white transition-all duration-500 hover:border-teal-300 hover:bg-teal-300 hover:text-[#063f3c] sm:px-9'>
            Explore Offers
            <span className='text-lg transition-transform duration-300 group-hover:translate-x-2'>
              →
            </span>
          </Link>
        </div>
      </div>

      {/* BOTTOM DETAILS */}
      <div className='hero-bottom absolute bottom-8 left-6 right-6 flex items-center justify-between border-t border-white/10 pt-5 sm:left-10 sm:right-10 lg:left-16 lg:right-16'>
        <p className='text-[9px] uppercase tracking-[0.3em] text-white/40'>
          Your Maldives Escape Starts Here
        </p>

        <Link
          href='#offers'
          className='flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-teal-200'>
          Scroll to explore
          <span className='inline-block h-8 w-px animate-pulse bg-teal-300' />
        </Link>
      </div>
    </section>
  );
}
