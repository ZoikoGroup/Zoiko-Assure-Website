"use client";

import Image from "next/image";
import Link from "next/link";

const portalFaqs = [
  {
    question: "Is the Customer Portal the same as the Help Center?",
    answer:
      "No. The Help Center provides public self-service troubleshooting, whereas the Customer Portal is a separate, authenticated service workspace for verified existing customers.",
  },
  {
    question: "Can I self-register for a portal account?",
    answer:
      "No. Access is strictly invite-only and tied to verified organization membership, role assignments and contractual entitlements.",
  },
  {
    question: "How are restricted documents protected?",
    answer:
      "Every document view and download is reauthorized server-side with short-lived signed delivery links and audit logging; revoked access takes effect immediately.",
  },
  {
    question: "Does the portal replace the product assurance console?",
    answer:
      "No. The portal handles customer support cases, approved document bundles and service notices; it does not duplicate the product assurance console.",
  },
  {
    question: "Are portal pages indexed by search engines?",
    answer:
      "No. Authenticated portal routes enforce server-side authorization, private no-store caching and robots directives; no customer records are ever exposed publicly.",
  },
];

export default function PortalCaseWorkspaceAndFaqs() {
  return (
    <div className="w-full">
      {/* Top Subsection: Illustrative Support Case Workspace */}
      <section className="w-full bg-[#F4F7FA] py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column: Image (Raw display adhering strictly to no-border/shadow/radius rule for content images) */}
            <div className="flex w-full flex-col items-center lg:items-start">
              <div className="w-full max-w-[540px]">
                <div className="relative aspect-[540/380] w-full">
                  <Image
                    src="/portal/3.png"
                    alt="Illustrative support case workspace"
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
                Illustrative support case workspace
              </h3>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                Authorized customer contacts view only cases scoped to their
                organization and role. File attachments require verified
                allowlists, size limits and malware scanning before acceptance.
              </p>

              {/* Specimen Case Block */}
              <div className="mt-6 w-full rounded-[4px] border border-[#F58220]/50 bg-[#FFF9F4] p-4">
                <p className="text-[12px] font-semibold text-[#0A2540]">
                  SPECIMEN / NOT LIVE &mdash; Illustrative organization: Sample
                  Tenant
                </p>
                <ul className="mt-2 space-y-1 text-[12px] font-normal leading-[18px] text-[#5F6B7A]">
                  <li>
                    &bull;{" "}
                    <strong className="font-semibold text-[#0A2540]">
                      CASE-SAMPLE-A
                    </strong>{" "}
                    &middot; Waiting for customer &middot;{" "}
                    <em>Not a real case</em>
                  </li>
                  <li>
                    &bull;{" "}
                    <strong className="font-semibold text-[#0A2540]">
                      CASE-SAMPLE-B
                    </strong>{" "}
                    &middot; In review &middot; <em>Not a real case</em>
                  </li>
                </ul>
              </div>

              <p className="mt-6 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Truthful receipts:
                </strong>{" "}
                Case references are issued solely after committed backend
                acknowledgement. Network timeouts report an uncertain state with
                idempotent retry protection to prevent duplicate cases.
              </p>

              <div className="mt-8">
                <Link
                  href="/documentation"
                  className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-6 py-3 text-[16px] font-semibold leading-[25.6px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                >
                  Explore Documentation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Subsection: Common Questions About the Customer Portal */}
      <section className="w-full bg-white py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <h2 className="text-left text-2xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-3xl">
            Common questions about the Customer Portal
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {portalFaqs.map((faq) => (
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
