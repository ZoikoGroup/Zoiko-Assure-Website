import type { Metadata } from "next";
import { Hero, TrustTopicsSection, FaqSection } from "@/components/trust-center-trust-center-overview";
import SplitFeatureSection from "@/components/shared/SplitFeatureSection";

export const metadata: Metadata = {
  title: "Trust Center Overview | ZoikoAssure",
  description:
    "Understand how ZoikoAssure presents information about security, privacy, responsible AI, data governance, deployment and operational reliability—and what evidence each statement can support.",
};

const IMG = "/trust-center-trust-center-overview";

const lead = "font-semibold text-[#0A2540]";

const noteCase =
  "mt-6 block border-l-4 border-[#F58220] px-4 py-1 text-[13px] font-semibold leading-[1.6] text-[#334155]";

const sections: React.ComponentProps<typeof SplitFeatureSection>[] = [
  {
    id: "proof",
    muted: false,
    blocks: [
      {
        title: "Understand what a published statement can prove",
        description: (
          <>
            <span className="block">
              <span className={lead}>Four-level proof taxonomy:</span> Conceptual approach •
              Verified public statement • Restricted evidence • Contract-specific commitment.
              Conceptual descriptions are not operational evidence, and standards references are
              not certifications.
            </span>
            <span className="mt-4 block">
              <span className={lead}>Shared responsibility:</span> Accountability across
              ZoikoAssure, the customer and third parties depends on the activity, deployment
              environment and governing agreement.
            </span>
            <span className={noteCase}>
              Five due-diligence questions: What exists? What applies? Who owns it? When was it
              reviewed? What evidence supports it?
            </span>
          </>
        ),
      },
    ],
    cta: { label: "Request Authorized Evidence (Gated)", href: "/contact" },
    image: {
      src: `${IMG}/tco2.webp`,
      alt: "Reviewer annotating printed governance documents beside a laptop",
    },
  },
  {
    muted: true,
    imageLeft: true,
    blocks: [
      {
        title: "Source-to-assurance & responsible disclosure",
        description: (
          <>
            <span className="block">
              <span className={lead}>Conceptual platform model:</span>{" "}
              <em>
                Source → Applicability → Obligation → Control → Evidence → Assurance.
              </em>{" "}
              This model illustrates platform context; it does not certify passed controls or
              treat risk acceptance as proof.
            </span>
            <span className="mt-4 block">
              <span className={lead}>Suspect a vulnerability?</span> Consult the current
              Responsible Disclosure scope and use only its verified Security-owned channel. This
              overview is not an incident reporting form.
            </span>
            <span className="mt-4 block">
              <span className={lead}>Binding legal notices:</span> Privacy Policy, Terms of Use,
              Data Processing Addendum, Subprocessors and Accessibility Statement remain separately
              governed by Legal and Privacy owners.
            </span>
          </>
        ),
      },
    ],
    cta: { label: "Responsible Disclosure", href: "/legal-procurement-responsible-disclosure" },
    image: {
      src: `${IMG}/tco3.webp`,
      alt: "Executive reviewing digital checklists and documents on a tablet",
    },
  },
];

export default function TrustCenterOverviewPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      <Hero />
      <TrustTopicsSection />
      {sections.map((section) => (
        <SplitFeatureSection key={section.blocks[0].title} {...section} />
      ))}
      <FaqSection />
    </div>
  );
}
