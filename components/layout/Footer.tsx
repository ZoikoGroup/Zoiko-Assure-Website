"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ZOIKO_TECH_URL } from "@/components/company-zoiko-tech/links";

type FooterItem = {
  label: string;
  href: string;
};

type FooterColumnProps = {
  title: string;
  items: FooterItem[];
};

/* =========================================================
   FOOTER DATA
========================================================= */

const platformItems: FooterItem[] = [
  {
    label: "Platform Overview",
    href: "/platform",
  },
  {
    label: "Applicability Engine",
    href: "/platform/applicability-engine",
  },
  {
    label: "Obligation & Control Mapping",
    href: "/platform/obligation-control-mapping",
  },
  {
    label: "Continuous Assurance",
    href: "/platform/continuous-assurance",
  },
  {
    label: "Evidence & Provenance",
    href: "/platform/evidence-provenance",
  },
  {
    label: "Governed AI",
    href: "/platform/governed-ai",
  },
  {
    label: "Integrations",
    href: "/integrations",
  },
  {
    label: "How ZoikoAssure Works →",
    href: "/how-zoikoassure-works",
  },
];

const assuranceItems: FooterItem[] = [
  {
    label: "Regulatory Applicability",
    href: "/assurance/regulatory-applicability",
  },
  {
    label: "Obligation Management",
    href: "/assurance/obligation-management",
  },
  {
    label: "Control Management",
    href: "/assurance/control-management",
  },
  {
    label: "Evidence Management",
    href: "/assurance/evidence-management",
  },
  {
    label: "Evidence Provenance",
    href: "/assurance/evidence-provenance",
  },
  {
    label: "Assurance Monitoring",
    href: "/assurance/assurance-monitoring",
  },
  {
    label: "Exceptions & Risk Acceptance",
    href: "/assurance/exceptions-risk-acceptance",
  },
  {
    label: "Audit Readiness",
    href: "/assurance/audit-readiness",
  },
];

const solutionsItems: FooterItem[] = [
  {
    label: "Regulatory Change",
    href: "/regulatory-change",
  },
  {
    label: "New Market & Jurisdiction",
    href: "/new-market-jurisdiction",
  },
  {
    label: "AI Governance",
    href: "/ai-governance",
  },
  {
    label: "Regulatory Examination",
    href: "/regulatory-examination",
  },
  {
    label: "M&A & Transformation",
    href: "/transformation",
  },
  {
    label: "Continuous Compliance",
    href: "/solutions/continuous-compliance",
  },
  {
    label: "View All Solutions →",
    href: "/solutions",
  },
];

const roleItems: FooterItem[] = [
  {
    label: "Chief Risk Officer",
    href: "/roles/chief-risk-officer",
  },
  {
    label: "General Counsel",
    href: "/general-counsel",
  },
  {
    label: "Chief Compliance Officer",
    href: "/chief-compliance-officer",
  },
  {
    label: "CFO",
    href: "/roles/cfo",
  },
  {
    label: "Audit & Risk Committee",
    href: "/roles/audit-risk-committee",
  },
  {
    label: "Internal Audit",
    href: "/internal-audit",
  },
  {
    label: "Compliance Operations",
    href: "/roles/compliance-operations",
  },
  {
    label: "Risk & Governance Teams",
    href: "/risk-governance-teams",
  },
];

const regulatoryIntelligenceItems: FooterItem[] = [
  {
    label: "Regulatory Changes",
    href: "/regulatory-changes",
  },
  {
    label: "Obligations",
    href: "/footer-obligations",
  },
  {
    label: "Enforcement & Guidance",
    href: "/enforcement-guidance",
  },
  {
    label: "Regulatory Sources",
    href: "/footer-regulatory-sources",
  },
  {
    label: "Regulatory Library",
    href: "/footer-regulatory-library",
  },
  {
    label: "Methodology",
    href: "/footer-methodology",
  },
  {
    label: "Explore Regulatory Intelligence →",
    href: "/footer-explore-regulatory-intelligence",
  },
];

const jurisdictionItems: FooterItem[] = [
  {
    label: "United States",
    href: "/jurisdictions/united-states",
  },
  {
    label: "European Union",
    href: "/jurisdictions/european-union",
  },
  {
    label: "United Kingdom",
    href: "/jurisdictions/united-kingdom",
  },
  {
    label: "Canada",
    href: "/jurisdictions/canada",
  },
  {
    label: "Australia",
    href: "/jurisdictions/australia",
  },
  {
    label: "Singapore",
    href: "/jurisdictions/singapore",
  },
  {
    label: "Middle East",
    href: "/jurisdictions/middle-east",
  },
  {
    label: "Explore All Jurisdictions →",
    href: "/jurisdictions/explore-all-jurisdictions",
  },
];

const frameworkItems: FooterItem[] = [
  {
    label: "AI Governance",
    href: "/frameworks-ai-governance",
  },
  {
    label: "Data Protection",
    href: "/frameworks-data-protection",
  },
  {
    label: "Cybersecurity",
    href: "/cybersecurity-frameworks",
  },
  {
    label: "Operational Resilience",
    href: "/frameworks-operational-resilience",
  },
  {
    label: "Financial Regulation",
    href: "/frameworks-financial-regulation",
  },
  {
    label: "Enterprise Risk",
    href: "/frameworks-enterprise-risk",
  },
  {
    label: "Compliance Management",
    href: "/compliance-management",
  },
  {
    label: "View All Frameworks →",
    href: "/frameworks-view-all-frameworks",
  },
];

const trustCenterItems: FooterItem[] = [
  {
    label: "Trust Center Overview",
    href: "/trust-center/trust-center-overview",
  },
  {
    label: "Security",
    href: "/security",
  },
  {
    label: "Privacy",
    href: "/privacy-notice",
  },
  {
    label: "Accessibility",
    href: "/trust-center/accessibility",
  },
  {
    label: "Deployment & Residency",
    href: "/trust-center/deployment-residency",
  },
  {
    label: "Reliability",
    href: "/trust-center/reliability",
  },
  {
    label: "Responsible Disclosure",
    href: "/trust-center/responsible-disclosure",
  },
];

const aiGovernanceItems: FooterItem[] = [
  {
    label: "Responsible AI",
    href: "/ai-governance/responsible-ai",
  },
  {
    label: "Governed AI",
    href: "/ai-data-governance-governed-ai",
  },
  {
    label: "AI Decision Provenance",
    href: "/ai-data-governance-ai-decision-provenance",
  },
  {
    label: "Human Oversight",
    href: "/ai-data-governance-human-oversight",
  },
  {
    label: "Data Governance",
    href: "/ai-governance/data-governance",
  },
  {
    label: "Data Residency",
    href: "/ai-governance/data-residency",
  },
  {
    label: "AI Governance Methodology",
    href: "/ai-data-governance-ai-governance-methodology",
  },
];

const resourcesItems: FooterItem[] = [
  {
    label: "Regulatory Guides",
    href: "/resources/regulatory-guides",
  },
  {
    label: "Framework Guides",
    href: "/resources/framework-guides",
  },
  {
    label: "Regulatory Glossary",
    href: "/resources/regulatory-glossary",
  },
  {
    label: "Executive Briefings",
    href: "/resources/executive-briefings",
  },
  {
    label: "Insights",
    href: "/resources/insights",
  },
  {
    label: "Research",
    href: "/resources/research",
  },
  {
    label: "FAQs",
    href: "/resources/faqs",
  },
  {
    label: "Documentation",
    href: "/documentation",
  },
  {
    label: "Explore Resources →",
    href: "/explore-resources",
  },
];

const developerItems: FooterItem[] = [
  {
    label: "Integrations",
    href: "/integrations",
  },
  {
    label: "Integration Directory",
    href: "/integrations/directory",
  },
  {
    label: "Developer Documentation",
    href: "/developer-documentation-developer-documentation",
  },
  {
    label: "API Documentation",
    href: "/developers/api",
  },
  {
    label: "Webhooks",
    href: "/developers/webhooks",
  },
  {
    label: "Integration Security",
    href: "/developer-documentation-integration-security",
  },
];

const companyItems: FooterItem[] = [
  {
    label: "About ZoikoAssure",
    href: "/about-us",
  },
  {
    label: "Leadership",
    href: "/company/leadership",
  },
  {
    label: "Press & Media",
    href: "/company/press-media",
  },
  {
    label: "Careers",
    href: "/company/careers",
  },
  {
    label: "Contact",
    href: "/contact",
  },
  {
    label: "Zoiko Tech",
    href: "/company-zoiko-tech",
  },
  {
    label: "ZoikoAssure",
    href: "/",
  },
  {
    label: "Zoiko Group",
    href: "/company/zoiko-group",
  },
];

const supportItems: FooterItem[] = [
  {
    label: "Help Center",
    href: "/support/help-center",
  },
  {
    label: "Documentation",
    href: "/documentation",
  },
  {
    label: "Contact Support",
    href: "/contact-support",
  },
  {
    label: "Accessibility Support",
    href: "/support/accessibility",
  },
  {
    label: "Security Contact",
    href: "/security-contact",
  },
  {
    label: "Customer Portal",
    href: "/customer-portal",
  },
];

const legalItems: FooterItem[] = [
  {
    label: "Privacy Policy",
    href: "/legal-procurement-privacy-policy",
  },
  {
    label: "Terms of Use",
    href: "/legal-procurement-terms-of-use",
  },
  {
    label: "Cookie Policy",
    href: "/cookie-notice",
  },
  {
    label: "Cookie Settings",
    href: "/legal-procurement-cookie-settings",
  },
  {
    label: "Acceptable Use Policy",
    href: "/legal-procurement-acceptable-use-policy",
  },
  {
    label: "Data Processing Addendum",
    href: "/legal-procurement-data-processing-addendum",
  },
  {
    label: "Subprocessors",
    href: "/legal-procurement-subprocessors",
  },
  {
    label: "Responsible Disclosure",
    href: "/legal-procurement-responsible-disclosure",
  },
  {
    label: "Accessibility Statement",
    href: "/legal-procurement-accessibility-statement",
  },
  {
    label: "Legal Notices",
    href: "/legal-procurement-legal-notices",
  },
  {
    label: "Modern Slavery Statement",
    href: "/modern-slavery-statement",
  },
];

/* =========================================================
   SOCIAL ICONS
========================================================= */

function LinkedInIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6.94 8.5H3.27V20.73H6.94V8.5ZM5.1 3.27C3.93 3.27 3 4.2 3 5.37C3 6.54 3.93 7.47 5.1 7.47C6.27 7.47 7.2 6.54 7.2 5.37C7.2 4.2 6.27 3.27 5.1 3.27ZM20.73 13.72C20.73 10.04 18.77 8.3 16.16 8.3C14.05 8.3 13.1 9.46 12.57 10.27V8.5H8.9V20.73H12.57V14.67C12.57 13.07 12.87 11.52 14.77 11.52C16.65 11.52 16.67 13.34 16.67 14.77V20.73H20.34L20.73 13.72Z"
        fill="currentColor"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18.244 2.25H21.5L14.387 10.38L22.75 21.75H16.205L11.079 14.933L5.219 21.75H1.96L9.57 13.05L1.55 2.25H8.258L12.891 8.476L18.244 2.25ZM17.101 19.75H18.905L7.283 4.145H5.347L17.101 19.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M23.5 6.5C23.25 5.5 22.46 4.71 21.46 4.46C19.65 4 12 4 12 4C12 4 4.35 4 2.54 4.46C1.54 4.71 0.75 5.5 0.5 6.5C0 8.31 0 12 0 12C0 12 0 15.69 0.5 17.5C0.75 18.5 1.54 19.29 2.54 19.54C4.35 20 12 20 12 20C12 20 19.65 20 21.46 19.54C22.46 19.29 23.25 18.5 23.5 17.5C24 15.69 24 12 24 12C24 12 24 8.31 23.5 6.5ZM9.6 15.43V8.57L15.84 12L9.6 15.43Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3.25"
        y="3.25"
        width="17.5"
        height="17.5"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.7"
      />

      <circle
        cx="12"
        cy="12"
        r="4.1"
        stroke="currentColor"
        strokeWidth="1.7"
      />

      <circle
        cx="17.6"
        cy="6.6"
        r="1"
        fill="currentColor"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M13.5 21V13.1H16.15L16.55 10H13.5V8.02C13.5 7.12 13.93 6.25 15.3 6.25H16.67V3.52C16.67 3.52 15.43 3.3 14.25 3.3C11.78 3.3 10.17 4.8 10.17 7.52V10H7.5V13.1H10.17V21H13.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* =========================================================
   FOOTER COLUMN
========================================================= */

function FooterColumn({
  title,
  items,
}: FooterColumnProps) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <h3 className="h-10 text-xs font-semibold leading-5 text-white">
        {title}
      </h3>

      <div className="flex flex-col gap-2.5">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="text-sm font-normal leading-5 text-slate-300 transition-colors duration-200 hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   SOCIAL BUTTON
========================================================= */

function SocialIcon({
  children,
  label,
  href,
}: {
  children: React.ReactNode;
  label: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B3158] text-white transition-colors duration-200 hover:bg-[#123D68]"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   FOOTER
========================================================= */

type FooterProps = {
  customTitle?: React.ReactNode;
  customDescription?: React.ReactNode;
  hideCta?: boolean;
};

export default function Footer({ customTitle, customDescription, hideCta }: FooterProps = {}) {
  const pathname = usePathname();

  const isExecutiveBriefings =
    pathname?.includes("executive-briefings") ||
    pathname?.includes("executive%20briefings") ||
    pathname?.includes("executive briefings") ||
    pathname?.includes("executive_briefings") ||
    pathname?.includes("executive-briefing");

  const isFrameworkGuides =
    pathname?.includes("framework-guides") ||
    pathname?.includes("framework%20guides") ||
    pathname?.includes("framework guides");

  const shouldHideCta = Boolean(hideCta || isExecutiveBriefings || isFrameworkGuides);

  let ctaTitle: React.ReactNode = customTitle || (
    <>
      <span className="sm:whitespace-nowrap">Make Compliance Defensible Before You</span>
      <br />
      Need to Defend It.
    </>
  );

  let ctaDescription: React.ReactNode = customDescription || (
    <>
      See how ZoikoAssure connects regulatory intelligence, applicability, controls, evidence and<br className="hidden sm:inline" /> continuous assurance across jurisdictions.
    </>
  );

  const bandWithOverlay: React.CSSProperties = {
    backgroundColor: "#071C33",
    backgroundImage:
      "linear-gradient(rgba(7,28,51,0.62), rgba(7,28,51,0.62)), url('/images/jurisdictions/conversion-band-bg.webp')",
    backgroundSize: "auto, auto 100%",
    backgroundPosition: "center, center",
    backgroundRepeat: "no-repeat, no-repeat",
  };

  let ctaBackground: React.CSSProperties = {
    backgroundImage: "url('/footer/bg1.png')",
  };

  let ctaPrimaryButton: { label: string; href: string; external?: boolean } = {
    label: "Request a Demo",
    href: "/request-demo",
  };
  /** `print: true` renders a button that opens the browser print dialog instead of a link. */
  let ctaSecondaryButton: { label: string; href: string; print?: boolean } | null = {
    label: "Assess Your Regulatory Exposure",
    href: "/regulatory-exposure",
  };
  /** Optional extra outlined button shown after the secondary button. */
  let ctaTertiaryButton: { label: string; href: string } | null = null;
  let ctaLink: { label: string; href: string } | null = {
    label: "Visit the Trust Center →",
    href: "/trust-center",
  };
  /** Compact right-hand action group with the text link centred and underlined below. */
  let ctaCompactActions = false;

  if (!customTitle && (pathname?.includes("framework-guide") || pathname?.includes("framework_guide") || pathname?.includes("framework guide") || pathname?.includes("framework%20guide"))) {
    ctaTitle = <>Explore How Framework Questions Become Governed Assurance.</>;
    ctaDescription = (
      <>
        Continue the enterprise evaluation without coercive conversion. Request a Demo to see how ZoikoAssure operationalizes framework adoption.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage:
        "linear-gradient(rgba(7,28,51,0.62), rgba(7,28,51,0.62)), url('/framework-guides/conversion-bg.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaLink = null;
  } else if (!customTitle && pathname?.includes("audit-readiness")) {
    ctaTitle = <>Make the evidence trail easier to review.</>;
    ctaDescription = (
      <>
        Use the canonical demo form to discuss your specific scope and audit
        preparation requirements with our enterprise team.
      </>
    );
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.includes("evidence-management")) {
    ctaTitle = <>Make Evidence Readiness an Accountable Process.</>;
    ctaDescription = (
      <>
        Evaluate how governed control ownership, operating expectations, review
        workflows and evidence lineage could fit your organization’s
        requirements.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/evidence-management/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/footer-obligations")) {
    ctaTitle = <>Make Obligations Defensible Before Scrutiny</>;
    ctaDescription = null;
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/footer-obligations/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/footer-explore-regulatory-intelligence")) {
    ctaTitle = <>Explore defensible regulatory assurance for your organization.</>;
    ctaDescription = (
      <>
        ZoikoAssure provides technology and regulatory intelligence to support
        compliance and assurance processes. Outputs do not constitute legal
        advice or an independent determination of regulatory compliance.
        Organizations remain responsible for their obligations, controls,
        professional advice and decisions.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/footer-explore-regulatory-intelligence/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/footer-regulatory-library")) {
    ctaTitle = (
      <>
        See how source-linked regulatory intelligence can inform governed
        compliance workflows.
      </>
    );
    ctaDescription = (
      <>
        ZoikoAssure provides technology and regulatory intelligence to support
        compliance and assurance processes. Platform outputs do not constitute
        legal advice or an independent determination of regulatory compliance.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/footer-regulatory-library/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/regulatory-library")) {
    ctaTitle = (
      <>Connect what the regulation says to what your organization can prove.</>
    );
    ctaDescription = (
      <>
        See how ZoikoAssure connects reviewed regulatory sources to contextual
        applicability, obligations, controls, evidence and defensible
        assurance—while preserving accountable review.
      </>
    );
    ctaBackground = bandWithOverlay;
  } else if (!customTitle && pathname?.includes("internal-audit")) {
    ctaTitle = <>Make Evidence Readiness Visible Before Review Begins.</>;
    ctaDescription = (
      <>
        See how the ZoikoAssure assurance chain may support your team’s
        evidence and regulatory governance questions.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/internal-audit/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.includes("risk-governance-teams")) {
    ctaTitle = <>Bring Obligation-to-Proof Into Your Compliance Program.</>;
    ctaDescription = (
      <>
        See how ZoikoAssure connects regulatory context, operational ownership,
        evidence and human review across the assurance lifecycle.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/risk-governance-teams/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.includes("footer-regulatory-applicability")) {
    ctaTitle = <>Turn Applicable Requirements Into Governed Work.</>;
    ctaDescription = (
      <>
        Explore how source-grounded applicability decisions can inform
        obligation ownership, controls and evidence requirements, with clear
        review and approval boundaries.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/footer-regulatory-applicability/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = {
      label: "Explore Applicability Engine",
      href: "/platform/applicability-engine",
    };
    ctaLink = null;
  } else if (!customTitle && pathname?.includes("how-zoikoassure-works")) {
    ctaTitle = <>See How the Assurance Chain Fits Your Organization.</>;
    ctaDescription = (
      <>
        Evaluate how source-grounded intelligence and accountable review
        connect to operational assurance securely and transparently.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/how-zoikoAssure-works/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = {
      label: "Explore Platform Overview",
      href: "/platform",
    };
    ctaLink = null;
  } else if (!customTitle && pathname?.includes("regulatory-examination")) {
    ctaTitle = (
      <>
        Prepare your examination response with
        <br className="hidden sm:inline" /> greater traceability.
      </>
    );
    ctaDescription = (
      <>
        See how authoritative sources, scoped controls, evidence records and accountable review can
        <br className="hidden lg:inline" /> be connected for your organization.
      </>
    );
  } else if (!customTitle && pathname?.startsWith("/obligations")) {
    ctaTitle = <>Connect regulatory requirements to accountable assurance.</>;
    ctaDescription = (
      <>
        See how ZoikoAssure can connect source-grounded obligations with
        contextual applicability, governed controls and evidence—where the
        capabilities are implemented and available.
      </>
    );
    ctaBackground = bandWithOverlay;
  } else if (!customTitle && pathname?.startsWith("/jurisdictions/united-states")) {
    ctaTitle = <>Evaluate U.S. regulatory intelligence with your team.</>;
    ctaDescription = (
      <>
        See how source context, obligation mapping and evidence governance could
        support your operating model, subject to confirmed product capabilities.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/footer-united-states-regulatory-exposure/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/jurisdictions/canada")) {
    ctaTitle = <>Make Canadian regulatory exposure more traceable.</>;
    ctaDescription = (
      <>
        Explore how ZoikoAssure is designed to connect sourced requirements with
        accountable review and governed evidence.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/canada/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/jurisdictions/united-kingdom")) {
    ctaTitle = <>Evaluate UK regulatory exposure with a governed method.</>;
    ctaDescription = (
      <>
        Review scope, sources, application, obligation lineage and evidence
        expectations in a Product-led conversation.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/jurisdictions-united-kingdom-regulatory-exposure/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/jurisdictions/singapore")) {
    ctaTitle = (
      <>
        See how a source-grounded review can connect regulatory change to
        accountable controls and evidence.
      </>
    );
    ctaDescription = (
      <>
        Talk through your jurisdictions, regulated activities and evidence needs
        with the ZoikoAssure team. Platform capabilities and jurisdiction
        availability are confirmed during evaluation.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/jurisdictions-singapore-regulatory-exposure/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/jurisdictions")) {
    ctaTitle = (
      <>
        Understand the regulatory landscape. Examine what applies to your
        organization.
      </>
    );
    ctaDescription = (
      <>
        Explore verified geographic sources, then evaluate obligations, controls
        and evidence with accountable review.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage:
        "linear-gradient(rgba(7,28,51,0.62), rgba(7,28,51,0.62)), url('/images/jurisdictions/conversion-band-bg.webp')",
      backgroundSize: "auto, auto 100%",
      backgroundPosition: "center, center",
      backgroundRepeat: "no-repeat, no-repeat",
    };
  } else if (!customTitle && pathname?.startsWith("/regulatory-sources")) {
    ctaTitle = (
      <>Connect regulatory intelligence to defensible operational decisions.</>
    );
    ctaDescription = (
      <>
        See how source-backed supervisory developments can inform contextual
        applicability, obligations, controls and evidence governance—without
        removing accountable human review.
      </>
    );
    ctaBackground = bandWithOverlay;
  } else if (!customTitle && pathname?.startsWith("/frameworks-view-all-frameworks")) {
    ctaTitle = <>Discuss your governance and compliance priorities.</>;
    ctaDescription = (
      <>
        ZoikoAssure supports regulatory intelligence and assurance processes.
        Platform outputs are not legal advice or an independent determination
        of compliance.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/frameworks-view-all-frameworks/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/ai-data-governance-ai-decision-provenance")) {
    ctaTitle = <>Make AI-assisted compliance decisions reviewable.</>;
    ctaDescription = (
      <>
        ZoikoAssure supports governed workflows; platform outputs are not legal advice or
        independent determinations of compliance. Frameworks and laws do different jobs.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/ai-data-governance-ai-decision-provenance/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (
    !customTitle &&
    (pathname?.startsWith("/company-zoiko-tech") || pathname?.startsWith("/company/zoiko-tech"))
  ) {
    ctaTitle = <>The Technology Company Behind ZoikoAssure</>;
    ctaDescription = null;
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/company-zoiko-tech/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = { label: "Explore Zoiko Tech", href: ZOIKO_TECH_URL, external: true };
    ctaSecondaryButton = { label: "About ZoikoAssure", href: "/about-zoiko-assure" };
    ctaLink = { label: "Visit the Trust Center", href: "/trust-center" };
    ctaCompactActions = true;
  } else if (
    !customTitle &&
    pathname?.startsWith("/developer-documentation-developer-documentation")
  ) {
    ctaTitle = <>Related guidance / technical references</>;
    ctaDescription = (
      <>
        API and Webhooks links only when separately verified. Submit authorized minimal feedback;
        receipt only after acceptance.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/developer-documentation-developer-documentation/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = { label: "Integrations", href: "/integrations" };
    ctaSecondaryButton = { label: "Directory", href: "/integrations/directory" };
    ctaLink = null;
    ctaCompactActions = true;
  } else if (
    !customTitle &&
    pathname?.startsWith("/developer-documentation-integration-security")
  ) {
    ctaTitle = <>Request integration security information</>;
    ctaDescription = (
      <>
        Request applicable security information through an authorized review channel, when
        available. Restricted procurement evidence and private tenant permission controls require
        separate authentication and entitlement.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/developer-documentation-integration-security/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = { label: "Request Security Information (Gated)", href: "/contact" };
    ctaSecondaryButton = { label: "Visit Trust Center", href: "/trust-center" };
    ctaLink = null;
    ctaCompactActions = true;
  } else if (!customTitle && pathname?.startsWith("/trust-center/responsible-disclosure")) {
    ctaTitle = <>Explore adjacent trust &amp; policy destinations</>;
    ctaDescription = (
      <>Return to the Trust Center Overview or review our Security and Privacy documentation.</>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/trust-center-responsible-disclosure/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = {
      label: "Trust Center Overview",
      href: "/trust-center/trust-center-overview",
    };
    ctaSecondaryButton = { label: "Explore Security", href: "/security" };
    ctaTertiaryButton = { label: "Review Privacy", href: "/trust-center/privacy" };
    ctaLink = null;
    ctaCompactActions = true;
  } else if (
    !customTitle &&
    (pathname === "/trust-center" || pathname?.startsWith("/trust-center/trust-center-overview"))
  ) {
    ctaTitle = <>Need documentation for enterprise review?</>;
    ctaDescription = (
      <>
        Evaluate ZoikoAssure with context, evidence and accountable human review. Request
        authorized materials through an approved process when available.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/trust-center-trust-center-overview/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = { label: "Explore Security", href: "/security" };
    ctaSecondaryButton = { label: "Read Privacy", href: "/trust-center/privacy" };
    ctaTertiaryButton = { label: "Review Responsible AI", href: "/trust-center/responsible-ai" };
    ctaLink = null;
    ctaCompactActions = true;
  } else if (!customTitle && pathname?.startsWith("/legal-procurement-responsible-disclosure")) {
    ctaTitle = <>Report suspected security issues through an approved channel.</>;
    ctaDescription = (
      <>
        Owner-gated public copy; same canonical link from Trust Center and Legal &amp; Procurement
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/legal-procurement-responsible-disclosure/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = {
      label: "Report a Security Issue (when verified)",
      href: "/legal-procurement-responsible-disclosure#report",
    };
    ctaSecondaryButton = { label: "Privacy Policy", href: "/legal-procurement-privacy-policy" };
    ctaLink = null;
    ctaCompactActions = true;
  } else if (!customTitle && pathname?.startsWith("/legal-procurement-subprocessors")) {
    ctaTitle = <>Access approved agreements</>;
    ctaDescription = (
      <>
        This page is informational and does not amend any signed data processing agreement.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/legal-procurement-subprocessors/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = {
      label: "View Data Processing Addendum",
      href: "/legal-procurement-data-processing-addendum",
    };
    ctaSecondaryButton = { label: "Privacy Policy", href: "/legal-procurement-privacy-policy" };
    ctaLink = null;
    ctaCompactActions = true;
  } else if (
    !customTitle &&
    (pathname?.startsWith("/legal-procurement-terms-of-use") ||
      pathname?.startsWith("/legal-procurement-cookie-settings") ||
      pathname?.startsWith("/legal-procurement-acceptable-use-policy"))
  ) {
    const bandImage = pathname.includes("cookie-settings")
      ? "/legal-procurement-cookie-settings/conversion-band.webp"
      : pathname.includes("acceptable-use-policy")
        ? "/legal-procurement-acceptable-use-policy/conversion-band.webp"
        : "/legal-procurement-terms-of-use/conversion-band.webp";
    ctaTitle = <>Review Cookie Settings</>;
    ctaDescription = (
      <>
        This notice does not collect personal data itself; controls must match actual execution.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: `url('${bandImage}')`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = {
      label: "Review Cookie Settings",
      href: "/legal-procurement-cookie-settings",
    };
    ctaSecondaryButton = { label: "Privacy Policy", href: "/legal-procurement-privacy-policy" };
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/legal-procurement-privacy-policy")) {
    ctaTitle = <>Review Cookie Settings</>;
    ctaDescription = (
      <>
        ZoikoAssure provides technology and regulatory intelligence to support compliance and
        assurance processes. Platform outputs, including AI-assisted outputs and Regulatory
        Exposure Profiles, do not constitute legal advice or an independent determination of
        regulatory compliance. Organizations remain responsible for their regulatory obligations,
        decisions, controls and professional advice.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/legal-procurement-privacy-policy/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = {
      label: "Review Cookie Settings",
      href: "/legal-procurement-cookie-settings",
    };
    ctaSecondaryButton = { label: "Terms of Use", href: "/legal-procurement-terms-of-use" };
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/legal-procurement-legal-notices")) {
    ctaTitle = <>Notice updates and previous versions / alternative format</>;
    ctaDescription = (
      <>
        ZoikoAssure provides technology and regulatory intelligence to support compliance and
        assurance processes. Platform outputs, including AI-assisted outputs and Regulatory
        Exposure Profiles, do not constitute legal advice or an independent determination of
        regulatory compliance. Organizations remain responsible for their regulatory obligations,
        decisions, controls and professional advice.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/legal-procurement-legal-notices/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = { label: "Version history", href: "/contact" };
    ctaSecondaryButton = { label: "Print", href: "#", print: true };
    ctaLink = null;
  } else if (
    !customTitle &&
    pathname?.startsWith("/legal-procurement-accessibility-statement")
  ) {
    ctaTitle = <>Download / alternative format</>;
    ctaDescription = (
      <>
        This notice does not collect personal data itself; controls must match actual execution.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/legal-procurement-accessibility-statement/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = { label: "Download (if verified)", href: "/contact" };
    ctaSecondaryButton = { label: "Accessibility Support", href: "/support/accessibility" };
    ctaLink = null;
  } else if (
    !customTitle &&
    pathname?.startsWith("/legal-procurement-data-processing-addendum")
  ) {
    ctaTitle = <>Need an authorized document?</>;
    ctaDescription = (
      <>
        Contact Legal/Procurement through verified destination only. This is an annotated design;
        not a signed DPA. All legal copy is an owner-approval gate.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/legal-procurement-data-processing-addendum/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaPrimaryButton = { label: "Request a DPA copy", href: "/contact" };
    ctaSecondaryButton = { label: "Privacy Policy", href: "/legal-procurement-privacy-policy" };
    ctaTertiaryButton = { label: "Terms of Use", href: "/legal-procurement-terms-of-use" };
    ctaLink = null;
    ctaCompactActions = true;
  } else if (!customTitle && pathname?.startsWith("/ai-data-governance-governed-ai")) {
    ctaTitle = <>Keep AI-supported compliance work reviewable.</>;
    ctaDescription = (
      <>
        ZoikoAssure provides technology and regulatory intelligence to support compliance and
        assurance. Organizations remain responsible for obligations, decisions, controls and
        professional advice.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/ai-data-governance-governed-ai/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/ai-data-governance-human-oversight")) {
    ctaTitle = <>Build Human Accountability into Governed AI.</>;
    ctaDescription = (
      <>
        ZoikoAssure supports regulatory intelligence and governance processes. Platform and
        AI-assisted outputs do not constitute legal advice or an independent determination of
        regulatory compliance.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/ai-data-governance-human-oversight/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/ai-data-governance-ai-governance-methodology")) {
    ctaTitle = <>Make AI-assisted compliance decisions reviewable.</>;
    ctaDescription = (
      <>
        ZoikoAssure supports regulatory intelligence and governance processes. Platform and
        AI-assisted outputs do not constitute legal advice or an independent determination of
        regulatory compliance.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/ai-data-governance-ai-governance-methodology/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/frameworks-ai-governance")) {
    ctaTitle = <>Evaluate an evidence-led AI governance approach</>;
    ctaDescription = (
      <>
        ZoikoAssure supports regulatory intelligence and governance processes. Platform and
        AI-assisted outputs do not constitute legal advice or an independent determination of
        regulatory compliance.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/frameworks-ai-governance/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/frameworks-data-protection")) {
    ctaTitle = <>Make privacy governance explainable and evidence-ready.</>;
    ctaDescription = (
      <>
        ZoikoAssure supports regulatory intelligence and assurance processes. Outputs, including
        AI-assisted analyses, do not constitute legal advice or an independent determination of
        legal compliance.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/frameworks-data-protection/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/frameworks-enterprise-risk")) {
    ctaTitle = <>Discuss enterprise-risk governance and evidence needs with our team.</>;
    ctaDescription = (
      <>
        No affiliation with COSO, ISO or The IIA is implied. Do not submit confidential risk
        registers or board materials through this public page.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/frameworks-enterprise-risk/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/frameworks-financial-regulation")) {
    ctaTitle = <>Discuss your regulated perimeter and evidence-governance needs.</>;
    ctaDescription = <>No affiliation with regulators or standards bodies is implied.</>;
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/frameworks-financial-regulation/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/frameworks-operational-resilience")) {
    ctaTitle = <>Turn a resilience question into a governed decision.</>;
    ctaDescription = (
      <>
        See how Zoiko Assure is designed to connect source-grounded obligations,
        controls, evidence and accountable review. Available functionality
        requires validation during demonstration.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/frameworks-operational-resilience/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/footer-regulatory-sources")) {
    ctaTitle = <>Make Regulatory Intelligence Traceable</>;
    ctaDescription = (
      <>
        See how ZoikoAssure is designed to connect source context with
        applicability, obligations, controls and evidence-backed review.
      </>
    );
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage: "url('/footer-regulatory-sources/conversion-band.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
    ctaSecondaryButton = null;
    ctaLink = null;
  } else if (!customTitle && pathname?.startsWith("/regulatory-changes")) {
    ctaTitle = <>Move from a regulatory headline to an accountable next step.</>;
    ctaDescription = (
      <>
        See how verified regulatory developments can connect to contextual
        review, owned controls and evidence-backed assurance across the
        ZoikoAssure operating model.
      </>
    );
    ctaBackground = bandWithOverlay;
  } else if (!customTitle && pathname?.includes("regulatory-change")) {
    ctaTitle = (
      <>
        Know which regulatory changes need action—and what can be proven.
      </>
    );
    ctaDescription = (
      <>
        Explore how source-linked regulatory changes can be assessed against the organization’s scope, translated into owned action, and reviewed through operating evidence.
      </>
    );
  } else if (!customTitle && pathname?.includes("responsible-ai")) {
    ctaTitle = <>Final Conversion and Next Steps</>;
    ctaDescription = (
      <>
        See how accountable AI assistance fits regulatory assurance. Request a Demo to discuss your
        <br className="hidden lg:inline" /> use case, source requirements, review model and evidence expectations with the ZoikoAssure
        <br className="hidden lg:inline" /> team.
      </>
    );
    ctaSecondaryButton = {
      label: "Explore Governed AI",
      href: "/governed-ai",
    };
    ctaLink = {
      label: "Explore AI Governance",
      href: "/ai-governance",
    };
  } else if (!customTitle && pathname?.includes("reliability")) {
    ctaTitle = (
      <>
        Evaluate Reliability Against Your Actual
        <br className="hidden sm:inline" /> Operating Requirements.
      </>
    );
    ctaDescription = (
      <>
        Information is scope-dependent and reviewed before publication. Consult official notices for
        <br className="hidden lg:inline" /> governing terms.
      </>
    );
    ctaSecondaryButton = {
      label: "Explore Security",
      href: "/security",
    };
    ctaLink = {
      label: "Review Deployment & Residency",
      href: "/deployment-residency",
    };
  } else if (!customTitle && (pathname?.includes("careers") || pathname?.includes("career"))) {
    ctaTitle = (
      <>
        <span className="block sm:whitespace-nowrap">
          Explore the mission. Review approved openings
        </span>
        <span className="block">when available.</span>
      </>
    );
    ctaDescription = (
      <>
        Apply only through verified channels. Meaningful work starts with accountable systems—and honest information about the opportunity.
      </>
    );
    ctaSecondaryButton = {
      label: "Explore Our Work",
      href: "/platform",
    };
    ctaLink = null;
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage:
        "linear-gradient(rgba(7,28,51,0.62), rgba(7,28,51,0.62)), url('/images/about-zoiko-assure/conversion-band-bg.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
  } else if (
    !customTitle &&
    (pathname?.includes("contact") ||
      pathname?.includes("research-contact") ||
      decodeURIComponent(pathname || "").includes("contact"))
  ) {
    ctaTitle = <>Ready to Explore ZoikoAssure?</>;
    ctaDescription = (
      <>
        Speak with our team about regulatory intelligence, applicability and evidence-backed assurance.
      </>
    );
    ctaSecondaryButton = {
      label: "Explore the Platform",
      href: "/platform",
    };
    ctaLink = null;
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage:
        "linear-gradient(rgba(7,28,51,0.62), rgba(7,28,51,0.62)), url('/images/about-zoiko-assure/conversion-band-bg.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
  } else if (
    !customTitle &&
    (pathname?.includes("about") ||
      decodeURIComponent(pathname || "").includes("about"))
  ) {
    ctaTitle = (
      <>
        <span className="block">See how regulatory intelligence becomes</span>
        <span className="block">defensible assurance.</span>
      </>
    );
    ctaDescription = (
      <>
        Explore the platform to understand the assurance chain, or visit the Trust Center for security and procurement due diligence.
      </>
    );
    ctaSecondaryButton = {
      label: "Explore Platform",
      href: "/platform",
    };
    ctaLink = null;
    ctaBackground = {
      backgroundColor: "#071C33",
      backgroundImage:
        "linear-gradient(rgba(7,28,51,0.62), rgba(7,28,51,0.62)), url('/images/about-zoiko-assure/conversion-band-bg.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
  }


  return (
    <footer className="w-full bg-[#071C33] font-sans text-white">



      {/* ===================================================== CTA ===================================================== */}

      {!shouldHideCta && (
        <section
          className="border-b border-white/10 bg-[#071C33] bg-cover bg-center"
          style={ctaBackground}
        >
          <div
            className={`mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-8 px-6 py-12 sm:px-8 md:px-12 lg:flex-row lg:items-center lg:gap-16 lg:px-20 lg:py-14 ${
              ctaCompactActions ? "xl:pr-[159px]" : ""
            }`}
          >

            <div
              className={
                ctaCompactActions
                  ? "w-full lg:flex-1"
                  : "w-full max-w-[760px] lg:max-w-[800px] xl:max-w-[840px]"
              }
            >
              <h2
                className={`text-3xl font-semibold leading-[1.2] text-white sm:text-[34px] ${
                  ctaCompactActions ? "max-w-[600px]" : ""
                }`}
              >
                {ctaTitle}
              </h2>

              {ctaDescription && (
                <p className="mt-4 text-[15px] font-normal leading-[1.65] text-[#CFD9E4] sm:mt-5">
                  {ctaDescription}
                </p>
              )}
            </div>

            <div
              className={
                ctaCompactActions
                  ? "flex w-full flex-col items-start gap-5 sm:w-auto lg:flex-none lg:items-center"
                  : "flex w-full flex-col gap-6 lg:flex-1"
              }
            >

              <div className={`flex flex-wrap gap-3 ${ctaCompactActions ? "lg:flex-nowrap" : ""}`}>
                <Link
                  href={ctaPrimaryButton.href}
                  {...(ctaPrimaryButton.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex h-12 items-center justify-center gap-1.5 rounded-lg bg-[#D58324] px-5 text-sm font-semibold text-white outline outline-1 outline-[#D58324] transition-colors duration-200 hover:bg-[#c2731c]"
                >
                  {ctaPrimaryButton.label}
                  {ctaPrimaryButton.external && <span aria-hidden="true">↗</span>}
                </Link>

                {ctaSecondaryButton?.print && (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex h-12 items-center justify-center rounded-lg bg-[#071C33] px-5 text-sm font-semibold text-white outline outline-1 outline-[#7890A7] transition-colors duration-200 hover:bg-white/5"
                  >
                    {ctaSecondaryButton.label}
                  </button>
                )}

                {ctaSecondaryButton && !ctaSecondaryButton.print && (
                  <Link
                    href={ctaSecondaryButton.href}
                    className="flex h-12 items-center justify-center rounded-lg bg-[#071C33] px-5 text-sm font-semibold text-white outline outline-1 outline-[#7890A7] transition-colors duration-200 hover:bg-white/5"
                  >
                    {ctaSecondaryButton.label}
                  </Link>
                )}

                {ctaTertiaryButton && (
                  <Link
                    href={ctaTertiaryButton.href}
                    className="flex h-12 items-center justify-center rounded-lg bg-[#071C33] px-5 text-sm font-semibold text-white outline outline-1 outline-[#7890A7] transition-colors duration-200 hover:bg-white/5"
                  >
                    {ctaTertiaryButton.label}
                  </Link>
                )}
              </div>

              {ctaLink?.label && (
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  <Link
                    href={ctaLink.href}
                    className={
                      ctaCompactActions
                        ? "text-[15px] font-normal text-white underline underline-offset-4 transition-colors hover:text-[#CFD9E4]"
                        : "text-sm font-normal text-[#CFD9E4] transition-colors hover:text-white"
                    }
                  >
                    {ctaLink.label}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          BRAND + SOCIAL
      ===================================================== */}

      <section className="mx-auto w-full max-w-[1440px] px-4 pt-10 sm:px-6 md:px-8 lg:pb-8 xl:px-20">
        <div className="flex flex-col justify-between gap-8 border-b border-neutral-700 pb-10 lg:flex-row lg:items-center">

          <div className="flex w-full max-w-[740px] flex-col gap-6">

            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">

              <div className="flex h-[50px] shrink-0 items-center rounded-lg bg-white px-3 py-2.5">
                <Image
                  src="/logos/logo.png"
                  alt="ZoikoAssure"
                  width={172}
                  height={51}
                  priority
                  className="h-12 w-auto object-contain"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <p className="text-base font-semibold text-white">
                  Global Regulatory Intelligence &amp; Continuous Compliance
                  Assurance
                </p>

                <p className="text-sm font-normal leading-5 text-slate-300">
                  Know what applies. Prove what’s controlled. Stay ready for
                  scrutiny.
                </p>
              </div>
            </div>

            <p className="text-xs font-medium text-slate-300">
              Source&nbsp;&nbsp; → &nbsp;&nbsp;Applicability&nbsp;&nbsp; →
              &nbsp;&nbsp;Obligation&nbsp;&nbsp; → &nbsp;&nbsp;Control&nbsp;&nbsp;
              → &nbsp;&nbsp;Evidence&nbsp;&nbsp; → &nbsp;&nbsp;Assurance
            </p>
          </div>

          <div className="w-full lg:w-72">
            <p className="text-xs font-bold uppercase leading-5 tracking-wide text-white">
              Follow us
            </p>

            <div className="mt-4 flex items-center gap-3">

              <SocialIcon
                label="LinkedIn"
                href="https://www.linkedin.com/"
              >
                <LinkedInIcon />
              </SocialIcon>

              <SocialIcon
                label="X"
                href="https://x.com/"
              >
                <XIcon />
              </SocialIcon>

              <SocialIcon
                label="YouTube"
                href="https://www.youtube.com/"
              >
                <YouTubeIcon />
              </SocialIcon>

              <SocialIcon
                label="Instagram"
                href="https://www.instagram.com/"
              >
                <InstagramIcon />
              </SocialIcon>

              <SocialIcon
                label="Facebook"
                href="https://www.facebook.com/"
              >
                <FacebookIcon />
              </SocialIcon>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FIRST NAVIGATION ROW
      ===================================================== */}

      <section className="mx-auto w-full max-w-[1440px] px-4 pb-12 pt-2 sm:px-6 md:px-8 xl:px-20">

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-7">

          <FooterColumn
            title="Platform"
            items={platformItems}
          />

          <FooterColumn
            title="Assurance"
            items={assuranceItems}
          />

          <FooterColumn
            title="Solutions"
            items={solutionsItems}
          />

          <FooterColumn
            title="By Role"
            items={roleItems}
          />

          <FooterColumn
            title="Regulatory Intelligence"
            items={regulatoryIntelligenceItems}
          />

          <FooterColumn
            title="Jurisdictions"
            items={jurisdictionItems}
          />

          <FooterColumn
            title="Frameworks"
            items={frameworkItems}
          />

        </div>

        <div className="my-10 h-px bg-white/10" />

        {/* ===================================================
            SECOND NAVIGATION ROW
        =================================================== */}

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-7">

          <FooterColumn
            title="Trust Center"
            items={trustCenterItems}
          />

          <FooterColumn
            title="AI & Data Governance"
            items={aiGovernanceItems}
          />

          <FooterColumn
            title="Resources"
            items={resourcesItems}
          />

          <FooterColumn
            title="Developers & Integrations"
            items={developerItems}
          />

          <FooterColumn
            title="Company"
            items={companyItems}
          />

          <FooterColumn
            title="Support"
            items={supportItems}
          />

          {/* =================================================
              LEGAL
          ================================================= */}

          <div className="flex min-w-0 flex-col gap-4">

            <h3 className="h-10 text-xs font-semibold leading-5 text-white">
              Legal &amp; Procurement
            </h3>

            <div className="flex flex-col gap-2.5">

              {legalItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-normal leading-5 text-slate-300 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-1.5">
                <Link
                  href="/gated-access"
                  className="flex items-center gap-[5px] text-xs font-normal text-slate-300 transition-colors hover:text-white"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 5V3.75C3.5 2.36929 4.61929 1.25 6 1.25C7.38071 1.25 8.5 2.36929 8.5 3.75V5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />

                    <rect
                      x="1.75"
                      y="4.75"
                      width="8.5"
                      height="6"
                      rx="1"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>

                  <span>Gated access</span>
                </Link>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =====================================================
          GLOBAL PRESENCE
      ===================================================== */}

      <section
        className="w-full bg-[#071C33] bg-cover bg-center"
        style={{
          backgroundImage: "url('/footer/bg2.png')",
        }}
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-4 py-10 sm:px-6 md:grid-cols-2 md:px-8 lg:grid-cols-4 xl:px-20">

          <div>
            <h3 className="text-xl font-medium text-white">
              Global presence
            </h3>
          </div>

          <div className="flex flex-col items-start gap-4">
            <h4 className="text-xs font-semibold text-white">
              Global Headquarters
            </h4>

            <p className="text-sm font-normal leading-6 text-slate-300">
              Zoiko Tech Inc.
              <br />
              Sacramento, California
              <br />
              United States
            </p>

            <Link
              href="/contact"
              className="text-sm font-medium text-white transition-colors hover:text-slate-300"
            >
              Contact →
            </Link>
          </div>

          <div className="flex flex-col items-start gap-4">
            <h4 className="text-xs font-semibold text-white">
              European Headquarters
            </h4>

            <p className="text-sm font-normal leading-6 text-slate-300">
              Zoiko Tech Inc.
              <br />
              167–169 Great Portland Street
              <br />
              5th Floor
              <br />
              London W1W 5PF
              <br />
              United Kingdom
            </p>

            <Link
              href="/contact"
              className="text-sm font-medium text-white transition-colors hover:text-slate-300"
            >
              Contact →
            </Link>
          </div>

          <div className="flex w-full max-w-60 flex-col items-start gap-4">
            <h4 className="text-xs font-semibold leading-5 text-white">
              Connect with ZoikoAssure
            </h4>

            <Link
              href="/contact"
              className="text-sm font-normal text-white transition-colors hover:text-slate-300"
            >
              Contact →
            </Link>
          </div>

        </div>
      </section>

      {/* =====================================================
          DISCLAIMER
      ===================================================== */}

      <section className="w-full bg-[#071C33]">

        <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 md:px-8 xl:px-20">

          <div className="flex flex-col gap-3">

            <p className="text-xs font-normal leading-5 text-slate-300">
              ZoikoAssure provides technology and regulatory intelligence to
              support compliance and assurance processes. Platform outputs,
              including AI-assisted outputs and Regulatory Exposure Profiles,
              do not constitute legal advice or an independent determination
              of regulatory compliance. Organizations remain responsible for
              their regulatory obligations, decisions, controls and
              professional advice.
            </p>

            <p className="text-xs font-normal leading-5 text-slate-300">
              References to regulations, standards and frameworks describe
              supported capabilities, mappings or alignment and do not, by
              themselves, represent certification, regulatory approval or
              assurance of an organization’s compliance.
            </p>

          </div>

          <div className="my-6 h-px bg-white/10" />

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

            <p className="text-xs font-normal leading-5 text-slate-300">
              ZoikoAssure is a platform of Zoiko Tech Inc., a Zoiko Group
              company.
            </p>

            <p className="text-xs font-normal leading-5 text-slate-300">
              © 2026 Zoiko Tech Inc. All rights reserved.
            </p>

          </div>
        </div>
      </section>

    </footer>
  );
}