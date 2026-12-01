"use client";

import Image from "next/image";
import Link from "next/link";

const supportRoutes = [
  {
    title: "Product & account assistance",
    description:
      "For existing customers needing operational or account help. Account-related assistance may require sign-in to confirm authorization.",
    ctaLabel: "Review intake rules",
    href: "/review-intake-rules",
  },
  {
    title: "Documentation & self-service",
    description:
      "Browse canonical public guidance on product concepts, assurance workflows and troubleshooting without signing in.",
    ctaLabel: "Explore Documentation",
    href: "/documentation",
  },
  {
    title: "Security & vulnerabilities",
    description:
      "Report suspected security incidents or vulnerabilities exclusively through the dedicated Security Contact or Responsible Disclosure route.",
    ctaLabel: "Report a security concern",
    href: "/security-contact",
  },
  {
    title: "Privacy rights requests",
    description:
      "Submit personal-data or data-subject inquiries through the separate Legal and Privacy approved channel.",
    ctaLabel: "Make a privacy request",
    href: "/privacy-request",
  },
  {
    title: "Accessibility assistance",
    description:
      "Report assistive-technology or access barriers through the dedicated public Accessibility Support route—no account required.",
    ctaLabel: "Get accessibility assistance",
    href: "/accessibility-support",
  },
  {
    title: "Sales & product evaluation",
    description:
      "For product demos, procurement or commercial inquiries, use the separate Request a Demo route rather than customer support.",
    ctaLabel: "Request a Demo",
    href: "/request-demo",
  },
];

export default function ContactSupportRoutesAndIntake() {
  return (
    <div className="w-full">
      {/* Top Subsection: Support or Specialist Routes Grid */}
      <section className="w-full bg-white py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <h2 className="text-left text-2xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-3xl">
            Select the right support or specialist route
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {supportRoutes.map((route) => (
              <div
                key={route.title}
                className="flex flex-col justify-between rounded-[8px] border border-[#D9E2EC] bg-white p-6 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.02)] transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <h4 className="text-[16px] font-semibold leading-[22.4px] text-[#0A2540]">
                    {route.title}
                  </h4>
                  <p className="mt-3 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                    {route.description}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href={route.href}
                    className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-4 py-2 text-[14px] font-semibold leading-[20px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                  >
                    {route.ctaLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Subsection: Conditional Intake & Tenant Boundaries */}
      <section className="w-full bg-white py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column: Content */}
            <div className="flex flex-col items-start">
              <h3 className="text-xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-2xl">
                Conditional intake &amp; tenant boundaries
              </h3>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Routing-first triage:
                </strong>{" "}
                When online support intake is active, visitors first select an
                approved issue category, relationship and service impact.
                Security, privacy and accessibility concerns redirect before any
                free-text entry.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Server-enforced authorization:
                </strong>{" "}
                Account-specific requests validate identity, role and tenant
                scope server-side. File uploads remain disabled by default until
                antivirus scanning, size/type limits and retention controls are
                approved.
              </p>

              {/* Conditional Intake Callout */}
              <div className="mt-6 border-l-[3px] border-[#F58220] pl-3.5">
                <p className="text-[12.5px] font-medium leading-[19.5px] text-[#5F6B7A]">
                  Online support requests are not available through this page
                  yet. A confirmed case reference is displayed only after
                  backend receipt is verified.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/documentation"
                  className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-6 py-3 text-[16px] font-semibold leading-[25.6px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                >
                  Explore Documentation
                </Link>
              </div>
            </div>

            {/* Right Column: Image (Raw display adhering strictly to no-border/shadow/radius rule for content images) */}
            <div className="flex w-full flex-col items-center lg:items-end">
              <div className="w-full max-w-[540px]">
                <div className="relative aspect-[540/380] w-full">
                  <Image
                    src="/contact/5.png"
                    alt="Conditional intake and tenant boundaries"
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
