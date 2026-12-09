"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const images = [
  {
    desktop: "/hero/hero-1.webp",
    mobile: "/hero/m1.webp",
    alt: "Bakery Packaging Banner 1",
  },
  {
    desktop: "/hero/hero-2.webp",
    mobile: "/hero/m2.webp",
    alt: "Bakery Packaging Banner 2",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleTouchStart = (e) => {
    e.currentTarget.dataset.startX = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const startX = Number(e.currentTarget.dataset.startX);
    const endX = e.changedTouches[0].clientX;
    const swipeDistance = startX - endX;

    if (Math.abs(swipeDistance) > 50) {
      if (swipeDistance > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  return (
    <section className="m-0 w-full overflow-hidden bg-white p-0">
      {/* IMAGE SLIDER */}
      <div
        className="relative m-0 h-[650px] w-full touch-pan-y overflow-hidden bg-white p-0 sm:h-[750px] md:h-[400px] lg:h-[400px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* MOBILE IMAGE */}
        <Image
          src={images[current].mobile}
          alt={images[current].alt}
          fill
          priority={current === 0}
          sizes="(max-width: 767px) 100vw, 0px"
          className="block object-cover object-center md:hidden"
        />

        {/* DESKTOP IMAGE */}
        <Image
          src={images[current].desktop}
          alt={images[current].alt}
          fill
          priority={current === 0}
          sizes="(min-width: 768px) 100vw, 0px"
          className="hidden object-cover object-center md:block"
        />

        {/* PREVIOUS BUTTON */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute bottom-5 right-24 hidden h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-blue-950/20 text-lg text-white backdrop-blur-sm transition hover:scale-110 hover:bg-blue-400 md:flex md:h-11 md:w-11"
        >
          ←
        </button>

        {/* NEXT BUTTON */}
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute bottom-5 right-5 hidden h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-blue-950/20 text-lg text-white backdrop-blur-sm transition hover:scale-110 hover:bg-blue-400 md:flex md:h-11 md:w-11"
        >
          →
        </button>
      </div>

    </section>
  );
}
