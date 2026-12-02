import Link from "next/link";

const reportTypes = [
  {
    title: "Potential security vulnerability",
    description:
      "Review the current approved scope and testing conduct before using the verified Security reporting channel.",
    cta: { label: "Review disclosure policy", href: "/legal-procurement-responsible-disclosure" },
  },
  {
    title: "Privacy / data request",
    description:
      "Route personal-data or data-subject rights requests to the separate Privacy channel rather than a vulnerability report.",
    cta: { label: "Privacy Policy", href: "/legal-procurement-privacy-policy" },
  },
  {
    title: "Account / support issue",
    description:
      "For tenant configuration, access or product troubleshooting, use authenticated customer support channels.",
    cta: { label: "Contact Support", href: "/support/contact" },
  },
  {
    title: "Service issue",
    description:
      "Report operational interruptions through verified service-status or support routes rather than security disclosure.",
    cta: { label: "Help Center", href: "/support/help-center" },
  },
];

export default function ReportTypeSection() {
  return (
    <section id="report-type" className="w-full scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
        <h2 className="max-w-[800px] text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-[26px] lg:text-[28px] lg:leading-[1.25]">
          What would you like to report?
        </h2>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reportTypes.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-start rounded-lg border border-[#E2E8F0] border-t-4 border-t-[#E2E8F0] bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,0.04)] transition-shadow duration-200 hover:shadow-md"
            >
              <h3 className="text-[15px] font-semibold leading-snug text-[#0A2540]">
                {item.title}
              </h3>
              <p className="mt-4 flex-1 text-[13.5px] font-normal leading-[1.6] text-[#6B7280]">
                {item.description}
              </p>
              <Link
                href={item.cta.href}
                className="mt-6 inline-flex items-center justify-center rounded-[4px] border border-[#F58220] bg-transparent px-5 py-2.5 text-[14px] font-semibold text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/5"
              >
                {item.cta.label}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
