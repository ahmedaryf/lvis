const benefits = [
  "Best rates guaranteed",
  "Faster response",
  "More flexibility on payments and cancellations",
];

function CheckIcon() {
  return (
    <svg
      className='h-7 w-7 shrink-0 text-teal-500'
      viewBox='0 0 28 28'
      fill='none'
      aria-hidden='true'>
      <circle cx='14' cy='14' r='12' stroke='currentColor' strokeWidth='1.8' />
      <path
        d='M6.5 13.5L11.5 18.5L22 7.5'
        stroke='currentColor'
        strokeWidth='2.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

export default function HotelPromotion() {
  return (
    <section className='relative isolate overflow-hidden rounded-2xl bg-[#f3f8fa]'>
      {/* Decorative dots */}
      <div
        className='absolute left-3 top-3 h-10 w-32 opacity-90'
        style={{
          backgroundImage:
            "radial-gradient(circle, #12b99d 3px, transparent 4px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className='mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 lg:min-h-[580px] lg:grid-cols-2 lg:gap-8 lg:px-16 lg:py-20'>
        {/* Text content */}
        <div className='relative z-10'>
          <h2 className='mb-6 text-4xl font-extrabold leading-tight text-[#12b99d] sm:text-5xl'>
            LVIS Hotels Maldives
          </h2>

          <p className='mb-6 max-w-lg text-lg leading-relaxed text-[#20251d] sm:text-xl'>
            Book directly with us to get the best rates for your stay.
          </p>

          <h3 className='mb-5 text-xl font-bold text-[#20251d] sm:text-2xl'>
            Benefits of booking direct
          </h3>

          <ul className='space-y-4'>
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className='flex items-center gap-3 text-base leading-relaxed text-[#20251d] sm:gap-4 sm:text-lg'>
                <CheckIcon />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <a
            href='/booking'
            className='mt-8 inline-flex items-center gap-3 rounded-lg bg-[#12b99d] px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-600'>
            Book Direct & Save
            <span aria-hidden='true'>→</span>
          </a>
        </div>

        {/* Image collage */}
        <div className='relative mx-auto aspect-[1.15/1] w-full max-w-[570px]'>
          {/* Main beach image */}
          <div className='absolute -right-[8%] top-[2%]  aspect-square w-[50%] overflow-hidden rounded-full border-[8px] border-[#4ab912] sm:border-[10px]'>
            <img
              src='/images/maldives-beach.jpg'
              alt='Beautiful Maldives beach'
              className='h-full w-full object-cover'
            />
          </div>

          {/* Turtle image */}
          <div className='absolute left-0 top-[3%] z-10 aspect-square w-[46%] overflow-hidden rounded-full border-[7px] border-[#12b99d] sm:border-[9px]'>
            <img
              src='/images/sea-turtle.jpg'
              alt='Sea turtle swimming in Maldives'
              className='h-full w-full object-cover'
            />
          </div>

          {/* Hotel room image */}
          <div className='absolute bottom-0 left-[18%] z-20 aspect-square w-[53%] overflow-hidden rounded-full border-[7px] border-[#7dbcb2] sm:border-[9px]'>
            <img
              src='/images/hotel-room.jpg'
              alt='Comfortable hotel room'
              className='h-full w-full object-cover'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
