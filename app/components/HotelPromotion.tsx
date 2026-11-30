import { urlFor } from "@/sanity/lib/image";
import Image from "next/image";
import Link from "next/link";

// const benefits = [
//   {
//     number: "01",
//     title: "Best rates guaranteed",
//     description: "Enjoy our best available rates when you book directly.",
//   },
//   {
//     number: "02",
//     title: "Faster response",
//     description: "Speak directly with our team for a smoother experience.",
//   },
//   {
//     number: "03",
//     title: "More flexibility",
//     description: "Enjoy greater flexibility with payments and cancellations.",
//   },
// ];

export default function HotelPromotion({ data }: any) {
  const cardData = data.firstCard;
  return (
    <section className='relative isolate overflow-hidden rounded-3xl bg-[#f0f8f6]'>
      {/* Decorative background */}
      <div className='pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#12b99d]/10 blur-3xl' />
      <div className='pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#7dbcb2]/20 blur-3xl' />

      <div className='relative mx-auto md:flex  max-w-6xl items-center gap-8 px-6 py-16 sm:px-10  lg:gap-16 lg:px-16 lg:py-24'>
        {/* Left content */}
        <div className='md:w-7/12'>
          <div className='mb-7 inline-flex items-center gap-2 rounded-full border border-[#12b99d]/30 bg-white/70 px-4 py-2 text-sm font-semibold text-[#078c77]'>
            <span className='h-2 w-2 rounded-full bg-[#12b99d]' />
            YOUR MALDIVES GETAWAY STARTS HERE
          </div>

          <h2 className='max-w-xl text-5xl font-extrabold leading-[1.08] tracking-tight text-[#173c36] sm:text-6xl'>
            {cardData.firstCardTitle}
            <span className='block text-[#12b99d]'>
              {cardData.firstCardSubtitle}
            </span>
          </h2>

          <p className='mt-7 max-w-lg text-lg leading-relaxed text-[#526a64]'>
            {cardData.firstCardDescription}
          </p>

          <div className='mt-10 space-y-5'>
            {cardData.firstCardContent.map((benefit: any, index: number) => (
              <div
                key={index}
                className='group flex gap-5 rounded-2xl border border-white bg-white/70 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg'>
                <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#12b99d]/10 text-lg font-bold text-[#12b99d]'>
                  0{index + 1}
                </div>

                <div>
                  <h3 className='text-lg font-bold text-[#173c36]'>
                    {benefit.contentTitle}
                  </h3>
                  <p className='mt-1 text-sm leading-relaxed text-[#71817c]'>
                    {benefit.contentDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            target='_blank'
            href='https://letsbook.me/booking/lvisblancura?checkin=2026-11-30&checkout=2026-12-01&adults=2&children=0'
            className='mt-9 inline-flex items-center gap-4 rounded-xl bg-[#12b99d] px-7 py-3 font-bold text-white shadow-lg shadow-[#12b99d]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#079b85]'>
            Book Direct & Save
            <span className='text-xl transition-transform group-hover:translate-x-1'>
              →
            </span>
          </Link>
        </div>

        {/* Right visual – CSS only, no images */}

        <div className='relative mx-auto  md:w-5/12 hidden md:block group'>
          <div className='relative h-[80vh] min-h-[480px] overflow-hidden rounded-[2rem] bg-[#123f38] shadow-2xl'>
            {/* Background image */}
            <Image
              src={urlFor(cardData.firstCardCoverPhoto)}
              alt='LVIS Hotels'
              fill
              sizes='(max-width: 768px) 100vw, 70vw'
              className='object-cover transition-transform duration-1000 group-hover:scale-105'
            />

            {/* Image overlays */}
            <div className='absolute inset-0 bg-gradient-to-b from-[#092d28]/80 via-black/30 to-[#092d28]/95' />

            {/* Decorative circles */}
            <div className='absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20' />
            <div className='absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/20' />

            {/* Top content */}
            <div className='relative z-10 flex h-full flex-col justify-between p-8 sm:p-10'>
              <div className='flex items-center justify-between'>
                <div>
                  <h5 className='mt-2 text-xs body-font tracking-wider text-white'>
                    LVIS HOTELS <br /> DHARAVANDHOO
                  </h5>
                </div>

                <div className='flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md'>
                  <span className='text-xl'>✦</span>
                </div>
              </div>

              {/* Bottom content */}
              <div>
                <h2 className='font-serif text-5xl leading-[1.1] tracking-tight text-white '>
                  Discover
                  <br />
                  <span className='italic text-[#9be5d5]'>Dharavandhoo.</span>
                </h2>

                <p className='mt-5 max-w-xs text-sm leading-7 text-white/80'>
                  Escape to the beauty of the Maldives, where turquoise waters
                  meet unforgettable island experiences.
                </p>

                <div className='mt-8 flex items-center justify-between border-t border-white/25 pt-5'>
                  <div>
                    <p className='text-[9px] uppercase tracking-[0.25em] text-white/60'>
                      Your island escape
                    </p>
                    <p className='mt-1 text-xs font-medium tracking-widest text-white'>
                      DHARAVANDHOO · MALDIVES
                    </p>
                  </div>

                  <div className='flex h-11 w-11 items-center justify-center rounded-full bg-[#80dccc] text-[#123f38] transition-transform duration-300 group-hover:rotate-45'>
                    <span className='text-xl'>↗</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
