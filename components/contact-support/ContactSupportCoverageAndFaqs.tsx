"use client";

import Image from "next/image";
import Link from "next/link";

const contactSupportFaqs = [
  {
    question: "Is Contact Support the same as Company Contact?",
    answer:
      "No. Company Contact handles general corporate inquiries, whereas Contact Support is dedicated to existing-customer product and account assistance.",
  },
  {
    question: "Do I need to sign in to get accessibility help?",
    answer:
      "No. Accessibility assistance is routed through a dedicated public channel without any account or paywall requirement.",
  },
  {
    question: "Can I report a security vulnerability here?",
    answer:
      "No. Suspected vulnerabilities and security incidents must use the dedicated Security Contact or Responsible Disclosure route—never general support intake.",
  },
  {
    question: "What if online support requests are unavailable?",
    answer:
      "The submission control is suppressed and an honest unavailable notice is shown alongside canonical public Documentation and verified specialist links.",
  },
  {
    question: "Where can I check my existing support tickets?",
    answer:
      "Authenticated case tracking belongs to the conditional Customer Portal, which is enabled only after identity, tenant isolation and service ownership are verified.",
  },
];

export default function ContactSupportCoverageAndFaqs() {
  return (
    <div className="w-full">
      {/* Top Subsection: Coverage Qualifications & Safe Recovery */}
      <section className="w-full bg-[#F4F7FA] py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column: Image (Raw display adhering strictly to no-border/shadow/radius rule for content images) */}
            <div className="flex w-full flex-col items-center lg:items-start">
              <div className="w-full max-w-[540px]">
                <div className="relative aspect-[540/380] w-full">
                  <Image
                    src="/contact/6.png"
                    alt="Coverage qualifications and safe recovery"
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
                Coverage qualifications &amp; safe recovery
              </h3>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Honest service scope:
                </strong>{" "}
                Support hours, coverage regions, severity definitions and
                response commitments are published only when backed by an
                approved agreement and verified operational capacity.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Resilient delivery:
                </strong>{" "}
                Network timeouts report an uncertain delivery state with
                idempotency protection to prevent duplicate cases. Failed
                requests never display a fake ticket number or silently divert
                to sales.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Privacy-safe telemetry:
                </strong>{" "}
                Analytics record only coarse route and state events—never email
                addresses, case subjects, descriptions, tenant IDs or attachment
                names.
              </p>

              <div className="mt-8">
                <Link
                  href="/trust-center"
                  className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-6 py-3 text-[16px] font-semibold leading-[25.6px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                >
                  Visit Trust Center
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Subsection: Common Questions About Contact Support */}
      <section className="w-full bg-white py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <h2 className="text-left text-2xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-3xl">
            Common questions about Contact Support
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {contactSupportFaqs.map((faq) => (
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
