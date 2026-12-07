import type { Metadata } from "next";
import { Hero, ReportTypeSection, FaqSection } from "@/components/trust-center-responsible-disclosure";
import SplitFeatureSection from "@/components/shared/SplitFeatureSection";

export const metadata: Metadata = {
  title: "Responsible Disclosure | ZoikoAssure Trust Center",
  description:
    "Learn how to report a potential ZoikoAssure security vulnerability safely using the current approved process.",
};

const IMG = "/trust-center-responsible-disclosure";

const lead = "font-semibold text-[#0A2540]";

const noteCase =
  "mt-6 block border-l-4 border-[#F58220] px-4 py-1 text-[13px] font-semibold leading-[1.6] text-[#334155]";

const sections: React.ComponentProps<typeof SplitFeatureSection>[] = [
  {
    id: "scope",
    blocks: [
      {
        title: "Approved scope & testing conduct",
        description: (
          <>
            <span className="block">
              <span className={lead}>Review before testing:</span> Review the current approved
              disclosure policy before any testing. A listed product name does not grant
              authorization to scan or test systems.
            </span>
            <span className="mt-4 block">
              <span className={lead}>Protect sensitive data:</span> Please do not include
              passwords, customer records, tokens, or other unnecessary sensitive data in general
              messages. Minimize and redact evidence before submission.
            </span>
            <span className={noteCase}>
              Safe-harbor language, scope hostnames and any reward terms appear only from verbatim
              Security and Legal-approved policy revisions.
            </span>
          </>
        ),
      },
    ],
    cta: { label: "Visit Trust Center Overview", href: "/trust-center/trust-center-overview" },
    image: {
      src: `${IMG}/trd2.webp`,
      alt: "Security engineer signing a document beneath a glowing approval checkmark",
    },
  },
  {
    muted: true,
    imageLeft: true,
    blocks: [
      {
        title: "Verified reporting & coordinated triage",
        description: (
          <>
            <span className="block">
              <span className={lead}>Secure intake only:</span> Report a potential vulnerability
              solely through the verified Security reporting channel when active. Never submit
              exploit payloads to sales or general contact forms.
            </span>
            <span className="mt-4 block">
              <span className={lead}>Acknowledgment &amp; stages:</span> A server-generated
              receipt is shown only after durable intake confirmation. Published triage
              stages—reception, evaluation, validation and coordination—do not imply fixed
              response SLAs.
            </span>
            <span className="mt-4 block">
              <span className={lead}>Single canonical authority:</span> Trust Center and Legal
              &amp; Procurement both resolve to one Security- and Legal-owned disclosure page with
              versioned review metadata.
            </span>
          </>
        ),
      },
    ],
    cta: { label: "Explore Security", href: "/security" },
    image: {
      src: `${IMG}/trd3.webp`,
      alt: "Security operations and legal team coordinating triage around laptops",
    },
  },
];

export default function TrustCenterResponsibleDisclosurePage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      <Hero />
      <ReportTypeSection />
      {sections.map((section) => (
        <SplitFeatureSection key={section.blocks[0].title} {...section} />
      ))}
      <FaqSection />
    </div>
  );
}
