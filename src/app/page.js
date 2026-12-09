import Environmental_Sustainability from "@/sections/Environmental_Sustainability";
import Feature from "@/sections/Feature";
import HeroSection from "@/sections/Hero";
import HomeFaqs from "@/sections/HomeFaqs";
import Innovation from "@/sections/Innovation";
import NewsTrends from "@/sections/NewsAndTrend";
import PackHub from "@/sections/PackHub";
import SolutionAndServices from "@/sections/SolutionAndServices";
import WeAreWorking from "@/sections/WeAreWorking";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import companyPhoto from "../../public/company.jpeg";

export const metadata = {
  title: "The Pack Hub - Best Packaging Solutions Company in India",
  description:
    "The Pack Hub is a packaging solutions company in India. Food-safe paper cups, cake boxes, wrapping paper & more with custom printing and bulk supply. Get a quote!",
  keywords: [
    "The Pack Hub",
    "Best Packaging Solutions Company in India",
    "Packaging Company in India",
  ],
  alternates: {
    canonical: "/",
  },
};

function page() {
  return (
    <>
      <HeroSection />
      <section
        aria-labelledby="home-about-title"
        className="bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-6 rounded-3xl border border-blue-100 bg-[#f5f7fc] p-4 shadow-sm sm:p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12 lg:p-8">
          <Image
            src={companyPhoto}
            alt="Entrance to The Pack Hub premises in Bawana, Delhi"
            sizes="(min-width: 1380px) 480px, (min-width: 768px) 40vw, 100vw"
            className="h-auto w-full rounded-2xl"
          />
          <div className="px-2 pb-3 md:px-0 md:pb-0">
            <p className="mb-2 text-sm font-semibold text-[#49308F]">About Us</p>
            <h1 id="home-about-title" className="text-2xl font-bold leading-tight text-blue-950 sm:text-3xl md:text-4xl">
              Best Packaging Solutions Company in India
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7 md:text-lg md:leading-8">
              <strong className="font-semibold text-blue-950">
                The Pack Hub,
              </strong>{" "}
              established in 2022, is a well-known manufacturer, exporter, and
              supplier of a wide range of bakery packaging products. As a{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#49308F] underline underline-offset-4 hover:text-blue-800"
              >
                Best Packaging Solutions Company in India
              </Link>
              , we offer our clients a
              quality range of Baking Cup Paper, Wrapping Sheets, Printed Cake
              Boxes, and Cake Base Gold. These products are manufactured using
              quality raw materials by our skilled team in accordance with
              industry standards, ensuring practical and reliable packaging
              solutions for diverse business needs.
            </p>
            <Link
              href="/about-us"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#49308F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#38236e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#49308F]"
            >
              Discover More
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <SolutionAndServices />
      <Feature />
      <PackHub />
      <Innovation />
      <Environmental_Sustainability />
      <WeAreWorking/>
      <NewsTrends />
      <HomeFaqs />
    </>
  );
}

export default page;
