"use client";

import Image from "next/image";
import Link from "next/link";

const aboutResourceFaqs = [
  {
    question: "What can I find here?",
    answer:
      "Source-linked educational guides, reviewed regulatory/governance insights and clear glossary definitions. Only approved published items are shown.",
  },
  {
    question: "Are these resources legal advice?",
    answer:
      "No. They provide educational analysis; they do not determine the legal obligations of a specific organization.",
  },
  {
    question: "How current are the resources?",
    answer:
      "Each resource shows its editorial review context. Review dates and legal effective dates are different and should not be substituted for one another.",
  },
  {
    question: "Can I rely on one article across every jurisdiction?",
    answer:
      "No. Jurisdiction, legal entity, activity, product and time can materially affect applicability.",
  },
  {
    question: "Where can I see original regulatory text?",
    answer:
      "Follow the authority and citation links in the relevant source-linked resource; verify versions with the original issuer.",
  },
  {
    question: "How are corrections handled?",
    answer:
      "Material corrections show approved update context and route readers to the current version. The usual reporting channel is confirmed before launch.",
  },
];

export default function ExploreResourcesDiscoveryAndFaqs() {
  return (
    <div className="w-full">
      {/* Top Subsection: Ungated Discovery & Conditional Search */}
      <section className="w-full bg-[#F4F7FA] py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column: Image (Raw display adhering strictly to no-border/shadow/radius rule for content images) */}
            <div className="flex w-full flex-col items-center lg:items-start">
              <div className="w-full max-w-[540px]">
                <div className="relative aspect-[540/380] w-full">
                  <Image
                    src="/explore/3.png"
                    alt="Ungated discovery and conditional search"
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Content */}
            <div className="flex flex-col items-start">
              <h3 className="text-xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-2xl">
                Ungated discovery &amp; conditional search
              </h3>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Public educational access:
                </strong>{" "}
                Reading public guides, insights and glossary definitions never
                requires a sales form, account login or paywall.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Verified search &amp; filters:
                </strong>{" "}
                Full-text search and facets (Type, Topic, Jurisdiction and Last
                Reviewed) are enabled only when backed by an approved, published
                index. Drafts, embargoed items and withdrawn records are
                excluded server-side.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Related canonical libraries:
                </strong>{" "}
                Explore the Regulatory Library and Jurisdictions pages for
                verified reference context outside the editorial hub.
              </p>

              <div className="mt-8">
                <Link
                  href="/regulatory-library"
                  className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-6 py-3 text-[16px] font-semibold leading-[25.6px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                >
                  Explore Regulatory Library
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Subsection: About These Resources */}
      <section className="w-full bg-white py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <h2 className="text-left text-2xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-3xl">
            About these resources
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aboutResourceFaqs.map((faq) => (
              <div
                key={faq.question}
                className="flex flex-col justify-start rounded-[8px] border border-[#D9E2EC] bg-white p-6 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.02)] transition-shadow duration-200 hover:shadow-md"
              >
                <h4 className="text-[16px] font-semibold leading-[22.4px] text-[#0A2540]">
                  {faq.question}
                </h4>
                <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}