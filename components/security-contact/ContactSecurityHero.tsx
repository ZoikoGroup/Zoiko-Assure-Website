"use client";

import Image from "next/image";
import Link from "next/link";

export default function ContactSecurityHero() {
  return (
    <section className="relative w-full bg-[#0A2540] py-16 md:py-20 lg:py-[80px]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[672px_1fr] lg:gap-16">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            <span className="text-[14px] font-semibold uppercase leading-[22.4px] tracking-[0.0714em] text-[#F58220]">
              SUPPORT &bull; SECURITY CONTACT
            </span>

            <h1 className="mt-4 max-w-[672px] text-3xl font-semibold leading-[1.1] text-white sm:text-4xl lg:text-[52px] lg:leading-[61.6px]">
              Report a security concern safely.
            </h1>

            <p className="mt-6 max-w-[672px] text-base font-normal leading-[28.8px] text-[#D9E2EC] sm:text-[18px]">
              Choose the concern type before sending details. Never include
              passwords, API keys or other secrets in a public message.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/choose-reporting-path"
                className="inline-flex items-center justify-center rounded-[4px] bg-[#F58220] px-6 py-3 text-[16px] font-semibold leading-[25.6px] text-white transition-colors duration-200 hover:bg-[#e0751a]"
              >
                Choose reporting path
              </Link>
              <Link
                href="/safe-evidence-guidelines"
                className="inline-flex items-center justify-center rounded-[4px] border border-white px-6 py-3 text-[16px] font-semibold leading-[25.6px] text-white transition-colors duration-200 hover:bg-white/10"
              >
                Safe evidence guidelines
              </Link>
            </div>

            {/* Legal / Information Disclaimer */}
            <p className="mt-8 max-w-[672px] text-[10.4px] font-normal leading-[16.64px] text-[#A0AAB2]">
              No ticket or delivery claim until server receipt is verified.
              Security reporting is not a legal determination, a guarantee of
              response time or an authorization to test systems.
            </p>
          </div>

          {/* Right Column: Hero UI Card with White Border & Shadow (Hero Exception Rule) */}
          <div className="flex w-full flex-col items-center lg:items-end">
            <div className="w-full max-w-[480px] rounded-lg bg-white p-4 shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.5)]">
              <div className="relative aspect-[448/298] w-full overflow-hidden rounded">
                <Image
                  src="/contact/1.png"
                  alt="Report a security concern safely"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 448px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
