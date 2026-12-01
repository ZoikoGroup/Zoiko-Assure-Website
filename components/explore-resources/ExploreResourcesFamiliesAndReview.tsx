"use client";

import Image from "next/image";
import Link from "next/link";

const resourceFamilies = [
  {
    title: "Regulatory Guides",
    description:
      "Source-linked educational guides with explicit jurisdiction, effective-date and editorial review context to support governance research.",
    ctaLabel: "Open Regulatory Guides",
    href: "/resources/regulatory-guides",
  },
  {
    title: "Insights",
    description:
      "Reviewed, datable editorial analysis connecting regulatory developments to risk management, controls and accountable human review.",
    ctaLabel: "Open Insights",
    href: "/resources/insights",
  },
  {
    title: "Regulatory Glossary",
    description:
      "Reviewed A-Z definitions and related-source context clarifying foundational regulatory and assurance terminology.",
    ctaLabel: "Open Regulatory Glossary",
    href: "/resources/regulatory-glossary",
  },
];

export default function ExploreResourcesFamiliesAndReview() {
  return (
    <div className="w-full">
      {/* Top Subsection: Browse by Resource Family */}
      <section className="w-full bg-white6 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <h2 className="text-left text-2xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-3xl">
            Browse by resource family
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {resourceFamilies.map((family) => (
              <div
                key={family.title}
                className="flex flex-col justify-between rounded-[8px] border border-[#D9E2EC] bg-white p-6 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.02)] transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <h4 className="text-[16px] font-semibold leading-[22.4px] text-[#0A2540]">
                    {family.title}
                  </h4>
                  <p className="mt-3 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                    {family.description}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href={family.href}
                    className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-4 py-2 text-[14px] font-semibold leading-[20px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                  >
                    {family.ctaLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Subsection: How Resource Information Is Reviewed */}
      <section className="w-full bg-white py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column: Content */}
            <div className="flex flex-col items-start">
              <h3 className="text-xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-2xl">
                How resource information is reviewed
              </h3>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Source authority vs. commentary:
                </strong>{" "}
                Every published research distinguishes official issuing
                authorities from vendor analysis, citing the original
                instrument, version and jurisdiction where applicable.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Distinct date semantics:
                </strong>{" "}
                Source publication dates, legal effective dates, first-published
                timestamps and editorial last-reviewed dates are tracked
                separately so old guidance is never mistaken for current law.
              </p>

              {/* Conceptual Framework Callout */}
              <div className="mt-6 border-l-[3px] border-[#F58220] pl-3.5">
                <p className="text-[12.5px] font-medium leading-[19.5px] text-[#5F6B7A]">
                  Six-stage conceptual framework: Source &rarr; Applicability
                  &rarr; Obligation &rarr; Control &rarr; Evidence &rarr;
                  Assurance.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/methodology"
                  className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-6 py-3 text-[16px] font-semibold leading-[25.6px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                >
                  Explore Methodology
                </Link>
              </div>
            </div>

            {/* Right Column: Image (Raw display adhering strictly to no-border/shadow/radius rule for content images) */}
            <div className="flex w-full flex-col items-center lg:items-end">
              <div className="w-full max-w-[540px]">
                <div className="relative aspect-[540/380] w-full">
                  <Image
                    src="/explore/2.png"
                    alt="How resource information is reviewed"
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
