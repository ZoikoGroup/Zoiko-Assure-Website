"use client";

import Image from "next/image";
import Link from "next/link";

const securityContactFaqs = [
  {
    question: "Is Security Contact the same as Responsible Disclosure?",
    answer:
      "No. Security Contact routes visitors to the right channel. Vulnerability researchers must review the separate, signed Responsible Disclosure policy for scope and authorization rules.",
  },
  {
    question: "Can I use Trust Center Security to report an incident?",
    answer:
      "No. The Trust Center Security page is an informational overview of security posture, not a receiving incident mailbox or reporting form.",
  },
  {
    question: "What happens if the reporting channel is unavailable?",
    answer:
      "The send action is suppressed and an honest unavailable state is shown alongside any owner-verified alternative channel—never a fake ticket or dead button.",
  },
  {
    question: "Do I need an account to report a security concern?",
    answer:
      "No account is required to read routing guidance. Tenant-specific incident follow-up and private case views require verified authentication and entitlement.",
  },
  {
    question: "Are my report details tracked in analytics?",
    answer:
      "No. Summaries, contact details, tokens, attachment names and private URLs are strictly excluded from analytics and query strings.",
  },
];

export default function ContactTriageAndFaqs() {
  return (
    <div className="w-full">
      {/* Top Subsection: Verified Receipt & Triage Boundaries */}
      <section className="w-full bg-[#F4F7FA] py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column: Image (Raw display adhering strictly to no-border/shadow/radius rule for content images) */}
            <div className="flex w-full flex-col items-center lg:items-start">
              <div className="w-full max-w-[540px]">
                <div className="relative aspect-[540/380] w-full">
                  <Image
                    src="/contact/3.png"
                    alt="Verified receipt and triage boundaries"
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
                Verified receipt &amp; triage boundaries
              </h3>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Confirmed delivery only:
                </strong>{" "}
                A confirmation reference is displayed solely after an
                authenticated server acknowledgment. Network timeouts report an
                uncertain state with idempotent retry protection rather than a
                false success.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Private case follow-up:
                </strong>{" "}
                Triage, severity classification and tenant-specific incident
                coordination occur behind strict authentication and role
                separation. Case details are never indexed or exposed publicly.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Honest coverage:
                </strong>{" "}
                This page does not claim 24/7 monitoring, response SLAs, legal
                safe harbor or an active bug bounty unless separately published
                and signed by Security and Legal.
              </p>

              <div className="mt-8">
                <Link
                  href="/responsible-disclosure-policy"
                  className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-6 py-3 text-[16px] font-semibold leading-[25.6px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                >
                  Responsible Disclosure Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Subsection: Common Questions About Security Contact */}
      <section className="w-full bg-white py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <h2 className="text-left text-2xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-3xl">
            Common questions about Security Contact
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {securityContactFaqs.map((faq) => (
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
