"use client";

import Image from "next/image";
import Link from "next/link";

const reportingPaths = [
  {
    title: "Potential vulnerability",
    description:
      "Review the signed Responsible Disclosure policy and authorized scope before submitting research findings.",
    ctaLabel: "Responsible Disclosure",
    href: "/responsible-disclosure",
  },
  {
    title: "Suspected security incident",
    description:
      "Use the published Security-owned reporting channel for suspected compromise or unauthorized access (conditional on verified receiver).",
    ctaLabel: "Security reporting path",
    href: "/security-reporting-path",
  },
  {
    title: "Suspicious communication",
    description:
      "Report suspected phishing or spoofed ZoikoAssure messages with redacted indicators; do not click questionable links.",
    ctaLabel: "Phishing guidance",
    href: "/phishing-guidance",
  },
  {
    title: "Product or account issue",
    description:
      "For password help, billing or ordinary product troubleshooting, use Contact Support rather than Security intake.",
    ctaLabel: "Contact Support",
    href: "/contact-support",
  },
  {
    title: "Privacy or data request",
    description:
      "Raise data-subject or personal-data inquiries through the separate Legal and Privacy approved channel.",
    ctaLabel: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    title: "Accessibility barrier",
    description:
      "Report assistive-technology or access barriers through the dedicated Accessibility Support route.",
    ctaLabel: "Accessibility Support",
    href: "/accessibility-support",
  },
];

export default function ContactReportingPathsAndEvidence() {
  return (
    <div className="w-full">
      {/* Top Subsection: Reporting Paths Grid */}
      <section className="w-full bg-[#FFFFFF] py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <h2 className="text-left text-2xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-3xl">
            Choose the appropriate reporting path
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reportingPaths.map((path) => (
              <div
                key={path.title}
                className="flex flex-col justify-between rounded-[8px] border border-[#D9E2EC] bg-white p-6 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.02)] transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <h4 className="text-[16px] font-semibold leading-[22.4px] text-[#0A2540]">
                    {path.title}
                  </h4>
                  <p className="mt-3 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                    {path.description}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href={path.href}
                    className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-4 py-2 text-[14px] font-semibold leading-[20px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                  >
                    {path.ctaLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Subsection: Safe Evidence & Conditional Intake */}
      <section className="w-full bg-white py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column: Content */}
            <div className="flex flex-col items-start">
              <h3 className="text-xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-2xl">
                Safe evidence &amp; conditional intake
              </h3>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Minimal public fields:
                </strong>{" "}
                Where a verified Security-owned intake is active, provide only
                the concern category, affected surface, a redacted plain-text
                summary and an optional reply contact. Never submit credentials,
                session tokens or bulk personal data.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Attachment restriction:
                </strong>{" "}
                File uploads are hidden by default and enabled only after
                isolated storage, magic-byte validation and malware scanning are
                verified.
              </p>

              {/* Conditional Intake Callout */}
              <div className="mt-6 border-l-[3px] border-[#F58220] pl-3.5">
                <p className="text-[12.5px] font-medium leading-[19.5px] text-[#5F6B7A]">
                  A protected reporting form is shown only after the receiving
                  channel is confirmed live. If unavailable, use the verified
                  alternative listed by the Security owner.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/trust-center-security"
                  className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-6 py-3 text-[16px] font-semibold leading-[25.6px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                >
                  Visit Trust Center Security
                </Link>
              </div>
            </div>

            {/* Right Column: Image (Raw display adhering strictly to no-border/shadow/radius rule for content images) */}
            <div className="flex w-full flex-col items-center lg:items-end">
              <div className="w-full max-w-[540px]">
                <div className="relative aspect-[540/380] w-full">
                  <Image
                    src="/contact/2.png"
                    alt="Safe evidence and conditional intake"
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
