import Link from "next/link";

const topics = [
  {
    title: "Security",
    description:
      "Examine identity, access, data safeguards, secure engineering and incident governance.",
    cta: { label: "Explore Security", href: "/security" },
  },
  {
    title: "Privacy",
    description:
      "Understand processing responsibilities, purposes, notices and request paths. Binding terms live in separate legal notices.",
    cta: { label: "Review Privacy", href: "/trust-center/privacy" },
  },
  {
    title: "Responsible AI",
    description:
      "Source grounding, evaluation, human oversight and change review. AI outputs never replace accountable human decisions.",
    cta: { label: "Review Responsible AI", href: "/trust-center/responsible-ai" },
  },
  {
    title: "Data Governance",
    description:
      "Classification, provenance, permitted use and accountable data lifecycle stewardship.",
    cta: { label: "Explore Data Governance", href: "/trust-center/data-governance" },
  },
  {
    title: "Deployment & Residency",
    description:
      "Assess supported deployment models, location scope and cross-border transfer questions against governing contracts.",
    cta: { label: "Explore Deployment", href: "/trust-center/deployment-residency" },
  },
  {
    title: "Reliability",
    description:
      "Assess continuity, operational responsibility and scoped commitments. Actual SLAs depend on signed agreements.",
    cta: { label: "Explore Reliability", href: "/trust-center/reliability" },
  },
];

export default function TrustTopicsSection() {
  return (
    <section id="topics" className="w-full scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
        <h2 className="max-w-[800px] text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-[26px] lg:text-[28px] lg:leading-[1.25]">
          Explore the questions behind enterprise trust
        </h2>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <div
              key={topic.title}
              className="flex flex-col items-start rounded-lg border border-[#E2E8F0] border-t-4 border-t-[#E2E8F0] bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,0.04)] transition-shadow duration-200 hover:shadow-md"
            >
              <h3 className="text-[15px] font-semibold leading-snug text-[#0A2540]">
                {topic.title}
              </h3>
              <p className="mt-4 flex-1 text-[13.5px] font-normal leading-[1.6] text-[#6B7280]">
                {topic.description}
              </p>
              <Link
                href={topic.cta.href}
                className="mt-6 inline-flex items-center justify-center rounded-[4px] border border-[#F58220] bg-transparent px-5 py-2.5 text-[14px] font-semibold text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/5"
              >
                {topic.cta.label}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
